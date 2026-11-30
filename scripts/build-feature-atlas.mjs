#!/usr/bin/env node
// Feature Atlas generator.
//
// Reads the app registry (feature-atlas/registry.json) and the feature maps in
// feature-atlas/data/*.json, then writes:
//   feature-atlas/index.html                      Atlas home
//   feature-atlas/<app>/index.html                One landing page per app
//   feature-atlas/<app>/<feature>/.../index.html  One page per feature, any depth
//   feature-atlas/<app>/tree.json                 Lazy rail tree for that app
//   feature-atlas/search-index.json               Client-side search index
//   feature-atlas/routes.json                     Indexable Atlas routes (sitemap)
// It also refreshes the shared "Explore every feature" CTA on every app page,
// built-in feature page, and the homepage, then regenerates sitemap.xml and
// llms.txt through scripts/generate-discovery-files.js.
//
// Data rules:
//   <slug>.json          a real feature map (preferred)
//   <slug>.fixture.json  a design fixture, used only while no real map exists;
//                        fixture pages are noindex and stay out of the sitemap
//   screenshots.json     optional { "<app>/<feature-slug>": { src, src768, width, height, title, alt, caption, kind, rank, featured } }
//                        Feature pages and Atlas app pages show every match; entries with
//                        "featured" (1-4) also appear in the "See it in action" gallery that
//                        this script injects on each app marketing page.
//
// Usage: node scripts/build-feature-atlas.mjs [--no-inject] [--no-discovery]

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const atlasDir = path.join(root, "feature-atlas");
const dataDir = path.join(atlasDir, "data");
const args = new Set(process.argv.slice(2));
const SITE = "https://example.com";
const ATLAS = "/feature-atlas/";
// Keep these equal to the ?v= values the rest of the site serves (see docs/video-cards.md, cache rule).
const ASSET_VERSION = "20260928sync1";
// Bump when js/feature-atlas.js changes (Cloudflare caches each ?v= URL as immutable).
const ATLAS_JS_VERSION = "20260929ask1";
// Bump when css/feature-atlas.css changes.
const ATLAS_CSS_VERSION = "20261130use1";
const SITE_JS_VERSION = "20261123pay1";
const FLAGSHIP_JS_VERSION = "20261127wlpop1";
const FLAGSHIP_CSS_VERSION = "20261127wlpop1";
// The sitewide ChatAgent bubble is intentionally not loaded on Atlas pages:
// the Ask the Atlas panel is the one chat here.
const SOCIAL_IMAGE = "/images/social/products.jpg?v=20260726og1";
const warnings = [];
const warn = (message) => warnings.push(message);

// ---------------------------------------------------------------- helpers
const esc = (value) => String(value ?? "")
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const slugify = (value) => String(value || "").toLowerCase()
  .normalize("NFKD").replace(/[̀-ͯ]/g, "")
  .replace(/&/g, " and ").replace(/scale ?plus/g, "scalegg").replace(/groove ?blog/g, "blog-import").replace(/groove ?mail/g, "mail-import").replace(/groove/g, "legacy").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80)
  // Keep generated paths clear of routes the site reserves for private or legacy pages.
  .replace(/^checkout/, "cart-checkout").replace(/^(offers|vip|v2)$/, "$1-overview") || "feature";
const tone = (theme) => `--app-tone: var(--${theme}); --app-ink: ${theme === "navy" || theme === "magenta" ? "#fff" : "var(--ink)"}`;
const pad = (n) => String(n).padStart(2, "0");
const plural = (n, word, many = `${word}s`) => `${n.toLocaleString("en-US")} ${n === 1 ? word : many}`;
const trimTo = (text, max) => {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 40 ? cut.lastIndexOf(" ") : cut.length).replace(/[,;:.\s]+$/, "")}…`;
};
// Legacy brand names are not allowed on public pages; keep maps honest but on-brand.
let copyRewrites = [];
let rewriteCount = 0;
function cleanCopy(text, where) {
  let value = String(text ?? "").replace(/\s+/g, " ").trim();
  for (const rule of copyRewrites) {
    const next = value.replace(rule.re, rule.replace);
    if (next !== value) { rewriteCount++; value = next; }
  }
  // The legacy brand name becomes The CRM Platform, but never inside a hostname or URL:
  // real addresses such as appbuilder.scaleplus.gg must stay exactly as written.
  if (/Scale ?Plus/i.test(value)) value = value.replace(/(?<![\w./@-])Scale ?Plus(?:\.gg)?\b/gi, "The CRM Platform");
  return value;
}
// The promised land is rendered after a "which means…" connector.
const stripWhichMeans = (text) => {
  const value = String(text || "").replace(/^\s*(?:\.\.\.|…)?\s*(?:and\s+)?which means(?: that)?[,:]?\s*/i, "").trim();
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
};
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
function writeFile(relative, content) {
  const target = path.join(root, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}
const localExists = (url) => {
  const clean = url.split(/[?#]/)[0].replace(/^\//, "");
  return fs.existsSync(path.join(root, clean));
};

// ---------------------------------------------------------------- screenshots
// One shared markup for every product visual (css/shots.css + js/shots.js).
const SHOTS_VERSION = "20260928sync1";
const SHOTS_CSS = `<link rel="stylesheet" href="/css/shots.css?v=${SHOTS_VERSION}">`;
const SHOTS_JS = `<script defer src="/js/shots.js?v=${SHOTS_VERSION}"></script>`;
const shotData = (shot, fallback = {}) => ({
  src: shot.src, src768: shot.src768 || shot.src, width: shot.width || 1536, height: shot.height || 784,
  title: shot.title || fallback.title || "", alt: shot.alt || fallback.alt || "", caption: shot.caption || "",
  kind: shot.kind || "screenshot", rank: shot.rank || 99, featured: shot.featured || 0
});
function shotFigure(shot, { sizes = "(min-width: 1100px) 640px, (min-width: 760px) 48vw, 100vw", link = "" } = {}) {
  const srcset = shot.src768 !== shot.src ? ` srcset="${esc(shot.src768)} 768w, ${esc(shot.src)} ${shot.width}w" sizes="${sizes}"` : "";
  return `<figure class="shot" data-shot><button class="shot-frame" type="button" aria-label="${esc(`View larger: ${shot.title || shot.alt}`)}"><span class="shot-chrome" aria-hidden="true"><i></i><i></i><i></i></span><img src="${esc(shot.src768)}"${srcset} width="${shot.width}" height="${shot.height}"${shot.width * 784 === shot.height * 1536 ? "" : ` style="aspect-ratio: ${shot.width} / ${shot.height}"`} alt="${esc(shot.alt)}" loading="lazy" decoding="async" data-full="${esc(shot.src)}"><span class="shot-glint" aria-hidden="true"></span></button><figcaption>${shot.title ? `<strong>${esc(shot.title)}</strong>` : ""}${shot.caption ? `<span>${esc(shot.caption)}</span>` : ""}${link}</figcaption></figure>`;
}

// Reuse the exact app icons drawn for the Products menu.
function loadMenuIcons() {
  const source = fs.readFileSync(path.join(root, "js/flagship.js"), "utf8");
  const pick = (name) => {
    const match = source.match(new RegExp(`const ${name} = (\\{[\\s\\S]*?\\n  \\});`));
    try { return match ? Function(`return ${match[1]}`)() : {}; } catch { return {}; }
  };
  return { apps: pick("megaAppIcons"), categories: pick("megaCategoryIcons") };
}
const icons = loadMenuIcons();
const appIcon = (app) => (icons.apps[app.icon] || icons.categories.operations || "").replace("<svg ", '<svg aria-hidden="true" focusable="false" ');
const categoryIcon = (cat) => (icons.categories[cat.icon] || "").replace(/ aria-hidden="true"/, "").replace("<svg ", '<svg aria-hidden="true" focusable="false" ');

// nav_path may be an array or a string like "Settings > Integrations; Other > Path".
function parseNav(value, where) {
  if (Array.isArray(value)) return value.map((p) => cleanCopy(p, where)).filter(Boolean);
  if (typeof value !== "string" || !value.trim()) return [];
  return value.split(";")[0].split(/\s*(?:>|›|»|→)\s*/).map((p) => cleanCopy(p, where)).filter(Boolean);
}
// Unreleased features ("coming soon") stay out of the public Atlas.
const UNRELEASED = /coming[\s-]*soon|not yet released|unreleased/i;
const isUnreleased = (raw) => [raw.name, raw.description, raw.feature, ...(raw.tags || [])].some((v) => UNRELEASED.test(String(v || "")));
// Legacy Groove wording that registry.copyRewrites cannot place is left out for review.
const rewritten = (value) => copyRewrites.reduce((text, rule) => text.replace(rule.re, rule.replace), String(value ?? ""));
const hasLegacy = (raw) => [raw.name, raw.description, raw.feature, raw.advantage, raw.benefit, raw.promised_land, JSON.stringify(raw.nav_path || ""), ...(raw.tags || [])].some((v) => /groove/i.test(rewritten(v)));
let skippedUnreleased = 0;
const skippedLegacy = [];
const liveOnly = (list, where) => (list || []).filter((raw) => {
  if (isUnreleased(raw)) {
    skippedUnreleased++;
    warn(`${where}/${raw.slug || raw.name}: left out as unreleased ("coming soon")`);
    return false;
  }
  if (hasLegacy(raw)) { skippedLegacy.push(`${where}/${raw.slug || raw.name}`); return false; }
  return true;
});

// ---------------------------------------------------------------- data
const registry = readJson(path.join(atlasDir, "registry.json"));
copyRewrites = (registry.copyRewrites || []).map((rule) => ({ re: new RegExp(rule.find, rule.flags || "g"), replace: rule.replace }));
const categories = registry.categories;
// registry.platform lists Atlas entries that are not apps (the Plugin Store and the
// Developer Platform). They get the same pages, but never count toward the app count.
// A platform entry with a "parent" (Ads inside Campaigns) is listed directly after its parent app.
const apps = (registry.platform || []).map((entry) => ({ ...entry, platform: true }))
  .reduce((list, entry) => {
    const at = entry.parent ? list.findIndex((app) => app.slug === entry.parent) : -1;
    if (at === -1) list.push(entry); else list.splice(at + 1, 0, entry);
    return list;
  }, [...registry.apps])
  .map((app) => ({ ...app, cat: categories.find((c) => c.id === app.category) }));
const appBySlug = new Map(apps.map((app) => [app.slug, app]));
// The registry is the source of the app count shown on every generated Atlas page.
const APP_COUNT = registry.apps.length;
// Cross-check against the site's own product data (apps sold as apps, plus Local SEO).
try {
  const siteData = createRequire(import.meta.url)("../js/site-data.js");
  const siteCount = siteData.products.filter((p) => p.status === "available").length
    + (siteData.featurePages || []).filter((f) => f.slug === "localsparkseo" && f.status === "available").length;
  if (siteCount !== APP_COUNT) warn(`registry lists ${APP_COUNT} apps but js/site-data.js counts ${siteCount}`);
} catch (error) { warn(`could not cross-check the app count against js/site-data.js (${error.message})`); }

const screenshots = fs.existsSync(path.join(dataDir, "screenshots.json")) ? readJson(path.join(dataDir, "screenshots.json")) : {};

const mapFiles = fs.existsSync(dataDir) ? fs.readdirSync(dataDir).filter((f) => f.endsWith(".json") && f !== "screenshots.json") : [];
const chosen = new Map();
for (const file of mapFiles.sort()) {
  let map;
  try { map = readJson(path.join(dataDir, file)); } catch (error) { warn(`${file}: invalid JSON (${error.message})`); continue; }
  const fixture = map._fixture === true || file.endsWith(".fixture.json");
  const slug = map.slug || file.replace(/(\.fixture)?\.json$/, "");
  if (!appBySlug.has(slug)) { warn(`${file}: slug "${slug}" is not in the registry; skipped`); continue; }
  const existing = chosen.get(slug);
  if (existing && !existing.fixture && fixture) continue; // a real map always wins
  if (existing && !existing.fixture && !fixture) warn(`${file}: duplicate real map for ${slug}; using ${file}`);
  chosen.set(slug, { map, fixture, file });
}

// Normalize every map into a tree with stable urls and coordinates.
const allFeatures = [];
for (const app of apps) {
  const entry = chosen.get(app.slug);
  app.mapped = Boolean(entry);
  app.fixture = Boolean(entry?.fixture);
  app.areas = [];
  app.features = [];
  if (!entry) continue;
  const map = entry.map;
  app.tagline = cleanCopy(map.tagline || app.tagline, `${app.slug}.tagline`);
  app.pitch = cleanCopy(map.elevator_pitch || app.description, `${app.slug}.elevator_pitch`);
  app.guideRoute = map.in_app_guide_route || "";
  const usedTop = new Set(["tree.json"]);
  (map.areas || []).forEach((rawArea, areaIndex) => {
    const area = {
      name: cleanCopy(rawArea.name, `${app.slug}.area`) || `Area ${areaIndex + 1}`,
      slug: slugify(rawArea.slug || rawArea.name),
      summary: cleanCopy(rawArea.summary, `${app.slug}.${rawArea.slug}.summary`),
      navPath: parseNav(rawArea.nav_path, app.slug),
      index: areaIndex + 1,
      features: [],
      app
    };
    area.anchor = `area-${area.slug}`;
    area.url = `${ATLAS}${app.slug}/#${area.anchor}`;
    area.coordinate = `${app.code}-${pad(area.index)}`;
    const walk = (raw, parent, index, depth) => {
      const where = `${app.slug}/${raw.slug || raw.name}`;
      const base = slugify(raw.slug || raw.name);
      let segment = base;
      if (!parent) {
        if (usedTop.has(segment)) segment = `${area.slug}-${base}`;
        let n = 2;
        while (usedTop.has(segment)) segment = `${base}-${n++}`;
        usedTop.add(segment);
      } else {
        let n = 2;
        while (parent.children.some((child) => child.segment === segment)) segment = `${base}-${n++}`;
      }
      const node = {
        app, area, parent, depth,
        name: cleanCopy(raw.name, where) || "Untitled feature",
        slug: base,
        segment,
        route: typeof raw.route === "string" && !/groove|scale ?plus/i.test(raw.route) ? raw.route : "",
        navPath: parseNav(raw.nav_path, where),
        description: cleanCopy(raw.description, where),
        feature: cleanCopy(raw.feature, where),
        advantage: cleanCopy(raw.advantage, where),
        benefit: cleanCopy(raw.benefit, where),
        promisedLand: stripWhichMeans(cleanCopy(raw.promised_land, where)),
        // Optional practical lines. A map without them builds exactly the same page as before.
        how: cleanCopy(raw.how, where),
        cost: cleanCopy(raw.cost, where),
        limits: cleanCopy(raw.limits, where),
        relatedSlugs: Array.isArray(raw.related) ? raw.related : [],
        tags: [...new Set((raw.tags || []).map((t) => cleanCopy(t, where).toLowerCase()).filter(Boolean))],
        children: []
      };
      node.path = parent ? [...parent.path, segment] : [segment];
      node.url = `${ATLAS}${app.slug}/${node.path.join("/")}/`;
      node.coordinate = parent ? `${parent.coordinate}.${index}` : `${area.coordinate}.${pad(index)}`;
      const shot = screenshots[`${app.slug}/${base}`] || screenshots[`${app.slug}/${node.path.join("/")}`];
      if (shot?.src) {
        if (shot.src.startsWith("/") && !localExists(shot.src)) warn(`${where}: screenshot ${shot.src} not found; skipped`);
        else node.screenshot = shotData(shot, { title: node.name, alt: `${node.name} in ${app.name}` });
      }
      if (!node.feature || !node.advantage || !node.benefit || !node.promisedLand) warn(`${where}: incomplete feature copy (one of the four copy fields is empty)`);
      allFeatures.push(node);
      app.features.push(node);
      liveOnly(raw.children, where).forEach((child, i) => node.children.push(walk(child, node, i + 1, depth + 1)));
      return node;
    };
    liveOnly(rawArea.features, `${app.slug}/${area.slug}`).forEach((raw, i) => area.features.push(walk(raw, null, i + 1, 1)));
    app.areas.push(area);
  });
  app.shortlist = new Set(map.screenshot_shortlist || []);
  // Planned work is a plain list on the app page. It is never a feature: no page, no count, no search item.
  app.planned = (map.planned || []).map((p) => ({ name: cleanCopy(p.name, `${app.slug}.planned`), what: cleanCopy(p.what, `${app.slug}.planned`) })).filter((p) => p.name);
  app.plannedNote = cleanCopy(map.planned_note || "", `${app.slug}.planned_note`);
}

// Reading order inside each app powers prev/next.
for (const app of apps) app.features.forEach((node, i) => { node.prev = app.features[i - 1] || null; node.next = app.features[i + 1] || null; });

const mappedApps = apps.filter((a) => a.mapped);
const mappedCoreApps = mappedApps.filter((a) => !a.platform);
const realApps = mappedApps.filter((a) => !a.fixture);
const totalFeatures = allFeatures.length;
const totalAreas = apps.reduce((sum, app) => sum + app.areas.length, 0);

// ---------------------------------------------------------------- related
function related(node, limit = 6) {
  const picks = [];
  const add = (candidate) => { if (candidate && candidate !== node && !picks.includes(candidate) && !isAncestor(candidate, node) && !isAncestor(node, candidate) && picks.length < limit) picks.push(candidate); };
  node.relatedSlugs.forEach((slug) => add(node.app.features.find((f) => f.slug === slug)));
  const siblings = node.parent ? node.parent.children : node.area.features;
  siblings.forEach(add);
  const scored = allFeatures
    .filter((f) => f !== node && node.tags.length)
    .map((f) => ({ f, score: f.tags.filter((t) => node.tags.includes(t)).length + (f.app === node.app ? 0.5 : 0) }))
    .filter((x) => x.score >= 1)
    .sort((a, b) => b.score - a.score);
  scored.forEach((x) => add(x.f));
  return picks;
}
const isAncestor = (maybe, node) => { for (let p = node.parent; p; p = p.parent) if (p === maybe) return true; return false; };

// ---------------------------------------------------------------- shell
const discoveryShell = '<noscript><div class="static-discovery-shell"><nav aria-label="Primary navigation"><a href="/">Home</a><a href="/products/">Products</a><a href="/feature-atlas/">Feature Atlas</a><a href="/solutions/">Solutions</a><a href="/feature-atlas/">Feature Atlas</a><a href="/compare/">Compare</a><a href="/pricing/">Pricing</a><a href="/about/">About</a></nav><nav aria-label="Company and legal"><a href="#">Support</a><a href="/articles/">Articles</a><a href="/brand-kit/">Brand kit</a><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Affiliate agreement</a></nav></div></noscript>';

function page({ route, title, description, jsonLd, body, noindex = false, footerCta = true, bodyClass = "", video = false }) {
  const canonical = `${SITE}${route}`;
  const image = `${SITE}${SOCIAL_IMAGE}`;
  const alt = `Branded The CRM Platform page preview for ${title}.`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
${noindex ? '  <meta name="robots" content="noindex, follow">\n' : ""}  <link rel="icon" type="image/svg+xml" href="/images/logo/mark.svg?v=20260721mark1">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="The CRM Platform">
  <meta property="og:locale" content="en_US">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:secure_url" content="${image}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${esc(alt)}">
  <link rel="preload" href="/fonts/geist-sans-variable.woff2?v=20260721h" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/flagship.css?v=${FLAGSHIP_CSS_VERSION}">
  <link rel="stylesheet" href="/css/feature-atlas.css?v=${ATLAS_CSS_VERSION}">
  ${SHOTS_CSS}${video ? `
  <link rel="stylesheet" href="/css/video-card.css?v=${ASSET_VERSION}">` : ""}
  <script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll("</", "<\\/")}</script>
</head>
<body class="atlas-body ${bodyClass}"${footerCta ? "" : ' data-footer-cta="false"'}>
  <header id="site-header"></header>
  ${discoveryShell}
  <main id="main-content" class="atlas">
${body}
  </main>
  <footer id="site-footer"></footer>
${askPanel()}
${paletteDialog()}
  <script defer src="/js/site-data.js?v=${SITE_JS_VERSION}"></script>
  <script defer src="/js/flagship.js?v=${FLAGSHIP_JS_VERSION}"></script>
  <script defer src="/js/feature-atlas.js?v=${ATLAS_JS_VERSION}"></script>
  ${SHOTS_JS}${video ? `
  <script defer src="/js/video-card.js?v=${ASSET_VERSION}"></script>` : ""}
</body>
</html>
`;
}

const searchGlyph = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>';
const sparkGlyph = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"/><path d="m18.5 15 .7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.3Z"/></svg>';

function askPanel() {
  const chips = ["Can Mail run automations?", "Is split testing a page possible?", "How can I gather applications?", "Can I sell a course and accept payments?"];
  return `  <dialog class="atlas-ask" id="atlas-ask" aria-labelledby="atlas-ask-title">
    <div class="atlas-ask-inner">
      <header class="atlas-ask-head">
        <span class="atlas-ask-mark" aria-hidden="true">${sparkGlyph}</span>
        <div><h2 id="atlas-ask-title">Ask the Atlas</h2><p>Does The CRM Platform have…? Just type it the way you’d say it.</p></div>
        <button class="atlas-icon-button" type="button" data-ask-close aria-label="Close Ask the Atlas"><span aria-hidden="true">×</span></button>
      </header>
      <div class="atlas-ask-modes" role="radiogroup" aria-label="Answer mode">
        <button type="button" role="radio" aria-checked="true" data-ask-mode="ai">${sparkGlyph}Ask AI</button>
        <button type="button" role="radio" aria-checked="false" data-ask-mode="quick">${searchGlyph}Quick search</button>
      </div>
      <div class="atlas-ask-log" data-ask-log aria-live="polite" aria-relevant="additions">
        <div class="atlas-msg atlas-msg-bot atlas-msg-intro"><p><strong>Tell me what you’re trying to get done.</strong> I’ll point you to the The CRM Platform apps and features that handle it, with direct links.</p></div>
      </div>
      <div class="atlas-ask-suggest" data-ask-suggestions>${chips.map((c) => `<button type="button" data-ask-suggest>${esc(c)}</button>`).join("")}</div>
      <form class="atlas-ask-form" data-ask-form>
        <label class="atlas-visually-hidden" for="atlas-ask-input">Your question</label>
        <textarea id="atlas-ask-input" name="message" rows="1" maxlength="2000" autocomplete="off" placeholder="Does The CRM Platform have…" enterkeyhint="send"></textarea>
        <button class="atlas-ask-send" type="submit" aria-label="Send question"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button>
      </form>
      <p class="atlas-ask-foot" data-ask-foot>AI can get things wrong. Every answer links to feature pages so you can verify it.</p>
    </div>
  </dialog>`;
}

function paletteDialog() {
  return `  <dialog class="atlas-palette" id="atlas-palette" aria-label="Search the Feature Atlas">
    <form class="atlas-palette-bar" method="dialog" role="search" data-palette-form>
      ${searchGlyph}
      <label class="atlas-visually-hidden" for="atlas-palette-input">Search every The CRM Platform feature</label>
      <input id="atlas-palette-input" type="search" autocomplete="off" spellcheck="false" placeholder="Search ${totalFeatures ? plural(totalFeatures, "feature") : "all features"} in ${APP_COUNT} apps" role="combobox" aria-expanded="true" aria-controls="atlas-palette-results" aria-autocomplete="list">
      <kbd>esc</kbd>
    </form>
    <div class="atlas-palette-results" id="atlas-palette-results" role="listbox" aria-label="Search results" data-palette-results></div>
    <footer class="atlas-palette-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><button type="button" data-ask-open>${sparkGlyph}Ask the Atlas instead</button></footer>
  </dialog>`;
}

// The bar under the site header: breadcrumbs, search, ask, and the mobile rail toggle.
function atlasBar(crumbs, { rail = true } = {}) {
  const items = crumbs.map((crumb, i) => i === crumbs.length - 1
    ? `<li aria-current="page"><span>${esc(crumb.name)}</span></li>`
    : `<li><a href="${crumb.url}">${esc(crumb.name)}</a></li>`).join("");
  return `    <div class="atlas-bar">
      <div class="atlas-bar-inner">
        ${rail ? '<button class="atlas-rail-toggle" type="button" aria-controls="atlas-rail" aria-expanded="false" data-rail-toggle><span aria-hidden="true"></span>Apps</button>' : ""}
        <nav class="atlas-crumbs" aria-label="Breadcrumb"><ol>${items}</ol></nav>
        <div class="atlas-bar-actions">
          <button class="atlas-search-trigger" type="button" data-palette-open aria-label="Search the Feature Atlas">${searchGlyph}<span>Search features</span><kbd>/</kbd></button>
          <button class="atlas-ask-trigger" type="button" data-ask-open>${sparkGlyph}<span>Ask</span></button>
        </div>
      </div>
    </div>`;
}

// ---------------------------------------------------------------- rail
function treeNodeHtml(node, current) {
  const open = current && (node === current || isAncestor(node, current));
  const kids = node.children.length
    ? `<button class="atlas-twisty" type="button" aria-expanded="${open}" aria-label="${open ? "Collapse" : "Expand"} ${esc(node.name)}"></button><ul${open ? "" : " hidden"}>${node.children.map((c) => treeNodeHtml(c, current)).join("")}</ul>`
    : "";
  return `<li class="atlas-node${node.children.length ? " has-kids" : ""}"><a href="${node.url}"${node === current ? ' aria-current="page"' : ""}>${esc(node.name)}</a>${kids}</li>`;
}

function railHtml(currentApp, currentNode) {
  const groups = categories.map((cat) => {
    const list = apps.filter((a) => a.category === cat.id).map((app) => {
      const isCurrent = app === currentApp;
      const count = app.mapped ? `<span class="atlas-rail-count">${app.features.length}</span>` : '<span class="atlas-rail-count is-pending" title="Map in progress">·</span>';
      const tree = isCurrent && app.mapped
        ? `<ul class="atlas-tree">${app.areas.map((area, areaIndex) => {
            // Only the current area ships inline; the rest load from tree.json on demand.
            const areaOpen = Boolean(currentNode) && currentNode.area === area;
            const inner = areaOpen ? `<ul>${area.features.map((f) => treeNodeHtml(f, currentNode)).join("")}</ul>` : `<ul hidden data-tree-src="${ATLAS}${app.slug}/tree.json" data-tree-area="${areaIndex}"></ul>`;
            return `<li class="atlas-node atlas-area has-kids"><a href="${area.url}">${esc(area.name)}</a><button class="atlas-twisty" type="button" aria-expanded="${areaOpen}" aria-label="${areaOpen ? "Collapse" : "Expand"} ${esc(area.name)}"></button>${inner}</li>`;
          }).join("")}</ul>`
        : app.mapped ? `<ul class="atlas-tree" hidden data-tree-src="${ATLAS}${app.slug}/tree.json"></ul>` : "";
      const twisty = app.mapped ? `<button class="atlas-twisty" type="button" aria-expanded="${isCurrent}" aria-label="${isCurrent ? "Collapse" : "Expand"} ${esc(app.name)}"></button>` : "";
      return `<li class="atlas-rail-app${isCurrent ? " is-current" : ""}" style="${tone(app.theme)}"><div class="atlas-rail-row"><a href="${ATLAS}${app.slug}/"${isCurrent && !currentNode ? ' aria-current="page"' : ""}><span class="atlas-rail-icon">${appIcon(app)}</span><span class="atlas-rail-name">${esc(app.name)}</span>${count}</a>${twisty}</div>${tree}</li>`;
    }).join("");
    return `<li class="atlas-rail-group" style="--cat-tone: var(--${cat.tone})"><p class="atlas-rail-label">${esc(cat.title)}</p><ul>${list}</ul></li>`;
  }).join("");
  return `    <nav class="atlas-rail" id="atlas-rail" aria-label="Feature Atlas apps and features" data-rail>
      <div class="atlas-rail-head"><a class="atlas-rail-home" href="${ATLAS}"><span class="atlas-glyph" aria-hidden="true"></span>Feature Atlas</a><button class="atlas-icon-button atlas-rail-close" type="button" data-rail-close aria-label="Close app list"><span aria-hidden="true">×</span></button></div>
      <button class="atlas-rail-search" type="button" data-palette-open>${searchGlyph}<span>Go to a feature</span><kbd>⌘K</kbd></button>
      <ul class="atlas-rail-groups">${groups}</ul>
    </nav>
    <button class="atlas-rail-scrim" type="button" tabindex="-1" aria-hidden="true" data-rail-close></button>`;
}

// ---------------------------------------------------------------- story
// Each feature map carries four lines of copy: what it does (feature), why it
// beats the usual way (advantage), what the buyer gets (benefit), and where it
// leads (promisedLand). That structure is for writers only. Pages never label
// it: the benefit becomes the headline, the feature is the plain line under it,
// the advantage is a short "why it's better" paragraph, and the destination is
// an unlabeled closing line.
const HEADLINE_MIN = 20;
const tighten = (text) => String(text || "").replace(/\s+/g, " ").trim();
function headlineOf(node) {
  const benefit = tighten(node.benefit);
  return benefit.length >= HEADLINE_MIN ? benefit : "";
}
function storyHtml(node) {
  const headline = headlineOf(node);
  const shortBenefit = !headline && node.benefit ? `<strong>${esc(tighten(node.benefit))}</strong> ` : "";
  const why = node.advantage || shortBenefit
    ? `<div class="atlas-why"><h2 id="why-title">What sets it apart</h2><p>${shortBenefit}${esc(node.advantage || "")}</p></div>`
    : "";
  const pull = node.promisedLand ? `<p class="atlas-pull"><span>${esc(node.promisedLand)}</span></p>` : "";
  if (!why && !pull) return "";
  return `<section class="atlas-story" id="why"${why ? ' aria-labelledby="why-title"' : ' aria-label="Why it matters"'}>
          ${why}
          ${pull}
        </section>`;
}
function practicalHtml(node) {
  const rows = [["How to use it", node.how], ["What it costs", node.cost], ["Limits", node.limits]].filter(([, text]) => text);
  if (!node.how && !node.limits) return "";
  return `<section class="atlas-use" id="use" aria-label="How to use it">${rows.map(([label, text]) => `<div class="atlas-why"><h2>${label}</h2><p>${esc(text)}</p></div>`).join("")}</section>`;
}
// A compact, unlabeled preview of one feature (Atlas home and app landing pages).
function spotlightHtml(node, { kicker, id }) {
  const headline = headlineOf(node) || node.name;
  return `<section class="atlas-spotlight" aria-labelledby="${id}">
          <p class="atlas-kicker">${esc(kicker)}</p>
          <div class="atlas-spotlight-card" style="${tone(node.app.theme)}">
            <p class="atlas-spotlight-name"><span class="atlas-chip-icon">${appIcon(node.app)}</span>${esc(node.name)}<span class="atlas-spotlight-app"> · ${esc(node.app.name)}</span></p>
            <h2 id="${id}"><a href="${node.url}">${esc(headline)}</a></h2>
            ${node.feature ? `<p class="atlas-spotlight-line">${esc(node.feature)}</p>` : ""}
            ${node.advantage ? `<p class="atlas-spotlight-why">${esc(node.advantage)}</p>` : ""}
            ${node.promisedLand ? `<p class="atlas-pull atlas-pull-sm"><span>${esc(node.promisedLand)}</span></p>` : ""}
            <a class="atlas-text-link" href="${node.url}">Take a closer look <span aria-hidden="true">→</span></a>
          </div>
        </section>`;
}

// Features that read well out of context: complete copy and a real headline, shortlisted first.
const complete = (f) => !f.app.fixture && f.feature && f.advantage && f.promisedLand && headlineOf(f).length >= 28 && headlineOf(f).length <= 90;
function showcaseFeatures(limit, list = allFeatures, { oneperApp = true } = {}) {
  const picks = [];
  const pool = [...list.filter((f) => complete(f) && f.app.shortlist?.has(f.slug)), ...list.filter((f) => complete(f) && f.depth === 1), ...list.filter(complete)];
  for (const f of pool) {
    if (picks.length >= limit) break;
    if (picks.includes(f) || (oneperApp && picks.some((p) => p.app === f.app))) continue;
    picks.push(f);
  }
  return picks;
}

// ---------------------------------------------------------------- pages
const crumbJson = (list) => ({ "@type": "BreadcrumbList", itemListElement: list.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE}${c.url}` })) });
const atlasCrumb = { name: "Feature Atlas", url: ATLAS };

// Atlas CTAs point to the app's The CRM Platform page and to pricing. Never "free" and never a plan name.
// An app whose marketing page is not in the site yet gets no button to it; the next build adds it.
const hasSitePage = (app) => fs.existsSync(path.join(root, app.route.replace(/^\/|\/$/g, ""), "index.html"));
const aboutUrl = (app) => `${SITE}${hasSitePage(app) ? app.route : `${ATLAS}${app.slug}/`}`;
function ctaButtons(app) {
  if (!hasSitePage(app) && app.platform) return "";
  // Platform entries (not apps) are not sold as a plan, so they carry no pricing button.
  return `<div class="button-row atlas-cta-row"><a class="button" href="${app.route}">Check out ${esc(app.name)} <span aria-hidden="true">→</span></a>${app.platform ? "" : `<a class="button button-secondary" href="${registry.pricingUrl || "/pricing/"}">See pricing</a>`}</div>`;
}

function fixtureNote(app) {
  if (app.fixture) return `<p class="atlas-fixture-note"><b>Preview map.</b> This ${esc(app.name)} map is a draft for design review. Once the verified map goes live, it takes this one’s place.</p>`;
  // Entries that are not generally available yet say so on every page (registry "status": "preview").
  return app.status === "preview" ? `<p class="atlas-fixture-note"><b>In preview.</b> ${esc(cleanCopy(app.statusNote || `${app.name} is in preview.`))}</p>` : "";
}

function featurePage(node) {
  const app = node.app;
  const ancestors = [];
  for (let p = node.parent; p; p = p.parent) ancestors.unshift(p);
  const crumbs = [atlasCrumb, { name: app.name, url: `${ATLAS}${app.slug}/` }, { name: node.area.name, url: node.area.url }, ...ancestors.map((a) => ({ name: a.name, url: a.url })), { name: node.name, url: node.url }];
  const navPath = node.navPath.length ? node.navPath : [node.area.name, node.name];
  const rel = related(node);
  const title = `${node.name} — ${app.name} Feature | The CRM Platform Feature Atlas`;
  const description = trimTo(node.description || node.feature || `${node.name} in ${app.name}.`, 158);
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${SITE}${node.url}#webpage`, name: `${node.name} in ${app.name}`, url: `${SITE}${node.url}`, description, isPartOf: { "@id": `${SITE}${ATLAS}#atlas` }, about: { "@type": "SoftwareApplication", name: app.name, url: aboutUrl(app), applicationCategory: "BusinessApplication" }, keywords: node.tags.join(", ") },
    crumbJson(crumbs)
  ] };
  const headline = headlineOf(node);
  const plainLine = node.feature || node.description;
  const onPage = [(node.advantage || node.promisedLand) ? ["why", "What sets it apart"] : null, node.how || node.limits ? ["use", "How to use it"] : null, node.screenshot ? ["screen", "In the product"] : null, node.children.length ? ["inside", "Inside this feature"] : null, rel.length ? ["related", "Related features"] : null].filter(Boolean);
  const body = `${atlasBar(crumbs)}
    <div class="atlas-docs">
${railHtml(app, node)}
      <article class="atlas-doc" style="${tone(app.theme)}">
        <header class="atlas-doc-head">
          <p class="atlas-doc-meta"><a class="atlas-app-chip" href="${ATLAS}${app.slug}/"><span class="atlas-chip-icon">${appIcon(app)}</span>${esc(app.name)}</a><span class="atlas-coord" title="Atlas coordinate">${esc(node.coordinate)}</span>${app.fixture ? '<span class="atlas-flag">Preview</span>' : app.status === "preview" ? '<span class="atlas-flag">In preview</span>' : ""}</p>
          ${headline ? `<p class="atlas-doc-name">${esc(node.name)}</p>
          <h1>${esc(headline)}</h1>` : `<h1>${esc(node.name)}</h1>`}
          ${plainLine ? `<p class="atlas-lede">${esc(plainLine)}</p>` : ""}
          <div class="atlas-where"><span class="atlas-where-label">Where to find it in ${esc(app.name)}</span><ol class="atlas-where-path">${navPath.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>${node.route ? `<code class="atlas-route">${esc(node.route)}</code>` : ""}</div>
          ${fixtureNote(app)}
        </header>
        ${storyHtml(node)}${practicalHtml(node) ? `
        ${practicalHtml(node)}` : ""}
        ${node.screenshot ? `<section class="atlas-shot-section" id="screen" aria-labelledby="screen-title"><div class="atlas-section-head"><p class="atlas-kicker">In the product</p><h2 id="screen-title">How it looks in ${esc(app.name)}.</h2></div><div class="shots shots--single" data-shots>${shotFigure(node.screenshot, { sizes: "(min-width: 1200px) 760px, (min-width: 900px) 62vw, 100vw" })}</div></section>` : ""}
        ${node.children.length ? `<section class="atlas-inside" id="inside" aria-labelledby="inside-title"><div class="atlas-section-head"><p class="atlas-kicker">Inside this feature</p><h2 id="inside-title">${plural(node.children.length, "part")} that ${node.children.length === 1 ? "powers" : "power"} it.</h2></div><div class="atlas-card-grid">${node.children.map((c) => featureCard(c)).join("")}</div></section>` : ""}
        ${rel.length ? `<section class="atlas-related" id="related" aria-labelledby="related-title"><div class="atlas-section-head"><p class="atlas-kicker">Related features</p><h2 id="related-title">Pairs well with.</h2></div><div class="atlas-card-grid">${rel.map((r) => featureCard(r, { showApp: r.app !== app })).join("")}</div></section>` : ""}
        ${ctaButtons(app) ? `<section class="atlas-doc-cta" aria-labelledby="doc-cta-title"><div><p class="atlas-kicker">${esc(app.name)}</p><h2 id="doc-cta-title">Start using ${esc(node.name.length > 42 ? "this feature" : node.name)}.</h2><p>${esc(app.tagline || app.description || "")}</p></div>${ctaButtons(app)}</section>` : ""}
        <nav class="atlas-pager" aria-label="More ${esc(app.name)} features">${node.prev ? `<a class="atlas-pager-prev" href="${node.prev.url}"><small>Previous</small><span>${esc(node.prev.name)}</span></a>` : "<span></span>"}${node.next ? `<a class="atlas-pager-next" href="${node.next.url}"><small>Next</small><span>${esc(node.next.name)}</span></a>` : "<span></span>"}</nav>
      </article>
      <aside class="atlas-aside" aria-label="About this feature">
        <div class="atlas-aside-block"><p class="atlas-aside-label">On this page</p><ul class="atlas-toc">${onPage.map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join("")}</ul></div>
        <div class="atlas-aside-block"><p class="atlas-aside-label">Coordinate</p><p class="atlas-aside-coord">${esc(node.coordinate)}</p><p class="atlas-aside-small">${esc(app.name)} · ${esc(node.area.name)}${node.depth > 1 ? ` · level ${node.depth}` : ""}</p></div>
        ${node.tags.length ? `<div class="atlas-aside-block"><p class="atlas-aside-label">Tags</p><ul class="atlas-tags">${node.tags.map((t) => `<li><a href="${ATLAS}?q=${encodeURIComponent(t)}">${esc(t)}</a></li>`).join("")}</ul></div>` : ""}
        <div class="atlas-aside-block atlas-aside-ask"><p>Unsure whether this is the right feature?</p><button type="button" data-ask-open>${sparkGlyph}Ask the Atlas</button></div>
      </aside>
    </div>`;
  return page({ route: node.url, title, description, jsonLd, body, noindex: app.fixture, footerCta: false, bodyClass: "atlas-body-doc" });
}

function featureCard(node, { showApp = false } = {}) {
  const trail = [node.area.name, ...(function up() { const out = []; for (let p = node.parent; p; p = p.parent) out.unshift(p.name); return out; })()].join(" › ");
  return `<a class="atlas-card" href="${node.url}" style="${tone(node.app.theme)}"><span class="atlas-card-meta">${showApp ? `<span class="atlas-card-app">${appIcon(node.app)}${esc(node.app.name)}</span>` : `<span>${esc(trail)}</span>`}<span class="atlas-coord">${esc(node.coordinate)}</span></span><strong>${esc(node.name)}</strong><span class="atlas-card-copy">${esc(trimTo(node.benefit || node.description, 120))}</span>${node.children.length ? `<span class="atlas-card-sub">+ ${plural(node.children.length, "sub-feature")}</span>` : ""}</a>`;
}

// The product video on an app's Atlas landing page. It is the same video as the
// app's marketing page and comes from videos/library.json (see docs/video-library.md).
// An app whose video is not published yet simply has no video section.
const videoLibraryFile = path.join(root, "videos", "library.json");
const libraryVideos = new Map((fs.existsSync(videoLibraryFile) ? readJson(videoLibraryFile).groups : []).flatMap((g) => g.videos).filter((v) => v.youtubeId && v.poster).map((v) => [v.slug, v]));
function appVideo(app) {
  const video = libraryVideos.get(app.slug);
  if (!video) return "";
  const poster = `/images/videos/${video.poster}`;
  return `<section class="atlas-app-video" id="product-video" aria-labelledby="product-video-title"><div class="atlas-section-head"><p class="atlas-kicker">Product video · ${esc(video.duration)}</p><h2 id="product-video-title">${esc(video.title)}</h2></div><div class="video-card atlas-video" data-video-card data-youtube-id="${esc(video.youtubeId)}" data-title="${esc(video.title)}" data-duration="${esc(video.duration)}"${video.playX || video.playY ? ` style="${[video.playX ? `--vc-play-x: ${esc(video.playX)}` : "", video.playY ? `--vc-play-y: ${esc(video.playY)}` : ""].filter(Boolean).join("; ")}"` : ""}><button class="video-card-poster" type="button" aria-label="Play video: ${esc(video.title)} (${esc(video.duration)})"><picture><source type="image/webp" srcset="${poster}-640.webp 640w, ${poster}.webp 1280w" sizes="(min-width: 1100px) 760px, (min-width: 760px) 70vw, 100vw"><img src="${poster}.jpg" width="1280" height="720" alt="" loading="lazy" decoding="async"></picture><span class="video-card-glint" aria-hidden="true"></span><span class="video-card-play" aria-hidden="true"></span><span class="video-card-badge" aria-hidden="true">${esc(video.duration)}</span></button></div><p class="atlas-app-video-more"><a class="atlas-text-link" href="/videos/${video.slug}/">See every video in the Video Library <span aria-hidden="true">→</span></a></p></section>`;
}

function appPage(app) {
  const route = `${ATLAS}${app.slug}/`;
  const crumbs = [atlasCrumb, { name: app.name, url: route }];
  const title = `${app.name} Features | The CRM Platform Feature Atlas`;
  const description = trimTo(app.mapped
    ? `All of ${app.name} in one place: what each feature does, where it lives, and why it matters. ${plural(app.features.length, "feature")} across ${plural(app.areas.length, "area")}.`
    : `Take a look at ${app.name} in The CRM Platform Feature Atlas: ${app.tagline || app.description}`, 158);
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": `${SITE}${route}#page`, name: `${app.name} features`, url: `${SITE}${route}`, description, isPartOf: { "@id": `${SITE}${ATLAS}#atlas` }, about: { "@type": "SoftwareApplication", name: app.name, url: aboutUrl(app), applicationCategory: "BusinessApplication" },
      ...(app.mapped ? { mainEntity: { "@type": "ItemList", numberOfItems: app.areas.reduce((n, a) => n + a.features.length, 0), itemListElement: app.areas.flatMap((a) => a.features).map((f, i) => ({ "@type": "ListItem", position: i + 1, name: f.name, url: `${SITE}${f.url}` })) } } : {}) },
    crumbJson(crumbs)
  ] };
  const depth = app.features.reduce((m, f) => Math.max(m, f.depth), 0);
  const stats = app.mapped ? `<dl class="atlas-stats"><div><dt>Features</dt><dd>${app.features.length}</dd></div><div><dt>Areas</dt><dd>${app.areas.length}</dd></div><div><dt>Levels deep</dt><dd>${depth}</dd></div><div><dt>Coordinate</dt><dd class="atlas-mono">${esc(app.code)}</dd></div></dl>` : "";
  const areas = app.mapped ? `<section class="atlas-areas" aria-labelledby="areas-title"><div class="atlas-section-head"><p class="atlas-kicker">Areas</p><h2 id="areas-title">All the areas of ${esc(app.name)}.</h2></div>
        <div class="atlas-area-grid">${app.areas.map((area) => {
          const count = (function count(list) { return list.reduce((n, f) => n + 1 + count(f.children), 0); })(area.features);
          const shown = area.features.slice(0, 8);
          return `<section class="atlas-area-card" id="${area.anchor}" aria-labelledby="${area.anchor}-title"><header><span class="atlas-coord">${esc(area.coordinate)}</span><span class="atlas-area-count">${plural(count, "feature")}</span></header><h3 id="${area.anchor}-title">${esc(area.name)}</h3>${area.summary ? `<p>${esc(area.summary)}</p>` : ""}<ul>${shown.map((f) => `<li><a href="${f.url}"><span>${esc(f.name)}</span>${f.children.length ? `<small>+${f.children.length}</small>` : ""}<i aria-hidden="true">→</i></a></li>`).join("")}</ul>${area.features.length > shown.length ? `<p class="atlas-area-more">+ ${area.features.length - shown.length} more in the list on the left</p>` : ""}</section>`;
        }).join("")}</div></section>` : `<section class="atlas-charting" aria-labelledby="charting-title"><div class="atlas-charting-map" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div><p class="atlas-kicker">Being charted</p><h2 id="charting-title">The complete ${esc(app.name)} map is coming.</h2><p>We’re recording each ${esc(app.name)} feature straight from the product. While the map is being finished, here’s where ${esc(app.name)} shines:</p><ul class="atlas-highlights">${(app.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("")}</ul><p><a class="atlas-text-link" href="${app.route}">Read more about ${esc(app.name)} <span aria-hidden="true">→</span></a></p></div></section>`;
  const seenShots = new Set();
  const appShots = app.features.filter((f) => f.screenshot && !seenShots.has(f.screenshot.src) && seenShots.add(f.screenshot.src)).sort((a, b) => a.screenshot.rank - b.screenshot.rank).slice(0, 8);
  const spotlight = app.mapped ? (app.features.find((f) => app.shortlist?.has(f.slug) && f.promisedLand) || app.features.find((f) => f.promisedLand)) : null;
  const video = appVideo(app);
  const body = `${atlasBar(crumbs)}
    <div class="atlas-docs">
${railHtml(app, null)}
      <article class="atlas-doc atlas-app" style="${tone(app.theme)}">
        <header class="atlas-app-hero">
          <span class="atlas-app-tile" aria-hidden="true">${appIcon(app)}</span>
          <p class="atlas-kicker">${esc(app.cat.title)} · Feature Atlas</p>
          <h1>${esc(app.name)}</h1>
          <p class="atlas-app-tagline">${esc(app.tagline || "")}</p>
          ${app.pitch || app.description ? `<p class="atlas-lede">${esc(app.pitch || app.description)}</p>` : ""}
          ${stats}
          ${ctaButtons(app)}
          ${fixtureNote(app)}
        </header>
        ${video}
        ${spotlight ? spotlightHtml(spotlight, { kicker: "Start here", id: "spotlight-title" }) : ""}
        ${appShots.length ? `<section class="atlas-shot-section atlas-app-shots" id="screens" aria-labelledby="screens-title"><div class="atlas-section-head"><p class="atlas-kicker">In the product</p><h2 id="screens-title">Watch ${esc(app.name)} in action.</h2></div><div class="shots" data-shots>${appShots.map((f) => shotFigure(f.screenshot, { link: `<a href="${f.url}">Explore ${esc(f.name)} <span aria-hidden="true">→</span></a>` })).join("")}</div></section>` : ""}
        ${areas}${app.planned?.length ? `
        <section class="atlas-planned" id="coming" aria-labelledby="coming-title"><div class="atlas-section-head"><p class="atlas-kicker">Coming</p><h2 id="coming-title">Planned, not built.</h2></div>${app.plannedNote ? `<p class="atlas-planned-note">${esc(app.plannedNote)}</p>` : ""}<ul class="atlas-planned-list">${app.planned.map((p) => `<li><b>${esc(p.name)}</b><span>${esc(p.what)}</span></li>`).join("")}</ul></section>` : ""}
      </article>
    </div>`;
  return page({ route, title, description, jsonLd, body, noindex: false, footerCta: true, bodyClass: "atlas-body-app", video: Boolean(video) });
}

function homePage() {
  const route = ATLAS;
  const title = "Feature Atlas — All The CRM Platform Features, Mapped | The CRM Platform";
  const description = `Look up any feature across all ${APP_COUNT} The CRM Platform apps. Learn what it does, where it sits in the product, and how it helps your business.`;
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": `${SITE}${ATLAS}#atlas`, name: "The CRM Platform Feature Atlas", url: `${SITE}${ATLAS}`, description, isPartOf: { "@id": `${SITE}/#website` },
      mainEntity: { "@type": "ItemList", numberOfItems: apps.length, itemListElement: apps.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: `${a.name} features`, url: `${SITE}${ATLAS}${a.slug}/` })) } },
    crumbJson([{ name: "Home", url: "/" }, atlasCrumb])
  ] };
  const sample = showcaseFeatures(1)[0];
  const grid = categories.map((cat) => `<section class="atlas-cat" style="--cat-tone: var(--${cat.tone})" aria-labelledby="cat-${cat.id}">
          <header class="atlas-cat-head"><span class="atlas-cat-icon">${categoryIcon(cat)}</span><div><h2 id="cat-${cat.id}">${esc(cat.title)}</h2><p>${esc(cat.helper)}</p></div></header>
          <div class="atlas-app-grid">${apps.filter((a) => a.category === cat.id).map((a) => `<a class="atlas-app-card" href="${ATLAS}${a.slug}/" style="${tone(a.theme)}"><span class="atlas-app-card-top"><span class="atlas-app-card-icon">${appIcon(a)}</span><span class="atlas-coord">${esc(a.code)}</span></span><strong>${esc(a.name)}</strong><span class="atlas-app-card-copy">${esc(trimTo(a.tagline || a.description, 96))}</span><span class="atlas-app-card-foot">${a.mapped ? `${plural(a.features.length, "feature")} · ${plural(a.areas.length, "area")}${a.fixture ? " · preview" : a.status === "preview" ? " · in preview" : ""}` : "Being charted"}<i aria-hidden="true">→</i></span></a>`).join("")}</div>
        </section>`).join("");
  const body = `${atlasBar([{ name: "Home", url: "/" }, atlasCrumb])}
    <div class="atlas-docs atlas-docs-home">
${railHtml(null, null)}
    <div class="atlas-doc atlas-app atlas-home-main">
    <section class="atlas-hero" aria-labelledby="atlas-title">
      <div class="atlas-hero-grid" aria-hidden="true"></div>
      <div class="atlas-hero-inner">
        <p class="atlas-hero-kicker"><span class="atlas-glyph" aria-hidden="true"></span>Feature Atlas · ${APP_COUNT} apps<span class="atlas-hide-sm"> · ${plural(totalFeatures, "feature")} mapped</span></p>
        <h1 id="atlas-title">Every feature.<br><em>Why each one matters.</em></h1>
        <p class="atlas-hero-lede">Look across all ${APP_COUNT} The CRM Platform apps from a single search box. Locate the feature you need, see where it sits, and learn what it can do for your business.</p>
        <form class="atlas-hero-search" role="search" action="${ATLAS}" method="get" data-hero-search>
          ${searchGlyph}
          <label class="atlas-visually-hidden" for="atlas-hero-input">Search every The CRM Platform feature</label>
          <input id="atlas-hero-input" name="q" type="search" autocomplete="off" spellcheck="false" placeholder="Try “split test,” “invoices,” or “webinar replay”" role="combobox" aria-expanded="false" aria-controls="atlas-hero-results" aria-autocomplete="list">
          <kbd>⌘K</kbd>
          <div class="atlas-hero-results" id="atlas-hero-results" role="listbox" aria-label="Search results" hidden data-hero-results></div>
        </form>
        <div class="atlas-hero-actions"><button class="atlas-ask-trigger atlas-ask-trigger-lg" type="button" data-ask-open>${sparkGlyph}<span>Ask the Atlas: “Does The CRM Platform have…?”</span></button></div>
        <dl class="atlas-hero-stats"><div><dt>Apps</dt><dd>${APP_COUNT}</dd></div><div><dt>Features mapped</dt><dd>${totalFeatures.toLocaleString("en-US")}</dd></div><div><dt>Areas</dt><dd>${totalAreas}</dd></div><div><dt>Maps published</dt><dd>${mappedCoreApps.length}<small>/${APP_COUNT}</small></dd></div></dl>
      </div>
    </section>
${sample ? `    <section class="atlas-featured" aria-label="Featured feature">
      <div class="site-wrap">
        ${spotlightHtml(sample, { kicker: "Pulled from the Atlas", id: "featured-title" })}
      </div>
    </section>
` : ""}    <section class="atlas-directory" aria-labelledby="directory-title">
      <div class="site-wrap">
        <div class="atlas-directory-head"><p class="atlas-kicker">Browse by app</p><h2 id="directory-title">${APP_COUNT} apps, organized by how you work.</h2></div>
        ${grid}
      </div>
    </section>
    </div>
    </div>`;
  return page({ route, title, description, jsonLd, body, noindex: false, footerCta: true, bodyClass: "atlas-body-home" });
}

// ---------------------------------------------------------------- write
// Everything under feature-atlas/<app-slug>/ is generated; clear it first.
for (const app of apps) fs.rmSync(path.join(atlasDir, app.slug), { recursive: true, force: true });
for (const entry of fs.readdirSync(atlasDir, { withFileTypes: true })) {
  if (entry.isDirectory() && !["data"].includes(entry.name) && !appBySlug.has(entry.name)) fs.rmSync(path.join(atlasDir, entry.name), { recursive: true, force: true });
}

let pages = 0;
writeFile("feature-atlas/index.html", homePage()); pages++;
for (const app of apps) {
  writeFile(`feature-atlas/${app.slug}/index.html`, appPage(app)); pages++;
  if (app.mapped) {
    const toTree = (n) => ({ n: n.name, u: n.url, ...(n.children.length ? { c: n.children.map(toTree) } : {}) });
    writeFile(`feature-atlas/${app.slug}/tree.json`, JSON.stringify(app.areas.map((a) => ({ n: a.name, u: a.url, c: a.features.map(toTree) }))));
  }
}
for (const node of allFeatures) { writeFile(`feature-atlas${node.url.slice(ATLAS.length - 1)}index.html`, featurePage(node)); pages++; }

// Search index: apps, areas, and features. Short keys keep the file small.
const index = [
  ...apps.map((a) => ({ k: "app", n: a.name, a: a.slug, an: a.name, c: a.code, u: `${ATLAS}${a.slug}/`, d: a.tagline || "", t: [a.cat.title.toLowerCase()], x: [a.description || "", ...(a.highlights || [])].join(" ") })),
  ...apps.flatMap((a) => a.areas.map((area) => ({ k: "area", n: area.name, a: a.slug, an: a.name, c: area.coordinate, u: area.url, d: area.summary, b: [] }))),
  ...allFeatures.map((f) => {
    const trail = [f.area.name]; for (let p = f.parent; p; p = p.parent) trail.splice(1, 0, p.name);
    return { k: "feature", n: f.name, a: f.app.slug, an: f.app.name, c: f.coordinate, u: f.url, b: trail, d: f.description, t: f.tags, f: f.feature, v: f.advantage, e: f.benefit, p: f.promisedLand };
  })
];
writeFile("feature-atlas/search-index.json", JSON.stringify({ v: 1, generated: new Date().toISOString().slice(0, 10), apps: apps.map((a) => ({ s: a.slug, n: a.name, th: a.theme })), items: index }));

// Indexable routes for the sitemap. Fixture maps stay out.
const routes = [ATLAS, ...apps.map((a) => `${ATLAS}${a.slug}/`), ...allFeatures.filter((f) => !f.app.fixture).map((f) => f.url)];
writeFile("feature-atlas/routes.json", `${JSON.stringify({ note: "Generated by scripts/build-feature-atlas.mjs. Indexable Feature Atlas routes.", routes }, null, 2)}\n`);

// Site QA rejects legacy wording on indexable pages; flag it here first.
for (const route of routes) {
  const html = fs.readFileSync(path.join(root, route.replace(/^\//, ""), "index.html"), "utf8").replaceAll("#", "");
  if (/groove/i.test(html)) warn(`${route}: still contains "Groove" wording (app or area copy); add a registry copyRewrites rule`);
}

// ---------------------------------------------------------------- site CTA
const CTA_START = "<!-- feature-atlas-cta:start -->";
const CTA_END = "<!-- feature-atlas-cta:end -->";
const CTA_CSS = `<link rel="stylesheet" href="/css/feature-atlas-cta.css?v=${ASSET_VERSION}">`;
// Insert before the page's closing section; first anchor found wins.
const CTA_ANCHORS = [
  '<section class="suite-close', '<section class="bb-close', '<section class="cg-close', '<section class="cs-close', '<section class="im-close',
  '<section class="cc-final', '<section class="pb-final',
  '<section class="section-tight"><div class="site-wrap"><div class="product-plan-close',
  '<section class="section" id="related-workflow"><div class="site-wrap"><div class="feature-parent-panel',
  '<section class="section-tight"><div class="site-wrap"><div class="scale-cta">'
];
const featurePageTargets = {
  "forms/index.html": "mail",
  "features/smart-forms/index.html": "mail",
  "automations/index.html": "mail",
  "sequences/index.html": "mail",
  "proof-widget/index.html": "pay",
  "ideal-client-profile/index.html": "campaigns",
  "integrations-and-automations/index.html": null,
  "team-and-workspaces/index.html": null
};
// Right side of the CTA band: a few real features, headline first, no framework labels.
function ctaPeek(features, { showApp = false } = {}) {
  if (!features.length) return "";
  return `<ul class="atlas-cta-peek" aria-label="A few features from the Atlas">${features.map((f) => `<li><a href="${f.url}"><small>${esc(showApp ? f.app.name : f.name)}</small><b>${esc(headlineOf(f))}</b></a></li>`).join("")}</ul>`;
}

function ctaBlock({ href, kicker, heading, copy, button, meta, peek = "" }) {
  return `${CTA_START}
    <section class="atlas-cta-band" aria-labelledby="atlas-cta-title"><div class="site-wrap"><div class="atlas-cta">
      <div class="atlas-cta-copy"><p class="atlas-cta-kicker"><span aria-hidden="true"></span>${esc(kicker)}</p><h2 id="atlas-cta-title">${heading}</h2><p>${esc(copy)}</p><div class="atlas-cta-actions"><a class="button" href="${href}">${esc(button)} <span aria-hidden="true">→</span></a>${meta ? `<small>${esc(meta)}</small>` : ""}</div></div>
      ${peek}
    </div></div></section>
    ${CTA_END}`;
}
function appCta(app) {
  return ctaBlock({
    href: `${ATLAS}${app.slug}/`,
    kicker: `Feature Atlas · ${app.name}`,
    heading: `Every ${esc(app.name)} feature, plus <em>what each one delivers.</em>`,
    copy: `Go through each ${app.name} feature, check where it sits in the app, and pick the one that helps your business move ahead today.`,
    button: `Explore the ${app.name} atlas`,
    peek: ctaPeek(showcaseFeatures(3, app.features, { oneperApp: false })),
    meta: app.mapped && !app.fixture ? `${plural(app.features.length, "feature")} across ${plural(app.areas.length, "area")}` : ""
  });
}
const atlasCta = (heading) => ctaBlock({
  href: ATLAS,
  kicker: `Feature Atlas · ${APP_COUNT} apps`,
  heading,
  copy: `Look up any feature across all ${APP_COUNT} The CRM Platform apps. Find out what it does, where it lives, and how it helps your business.`,
  peek: ctaPeek(showcaseFeatures(3), { showApp: true }),
  button: "Open the Feature Atlas",
  meta: realApps.length ? `${plural(realApps.reduce((n, a) => n + a.features.length, 0), "feature")} mapped to date` : ""
});

function injectCta(relative, block, anchors = CTA_ANCHORS) {
  const file = path.join(root, relative);
  if (!fs.existsSync(file)) { warn(`CTA target missing: ${relative}`); return false; }
  let html = fs.readFileSync(file, "utf8");
  const start = html.indexOf(CTA_START);
  if (start >= 0) {
    const end = html.indexOf(CTA_END, start) + CTA_END.length;
    html = html.slice(0, start) + block + html.slice(end);
  } else {
    const anchor = anchors.find((a) => html.includes(a));
    if (anchor) html = html.replace(anchor, `${block}\n    ${anchor}`);
    else {
      const mainEnd = html.lastIndexOf("</main>");
      const lastSection = html.lastIndexOf("<section", mainEnd);
      if (lastSection < 0) { warn(`CTA: no insertion point in ${relative}`); return false; }
      html = `${html.slice(0, lastSection)}${block}\n    ${html.slice(lastSection)}`;
    }
  }
  html = html.replace(/\s*<link rel="stylesheet" href="\/css\/feature-atlas-cta\.css\?v=[^"]*">/, "");
  html = html.replace("</head>", `  ${CTA_CSS}\n</head>`);
  fs.writeFileSync(file, html);
  return true;
}

// "See it in action": 2-4 featured visuals on each app marketing page, placed after the
// product story and before the updates / related apps / Atlas CTA, whichever comes first.
const SHOTS_START = "<!-- scale-shots:start -->";
const SHOTS_END = "<!-- scale-shots:end -->";
const SHOTS_ANCHORS = ['<section class="product-updates"', '<section class="section" id="related-workflow"', CTA_START];
function appShowcase(app) {
  const nodeBySlug = new Map(app.features.map((f) => [f.slug, f]));
  const featured = Object.entries(screenshots)
    .filter(([key, shot]) => key.startsWith(`${app.slug}/`) && shot.featured && shot.src && localExists(shot.src))
    .sort((a, b) => a[1].featured - b[1].featured).slice(0, 4);
  if (featured.length < 2) return "";
  const figures = featured.map(([key, shot]) => {
    const node = nodeBySlug.get(key.slice(app.slug.length + 1));
    return shotFigure(shotData(shot), { link: node ? `<a href="${node.url}">Take a closer look <span aria-hidden="true">→</span></a>` : "" });
  }).join("");
  return `${SHOTS_START}
    <section class="section shots-section" id="see-it-in-action" aria-labelledby="shots-title"><div class="site-wrap"><div class="shots-head"><div><span class="eyebrow">See it in action</span><h2 class="section-title" id="shots-title">Up close with ${esc(app.name)}.</h2></div><p>These are the screens you’ll use day to day. Select one to view it at full size.</p></div><div class="shots" data-shots>${figures}</div></div></section>
    ${SHOTS_END}`;
}
function injectShots(relative, block) {
  const file = path.join(root, relative);
  if (!fs.existsSync(file)) { warn(`Shots target missing: ${relative}`); return false; }
  let html = fs.readFileSync(file, "utf8");
  // Pages laid out with feature rows (css/feature-rows.css) place their own visuals beside
  // the copy they prove; never append the 4-up gallery or strip their shots assets.
  if (/class="[^"]*\bfr-hero-shot\b/.test(html) || html.includes("/css/feature-rows.css")) return false;
  const start = html.indexOf(SHOTS_START);
  if (start >= 0) {
    const end = html.indexOf(SHOTS_END, start) + SHOTS_END.length;
    html = html.slice(0, start).replace(/\s*$/, "\n    ") + html.slice(end).replace(/^\s*/, "");
  }
  html = html.replace(/\s*<link rel="stylesheet" href="\/css\/shots\.css\?v=[^"]*">/, "").replace(/\s*<script defer src="\/js\/shots\.js\?v=[^"]*"><\/script>/, "");
  if (block) {
    const at = SHOTS_ANCHORS.map((a) => html.indexOf(a)).filter((i) => i >= 0).sort((a, b) => a - b)[0];
    if (at === undefined) { warn(`Shots: no insertion point in ${relative}`); return false; }
    html = `${html.slice(0, at)}${block}\n    ${html.slice(at)}`;
    html = html.replace("</head>", `  ${SHOTS_CSS}\n</head>`).replace("</body>", `  ${SHOTS_JS}\n</body>`);
  }
  fs.writeFileSync(file, html);
  return Boolean(block);
}

let injected = 0;
let showcased = 0;
if (!args.has("--no-inject")) {
  for (const app of apps) {
    const relative = `${app.route.replace(/^\/|\/$/g, "")}/index.html`;
    if (injectCta(relative, appCta(app))) injected++;
    if (injectShots(relative, appShowcase(app))) showcased++;
  }
  for (const [relative, slug] of Object.entries(featurePageTargets)) {
    const block = slug ? appCta(appBySlug.get(slug)) : atlasCta("See every feature <em>across The CRM Platform.</em>");
    if (injectCta(relative, block)) injected++;
  }
  // Homepage: before the closing FAQ/CTA block.
  if (injectCta("index.html", atlasCta("See every feature <em>across The CRM Platform.</em>"), ['<section class="platform-faq', '<section class="platform-final', '<section class="section home-faq'])) injected++;
}

if (!args.has("--no-discovery")) {
  execFileSync(process.execPath, [path.join(root, "scripts/generate-discovery-files.js")], { stdio: "inherit" });
}

if (rewriteCount) warnings.unshift(`${rewriteCount} legacy product name(s) rewritten by registry copyRewrites`);
if (skippedLegacy.length) warnings.unshift(`${skippedLegacy.length} feature(s) still mention Groove after copyRewrites and were left out for review: ${skippedLegacy.join(", ")}`);
if (skippedUnreleased) warnings.unshift(`${skippedUnreleased} unreleased ("coming soon") feature(s) left out`);
console.log(`Feature Atlas: ${pages} pages, ${totalFeatures} features across ${mappedCoreApps.length}/${APP_COUNT} mapped apps${mappedApps.length > mappedCoreApps.length ? ` plus ${mappedApps.length - mappedCoreApps.length} platform map(s)` : ""} (${mappedApps.filter((a) => a.fixture).map((a) => a.slug).join(", ") || "no"} fixtures), ${routes.length} indexable routes, CTA on ${injected} pages, product visuals on ${allFeatures.filter((f) => f.screenshot).length} feature pages and ${showcased} app pages.`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const w of warnings.slice(0, 60)) console.log(`  - ${w}`);
  if (warnings.length > 60) console.log(`  … ${warnings.length - 60} more`);
}
