#!/usr/bin/env node
// Video Library generator.
//
// Reads videos/library.json and writes:
//   videos/index.html          the first video (The CRM Platform overview)
//   videos/<slug>/index.html   one page per video
//   videos/routes.json         indexable Video Library routes (sitemap)
// With --discovery it then regenerates sitemap.xml and llms.txt through
// scripts/generate-discovery-files.js. That is opt-in because llms.txt has
// hand edits the discovery generator does not reproduce: after running it,
// keep the sitemap.xml change and review the llms.txt diff before committing.
//
// A video with no youtubeId is a placeholder: it shows "Coming soon", is
// noindex, and stays out of the sitemap until the id is filled in.
// Folders in videos/ that the library no longer lists are removed.
//
// Usage: node scripts/build-video-library.mjs [--discovery]
// Docs:  docs/video-library.md

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "videos");
const args = new Set(process.argv.slice(2));
const SITE = "https://example.com";
const BASE = "/videos/";
// Keep these equal to the ?v= values the rest of the site serves (see docs/video-cards.md, cache rule).
const ASSET_VERSION = "20260928sync1";
const SITE_JS_VERSION = "20261123pay1";
const FLAGSHIP_JS_VERSION = "20261127wlpop1";
const FLAGSHIP_CSS_VERSION = "20261127wlpop1";
// Bump when css/video-library.css or js/video-library.js changes.
const LIBRARY_CSS_VERSION = "20261008vid1";
const LIBRARY_JS_VERSION = "20261008vid1";
const ID_PATTERN = /^[\w-]{11}$/;
const warnings = [];

const esc = (value) => String(value ?? "")
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const fail = (message) => { console.error(`Video Library: ${message}`); process.exit(1); };

// ------------------------------------------------------------------- data
const library = JSON.parse(fs.readFileSync(path.join(outDir, "library.json"), "utf8"));
const videos = [];
for (const group of library.groups) {
  for (const raw of group.videos) {
    const video = { ...raw, group: group.title, live: Boolean(raw.youtubeId) };
    if (!/^[a-z0-9-]+$/.test(video.slug || "")) fail(`bad slug "${video.slug}"`);
    if (videos.some((v) => v.slug === video.slug)) fail(`duplicate slug "${video.slug}"`);
    if (!video.name || !video.title || !video.description) fail(`${video.slug}: name, title and description are required`);
    if (video.live && !ID_PATTERN.test(video.youtubeId)) fail(`${video.slug}: youtubeId must be the 11-character YouTube id`);
    if (video.live && !/^(\d+:)?\d+:\d\d$/.test(video.duration || "")) fail(`${video.slug}: duration must look like 1:52 or 1:44:17`);
    if (video.live && !video.poster) warnings.push(`${video.slug}: published without a poster, so it shows a plain plate and has no VideoObject data yet`);
    if (video.poster) {
      for (const suffix of [".jpg", ".webp", "-640.webp"]) {
        if (!fs.existsSync(path.join(root, "images", "videos", `${video.poster}${suffix}`))) fail(`${video.slug}: missing images/videos/${video.poster}${suffix}`);
      }
    }
    if (video.page && !fs.existsSync(path.join(root, video.page, "index.html"))) {
      warnings.push(`${video.slug}: ${video.page} has no page yet, so the link is left out`);
      delete video.page;
    }
    videos.push(video);
  }
}
if (!videos.length || !videos[0].live) fail("the first video must be a published one; it is the /videos/ page");
videos.forEach((video, index) => {
  video.route = index === 0 ? BASE : `${BASE}${video.slug}/`;
  video.prev = videos[index - 1] || null;
  video.next = videos[index + 1] || null;
});
const liveCount = videos.filter((v) => v.live).length;

// ------------------------------------------------------------------ markup
const isoDuration = (duration) => { const [s = 0, m = 0, h = 0] = duration.split(":").map(Number).reverse(); return `PT${h ? `${h}H` : ""}${m}M${s}S`; };
const posterUrl = (video, suffix = ".jpg") => `/images/videos/${video.poster}${suffix}`;

function picture(video, loading) {
  if (!video.poster) return "";
  return `<picture><source type="image/webp" srcset="${posterUrl(video, "-640.webp")} 640w, ${posterUrl(video, ".webp")} 1280w" sizes="(min-width: 1320px) 940px, (min-width: 1024px) 70vw, 100vw"><img src="${posterUrl(video)}" width="1280" height="720" alt="" ${loading} decoding="async"></picture>`;
}

function player(video) {
  if (!video.live) {
    return `<div class="vl-soon${video.poster ? " vl-soon--poster" : ""}">${video.poster ? picture(video, 'loading="eager" fetchpriority="high"') : ""}<p class="vl-soon-note"><span class="vl-soon-badge">Coming soon</span><strong>This video is not ready yet.</strong><span>It will appear in this spot once it goes live.</span></p></div>`;
  }
  const playPos = [video.playX ? `--vc-play-x: ${esc(video.playX)}` : "", video.playY ? `--vc-play-y: ${esc(video.playY)}` : ""].filter(Boolean).join("; ");
  const playAt = playPos ? ` style="${playPos}"` : "";
  return `<div class="video-card vl-player" data-vl-player data-youtube-id="${esc(video.youtubeId)}" data-title="${esc(video.title)}"${playAt}><button class="video-card-poster" type="button" aria-label="Play video: ${esc(video.title)} (${esc(video.duration)})">${picture(video, 'loading="eager" fetchpriority="high"')}<span class="video-card-glint" aria-hidden="true"></span><span class="video-card-play" aria-hidden="true"></span><span class="video-card-badge" aria-hidden="true">${esc(video.duration)}</span></button></div>`;
}

function stage(video) {
  const meta = video.live ? `${esc(video.group)} · ${esc(video.duration)}` : `${esc(video.group)} · Coming soon`;
  const pageLink = video.page ? `<a class="button button-secondary" href="${esc(video.page)}">${esc(video.pageLabel || `Explore ${video.name}`)} <span aria-hidden="true">→</span></a>` : "";
  const next = video.next ? `<a class="button vl-next" href="${video.next.route}" data-vl-link><span class="vl-next-label">Up next</span><span class="vl-next-name">${esc(video.next.name)}</span><span aria-hidden="true">→</span></a>` : "";
  const prev = video.prev ? `<a class="vl-prev" href="${video.prev.route}" data-vl-link><span aria-hidden="true">←</span> Previous: ${esc(video.prev.name)}</a>` : "";
  return `<article class="vl-stage" data-vl-stage data-vl-slug="${video.slug}">
        ${player(video)}
        <div class="vl-info">
          <p class="vl-meta">${meta}</p>
          <h1 class="vl-title" tabindex="-1">${esc(video.title)}</h1>
          <p class="vl-text">${esc(video.description)}</p>
          <div class="vl-actions">${next}${pageLink}</div>
          ${prev}
        </div>
      </article>`;
}

function rail(current) {
  const groups = library.groups.map((group, index) => {
    const items = videos.filter((v) => v.group === group.title).map((v) => `<li><a href="${v.route}" data-vl-link data-vl-slug="${v.slug}"${v === current ? ' aria-current="page"' : ""}><span class="vl-item-name">${esc(v.name)}</span><span class="vl-item-meta${v.live ? "" : " vl-item-soon"}">${v.live ? esc(v.duration) : "Soon"}</span></a></li>`).join("");
    return `<section class="vl-group" aria-labelledby="vl-group-${index}"><h2 id="vl-group-${index}">${esc(group.title)}</h2><ul>${items}</ul></section>`;
  }).join("");
  return `<aside class="vl-rail" data-vl-rail>
        <button class="vl-picker" type="button" aria-expanded="false" aria-controls="vl-nav" data-vl-picker><span><small>Pick a video</small><strong data-vl-picker-name>${esc(current.name)}</strong></span><i aria-hidden="true"></i></button>
        <nav class="vl-nav" id="vl-nav" aria-label="Videos">${groups}</nav>
      </aside>`;
}

const discoveryShell = '<noscript><div class="static-discovery-shell"><nav aria-label="Primary navigation"><a href="/">Home</a><a href="/products/">Products</a><a href="/solutions/">Solutions</a><a href="/feature-atlas/">Feature Atlas</a><a href="/videos/">Videos</a><a href="/compare/">Compare</a><a href="/pricing/">Pricing</a><a href="/about/">About</a></nav></div></noscript>';

function page(video) {
  const canonical = `${SITE}${video.route}`;
  const title = `${video.title} — The CRM Platform Video Library`;
  const description = video.live
    ? `${video.title} (${video.duration}) is ready to watch. ${video.description}`
    : `${video.title} will join The CRM Platform Video Library soon. ${video.description}`;
  // The site's social cards are 1200x630; posters are 16:9, so pages share the products card.
  const image = `${SITE}/images/social/products.jpg?v=20260726og1`;
  const alt = `Branded The CRM Platform page preview for ${title}.`;
  const crumbs = { "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "The CRM Platform", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Video Library", item: `${SITE}${BASE}` },
    ...(video.route === BASE ? [] : [{ "@type": "ListItem", position: 3, name: video.name, item: canonical }])
  ] };
  const graph = [crumbs];
  if (video.live && video.poster) {
    graph.unshift({ "@type": "VideoObject", "@id": `${canonical}#video`, name: `${video.title} - The CRM Platform`, description: video.description, thumbnailUrl: [`${SITE}${posterUrl(video)}`], ...(video.uploadDate ? { uploadDate: video.uploadDate } : {}), duration: isoDuration(video.duration), embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`, contentUrl: `https://youtu.be/${video.youtubeId}`, publisher: { "@id": `${SITE}/#organization` } });
  }
  const jsonLd = { "@context": "https://schema.org", "@graph": graph };
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
${video.live ? "" : '  <meta name="robots" content="noindex, follow">\n'}  <link rel="icon" type="image/svg+xml" href="/images/logo/mark.svg?v=20260721mark1">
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
  <link rel="stylesheet" href="/css/video-card.css?v=${ASSET_VERSION}">
  <link rel="stylesheet" href="/css/video-library.css?v=${LIBRARY_CSS_VERSION}">
  <script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll("</", "<\\/")}</script>
</head>
<body class="vl-body">
  <header id="site-header"></header>
  ${discoveryShell}
  <main id="main-content" class="vl">
    <div class="site-wrap vl-head">
      <p class="eyebrow">Video Library</p>
      <p class="vl-head-line">Watch the platform at work. <span>${liveCount} videos, around two minutes apiece.</span></p>
    </div>
    <div class="site-wrap vl-layout">
      ${rail(video)}
      ${stage(video)}
    </div>
  </main>
  <footer id="site-footer"></footer>
  <script defer src="/js/site-data.js?v=${SITE_JS_VERSION}"></script>
  <script defer src="/js/flagship.js?v=${FLAGSHIP_JS_VERSION}"></script>
  <script defer src="/js/video-library.js?v=${LIBRARY_JS_VERSION}"></script>
</body>
</html>
`;
}

// ------------------------------------------------------------------- write
const keep = new Set(videos.slice(1).map((v) => v.slug));
for (const entry of fs.readdirSync(outDir, { withFileTypes: true })) {
  if (entry.isDirectory() && !keep.has(entry.name)) fs.rmSync(path.join(outDir, entry.name), { recursive: true });
}
for (const video of videos) {
  const target = path.join(root, video.route, "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, page(video));
}
const routes = videos.filter((v) => v.live).map((v) => v.route);
fs.writeFileSync(path.join(outDir, "routes.json"), `${JSON.stringify({ note: "Generated by scripts/build-video-library.mjs. Indexable Video Library routes.", routes }, null, 2)}\n`);

if (args.has("--discovery")) execFileSync(process.execPath, [path.join(root, "scripts", "generate-discovery-files.js")], { stdio: "inherit" });

console.log(`Video Library: ${videos.length} pages, ${liveCount} published, ${videos.length - liveCount} coming soon (${videos.filter((v) => !v.live).map((v) => v.slug).join(", ") || "none"}).`);
if (warnings.length) console.log(`\n${warnings.length} warning(s):\n${warnings.map((w) => `  - ${w}`).join("\n")}`);
