#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const siteData = require("../js/site-data.js");
const productAnswerContent = require("./product-answer-content.js");

const root = path.resolve(__dirname, "..");
const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
const publicRoutes = [...sitemap.matchAll(/<loc>https:\/\/example\.com([^<]*)<\/loc>/g)].map((match) => match[1] || "/");
const requestedRoutes = new Set(process.argv.slice(2));
const routesToOptimize = requestedRoutes.size
  ? publicRoutes.filter((route) => requestedRoutes.has(route))
  : publicRoutes;
for (const route of requestedRoutes) {
  if (!publicRoutes.includes(route)) throw new Error(`Cannot optimize unknown public route: ${route}`);
}
const productPages = new Map();
const factsDate = siteData.catalogFacts.lastVerified;
const factsDateLabel = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC"
}).format(new Date(`${factsDate}T00:00:00Z`));

for (const product of siteData.products) {
  if (!product.route) continue;
  const route = product.route.split("#")[0];
  if (!productPages.has(route)) productPages.set(route, { ...product, name: route === "/sales-suite/" ? "Sales Suite" : product.name });
}

const staticDiscovery = `<noscript><div class="static-discovery-shell"><nav aria-label="Primary navigation"><a href="/">Home</a><a href="/products/">Products</a><a href="/solutions/">Solutions</a><a href="/feature-atlas/">Feature Atlas</a><a href="/compare/">Compare</a><a href="/pricing/">Pricing</a><a href="/about/">About</a></nav><nav aria-label="Company and legal"><a href="#">Support</a><a href="/articles/">Articles</a><a href="/brand-kit/">Brand kit</a><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Affiliate agreement</a></nav></div></noscript>`;
const showcaseStaticDiscovery = `<noscript><div class="static-discovery-shell"><nav aria-label="Primary navigation"><a href="/">Home</a><a href="/showcase/">Explore the Apps</a><a href="/products/">Products</a><a href="/solutions/">Solutions</a><a href="/feature-atlas/">Feature Atlas</a><a href="/compare/">Compare</a><a href="/pricing/">Pricing</a><a href="/about/">About</a></nav><nav aria-label="Company and legal"><a href="#">Support</a><a href="/articles/">Articles</a><a href="/brand-kit/">Brand kit</a><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Affiliate agreement</a></nav></div></noscript>`;
const auditVersion = "20260723search2";
const shellVersion = "20261127wlpop1";
const navigationScriptVersion = "20261119oa1";
const flagshipScriptVersion = "20261127wlpop1";
const siteDataVersion = "20261123pay1";
const socialVersion = "20260726og1";
const shellVersionedAssets = new Map([
  ["/css/flagship.css", shellVersion],
  ["/js/flagship.js", flagshipScriptVersion],
  ["/js/explore-switcher.js", navigationScriptVersion],
  ["/js/working.js", navigationScriptVersion],
  ["/js/site-data.js", siteDataVersion]
]);
const routeAssetVersionOverrides = new Map([
  ["/", new Map([["/css/platform-home.css", "20260916askai2"]])],
  ["/pricing/", new Map([
    ["/css/flagship.css", shellVersion],
    ["/js/flagship.js", flagshipScriptVersion]
  ])]
]);
const auditVersionedAssets = [
  "/css/flagship.css",
  "/css/app-detail.css",
  "/css/solution-pages.css",
  "/css/platform-home.css",
  "/css/platform-pages.css",
  "/css/style.css",
  "/css/articles.css",
  "/css/brandbaser.css",
  "/css/courses.css",
  "/css/creatorstudio.css",
  "/css/imager.css",
  "/css/pagebuilder.css",
  "/css/clickcampaigns.css",
  "/css/app-stories.css",
  "/css/operations-products.css",
  "/css/company-editorial.css",
  "/js/flagship.js",
  "/js/explore-switcher.js",
  "/js/working.js",
  "/js/site-data.js"
];

function routeToFile(route) {
  if (route === "/") return path.join(root, "index.html");
  return path.join(root, route.replace(/^\//, ""), "index.html");
}

function attribute(tag, name) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = tag.match(new RegExp(`(?:^|\\s)${escapedName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>\u0060]+))`, "i"));
  return match?.[1] ?? match?.[2] ?? match?.[3] ?? "";
}

function metaTag(html, identityName, identityValue) {
  return [...html.matchAll(/<meta\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)]
    .map((match) => match[0])
    .find((tag) => attribute(tag, identityName).toLowerCase() === identityValue.toLowerCase()) || "";
}

function metaContent(html, identityName, identityValue) {
  return attribute(metaTag(html, identityName, identityValue), "content");
}

function escapeAttributeValue(value) {
  return value.replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function replaceMetaContent(html, identityName, identityValue, value) {
  const tag = metaTag(html, identityName, identityValue);
  if (!tag) return html;
  const escapedValue = escapeAttributeValue(value);
  const contentPattern = /(\scontent\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s"'=<>\u0060]+)/i;
  const replacement = contentPattern.test(tag)
    ? tag.replace(contentPattern, (_match, prefix) => `${prefix}"${escapedValue}"`)
    : tag.replace(/\s*\/>$|>$/, (end) => ` content="${escapedValue}"${end}`);
  return html.replace(tag, replacement);
}

function needsDescriptionRepair(description, socialDescription) {
  if (!socialDescription || socialDescription.trim().length < 32) return true;
  if (socialDescription.length >= description.length) return false;
  const nextCharacter = description.slice(socialDescription.length, socialDescription.length + 1);
  return description.startsWith(socialDescription) && /['’]/.test(nextCharacter);
}

function addSocialMetadata(html) {
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1] || "";
  const description = metaContent(html, "name", "description");
  const currentImage = metaContent(html, "property", "og:image") || "https://example.com/images/social/home.webp";
  const image = /\/images\/social\/home\.webp(?:\?|$)/i.test(currentImage)
    ? `https://example.com/images/social/home-og-20260726.jpg?v=${socialVersion}`
    : currentImage
      .replace(/\.webp(?=\?|$)/i, ".jpg")
      .replace(/([?&])v=[^&]+/i, `$1v=${socialVersion}`);
  const socialTitle = (metaContent(html, "property", "og:title") || title).replace(/[.!?]+$/, "");
  const imageAlt = /\/home-og-20260726\.jpg(?:\?|$)/i.test(image)
    ? "Pastel connected-workspace illustration beside The CRM Platform logo and the words ‘Your whole marketing stack, powered by AI.’"
    : `Branded The CRM Platform page preview for ${socialTitle}.`;
  const additions = [];

  const ogDescription = metaContent(html, "property", "og:description");
  const twitterDescription = metaContent(html, "name", "twitter:description");

  if (ogDescription && needsDescriptionRepair(description, ogDescription)) {
    html = replaceMetaContent(html, "property", "og:description", description);
  }
  if (twitterDescription && needsDescriptionRepair(description, twitterDescription)) {
    html = replaceMetaContent(html, "name", "twitter:description", description);
  }

  if (!metaTag(html, "property", "og:description")) additions.push(`  <meta property="og:description" content="${escapeAttributeValue(description)}">`);
  if (!/name=["']twitter:card["']/i.test(html)) additions.push('  <meta name="twitter:card" content="summary_large_image">');
  if (!/name=["']twitter:title["']/i.test(html)) additions.push(`  <meta name="twitter:title" content="${escapeAttributeValue(title)}">`);
  if (!metaTag(html, "name", "twitter:description")) additions.push(`  <meta name="twitter:description" content="${escapeAttributeValue(description)}">`);
  if (!/name=["']twitter:image["']/i.test(html)) additions.push(`  <meta name="twitter:image" content="${escapeAttributeValue(image)}">`);

  if (additions.length) html = html.replace("</head>", `${additions.join("\n")}\n</head>`);

  html = replaceMetaContent(html, "property", "og:image", image);
  html = replaceMetaContent(html, "name", "twitter:image", image);

  if (metaTag(html, "property", "og:site_name")) {
    html = replaceMetaContent(html, "property", "og:site_name", "The CRM Platform");
  } else {
    html = html.replace(metaTag(html, "property", "og:type"), `${metaTag(html, "property", "og:type")}\n  <meta property="og:site_name" content="The CRM Platform">`);
  }

  if (metaTag(html, "property", "og:locale")) {
    html = replaceMetaContent(html, "property", "og:locale", "en_US");
  } else {
    html = html.replace(metaTag(html, "property", "og:site_name"), `${metaTag(html, "property", "og:site_name")}\n  <meta property="og:locale" content="en_US">`);
  }

  html = html.replace(/\s*<meta\b[^>]*property=["']og:image:(?:secure_url|type|width|height|alt)["'][^>]*>/gi, "");
  const imageTag = metaTag(html, "property", "og:image");
  const imageMetadata = [
    `  <meta property="og:image:secure_url" content="${escapeAttributeValue(image)}">`,
    '  <meta property="og:image:type" content="image/jpeg">',
    '  <meta property="og:image:width" content="1200">',
    '  <meta property="og:image:height" content="630">',
    `  <meta property="og:image:alt" content="${escapeAttributeValue(imageAlt)}">`
  ].join("\n");
  html = html.replace(imageTag, `${imageTag}\n${imageMetadata}`);

  html = html.replace(/\s*<meta\b[^>]*name=["']twitter:image:alt["'][^>]*>/gi, "");
  const twitterImageTag = metaTag(html, "name", "twitter:image");
  html = html.replace(twitterImageTag, `${twitterImageTag}\n  <meta name="twitter:image:alt" content="${escapeAttributeValue(imageAlt)}">`);

  return html;
}

function visibleText(fragment) {
  return fragment
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim();
}

function addProductDirectAnswers(html, route) {
  const answers = productAnswerContent.get(route);
  if (!answers || /product-direct-answers/.test(html)) return html;
  const product = productPages.get(route);
  const name = product?.name || "this product";
  const details = answers.map(([question, answer]) => `<details><summary>${escapeAttributeValue(question)}</summary><p>${escapeAttributeValue(answer)}</p></details>`).join("");
  const section = `    <section class="section product-direct-answers"><div class="site-wrap"><span class="eyebrow">Straight answers</span><h2 class="section-title">What to know before you open ${escapeAttributeValue(name)}.</h2><div class="faq-list">${details}</div></div></section>\n`;
  return html.replace("</main>", `${section}</main>`);
}

function addVisibleFaqSchema(html) {
  const faqBlocks = [
    ...html.matchAll(/<div\b[^>]*class=["'][^"']*\bfaq-list\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/gi)
  ].map((match) => match[1]);
  const detailPairs = faqBlocks.flatMap((block) => [
    ...block.matchAll(/<details\b[^>]*>\s*<summary\b[^>]*>((?:(?!<\/summary>)[\s\S])*?)<\/summary>\s*<p\b[^>]*>((?:(?!<\/p>)[\s\S])*?)<\/p>\s*<\/details>/gi)
  ]);
  const pairs = [
    ...detailPairs,
    ...html.matchAll(/<section\b[^>]*class=["'][^"']*\bfaq-item\b[^"']*["'][^>]*>\s*<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p\b[^>]*>([\s\S]*?)<\/p>\s*<\/section>/gi)
  ];
  const entries = pairs
    .map((match) => ({
      "@type": "Question",
      name: visibleText(match[1]),
      acceptedAnswer: { "@type": "Answer", text: visibleText(match[2]) }
    }))
    .filter((entry) => entry.name && entry.acceptedAnswer.text);
  if (!entries.length) return html;
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: entries };
  const generatedScript = `<script type="application/ld+json" data-generated="visible-faq">${JSON.stringify(schema)}</script>`;
  const scriptPattern = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(scriptPattern)) {
    try {
      const parsed = JSON.parse(match[1].trim());
      if (parsed?.["@type"] === "FAQPage") return html.replace(match[0], generatedScript);
    } catch { /* Invalid JSON-LD is reported by qa-site.js. */ }
  }
  if (/"@type":"FAQPage"/.test(html)) return html;
  return html.replace("</head>", `  ${generatedScript}\n</head>`);
}

function synchronizeFactsDate(html, route) {
  return html;
  html = html.replace(/"dateModified":"\d{4}-\d{2}-\d{2}"/, `"dateModified":"${factsDate}"`);
  html = html.replace(/Official facts · Last verified(?:\s*<time[^>]*>)?\s*[A-Z][a-z]+ \d{1,2}, \d{4}(?:<\/time>)?/, `Official facts · Last verified <time datetime="${factsDate}">${factsDateLabel}</time>`);
  return html;
}

function enhanceArticleProvenance(html, route) {
  if (!route.startsWith("/articles/") || route === "/articles/") return html;
  const modified = html.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})"/)?.[1];
  if (!modified) return html;
  const modifiedLabel = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${modified}T00:00:00Z`));

  html = html.replace(
    /"author"\s*:\s*\{"@type"\s*:\s*"Organization",\s*"name"\s*:\s*"The CRM Platform Editorial Team",\s*"url"\s*:\s*"https:\/\/example\.com\/articles\/"\}/,
    `"author":{"@type":"Organization","@id":"https://example.com/#organization","name":"The CRM Platform","url":"https://example.com/about/"}`
  );
  html = html.replace(
    /<div class="article-byline"><span>By The CRM Platform Editorial Team<\/span><time datetime="([^"]+)">([^<]+)<\/time><span>([^<]+)<\/span><\/div>/,
    `<div class="article-byline"><span>By <a href="/about/">The CRM Platform Editorial Team</a></span><time datetime="$1">Published $2</time><time datetime="${modified}">Updated ${modifiedLabel}</time><span>$3</span></div>`
  );
  return html;
}

function enrichProductSchema(html, route, name) {
  const canonical = `https://example.com${route}`;
  const scripts = [...html.matchAll(/<script\b([^>]*)type=["']application\/ld\+json["']([^>]*)>([\s\S]*?)<\/script>/gi)];
  let enriched = false;

  for (const match of scripts) {
    let data;
    try { data = JSON.parse(match[3].trim()); } catch { continue; }
    const nodes = data["@graph"] || [data];
    for (const node of nodes) {
      const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
      if (!types.includes("SoftwareApplication")) continue;
      node["@id"] ||= `${canonical}#software`;
      node.publisher ||= { "@id": "https://example.com/#organization" };
      node.isPartOf ||= { "@id": "https://example.com/#platform" };
      enriched = true;
    }
    if (enriched) {
      html = html.replace(match[0], `<script${match[1]}type="application/ld+json"${match[2]}>${JSON.stringify(data)}</script>`);
      break;
    }
  }

  if (!/"@type":"BreadcrumbList"/.test(html)) {
    const breadcrumbs = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://example.com/" },
        { "@type": "ListItem", position: 2, name: "Products", item: "https://example.com/products/" },
        { "@type": "ListItem", position: 3, name, item: canonical }
      ]
    };
    html = html.replace("</head>", `  <script type="application/ld+json">${JSON.stringify(breadcrumbs)}</script>\n</head>`);
  }

  return html;
}

function addProductFacts(html, product) {
  if (/class="product-facts"/.test(html)) return html;
  const availability = "Available now";
  const plan = product.tier ? `${product.tier[0].toUpperCase()}${product.tier.slice(1)} plan` : "Plan not assigned";
  const start = product.workflow?.[0] || "Bring the approved business context for the job";
  const review = product.workflow?.[1] || "Review the work before it moves forward";
  const output = product.workflow?.[2] || "Carry the approved result into the next step";
  const facts = `<section class="product-facts" aria-labelledby="product-facts-title"><div class="site-wrap"><div class="product-facts-heading"><span class="eyebrow">Product facts</span><h2 id="product-facts-title">What to know before you begin.</h2></div><dl><div><dt>Status</dt><dd>${availability}</dd></div><div><dt>Membership</dt><dd>${plan}</dd></div><div><dt>Start with</dt><dd>${start}</dd></div><div><dt>Review</dt><dd>${review}</dd></div><div><dt>What moves forward</dt><dd>${output}</dd></div></dl><p>Availability, exports, publishing destinations, and configured connections vary by workflow. This page names verified capabilities; it does not promise automatic integration with every platform.</p></div></section>`;
  return html.replace(/<\/section>/, `</section>\n    ${facts}`);
}

function repairProductHeadingOrder(html, productName) {
  const h1End = html.indexOf("</h1>");
  if (h1End < 0) return html;
  const nextH2 = html.indexOf("<h2", h1End);
  const nextH3 = html.indexOf("<h3", h1End);
  if (nextH3 < 0 || (nextH2 >= 0 && nextH2 < nextH3)) return html;
  return html.replace("</h1>", `</h1><h2 class="sr-only">${productName} interface preview</h2>`);
}

function addResponsiveProductImages(html) {
  html = html.replace(/<img\s+src="(\/images\/products\/(?:imager|creatorstudio)\/([^"?]+)\.webp)(\?[^"\s]+)?"(?![^>]*\bsrcset=)([^>]*)>/g, (tag, source, filename, version = "", attributes) => {
    const small = source.replace(/\.webp$/, "-400.webp");
    if (!fs.existsSync(path.join(root, small.replace(/^\//, "")))) return tag;
    return `<img src="${source}${version}" srcset="${small}${version} 400w, ${source}${version} 720w" sizes="(max-width: 620px) calc(100vw - 28px), 50vw"${attributes}>`;
  });

  html = html.replace(/<img\s+src="(\/images\/products\/brandbaser\/brand-wizard\.webp)(\?[^"\s]+)?"(?![^>]*\bsrcset=)([^>]*)>/g, (tag, source, version = "", attributes) => {
    return `<img src="${source}${version}" srcset="/images/products/brandbaser/brand-wizard-480.webp${version} 480w, /images/products/brandbaser/brand-wizard-900.webp${version} 900w, ${source}${version} 1410w" sizes="(max-width: 820px) calc(100vw - 28px), 70vw"${attributes}>`;
  });

  return html;
}

function versionAuditedAssets(html, version = auditVersion, overrides = new Map()) {
  for (const asset of auditVersionedAssets) {
    const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const assetVersion = overrides.get(asset) || shellVersionedAssets.get(asset) || version;
    html = html.replace(new RegExp(`${escaped}(?:\\?[^\"']*)?`, "g"), `${asset}?v=${assetVersion}`);
  }
  return html;
}

function standardizePricingCtas(html) {
  return html;
}

function synchronizeCatalogCounts(html) {
  return html
    .replace(/\b23 available applications\b/g, "30 available applications")
    .replace(/\b23 available apps\b/g, "30 available apps")
    .replace(/\b23 available\b/g, "29 available")
    .replace(/\b23 standalone apps\b/g, "30 standalone apps")
    .replace(/\b23 apps\b/g, "30 apps")
    .replace(/<strong>23<\/strong><span>standalone apps/g, "<strong>30</strong><span>standalone apps");
}

function synchronizeShowcaseSchema(html, route) {
  if (route !== "/showcase/") return html;

  const products = siteData.products.filter((product) => product.status === "available" && product.route);
  return html.replace(/<script\b([^>]*)type=["']application\/ld\+json["']([^>]*)>([\s\S]*?)<\/script>/gi, (tag, before, after, payload) => {
    try {
      const schema = JSON.parse(payload);
      const nodes = Array.isArray(schema["@graph"]) ? schema["@graph"] : [schema];
      const collection = nodes.find((node) => node?.["@type"] === "CollectionPage");
      const itemList = collection?.mainEntity;
      if (itemList?.["@type"] !== "ItemList") return tag;

      itemList.name = `${products.length} available The CRM Platform apps`;
      itemList.numberOfItems = products.length;
      itemList.itemListElement = products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: new URL(product.route.split("#")[0], "https://example.com").href,
        name: product.name
      }));
      return `<script${before}type="application/ld+json"${after}>${JSON.stringify(schema)}</script>`;
    } catch {
      return tag;
    }
  });
}

// Guard against the social-description regression that originally truncated
// double-quoted values at an apostrophe in copy such as "The CRM Platform's".
assert.equal(
  metaContent('<meta name="description" content="The CRM Platform\'s public brand system.">', "name", "description"),
  "The CRM Platform's public brand system."
);
assert.equal(
  metaContent("<meta content='The CRM Platform &amp; partner assets' name='description'>", "name", "description"),
  "The CRM Platform &amp; partner assets"
);

for (const route of routesToOptimize) {
  const file = routeToFile(route);
  let html = fs.readFileSync(file, "utf8");
  const routeStaticDiscovery = route === "/showcase/" ? showcaseStaticDiscovery : staticDiscovery;

  html = synchronizeCatalogCounts(html);
  html = synchronizeShowcaseSchema(html, route);

  html = html.replace(/<script(?![^>]*\bdefer\b)(\s+src=["']\/js\/[^"']+["'][^>]*)><\/script>/gi, "<script defer$1></script>");

  if (/static-discovery-shell/.test(html)) {
    html = html.replace(/<noscript><div class="static-discovery-shell">[\s\S]*?<\/div><\/noscript>/, routeStaticDiscovery);
  } else if (/<noscript\b[^>]*>\s*<nav aria-label="Primary navigation">[\s\S]*?<\/nav>\s*<\/noscript>/.test(html)) {
    html = html.replace(/<noscript\b[^>]*>\s*<nav aria-label="Primary navigation">[\s\S]*?<\/nav>\s*<\/noscript>/, routeStaticDiscovery);
  } else {
    html = html.replace(/(<header\b[^>]*id="site-header"[^>]*><\/header>)/, `$1\n  ${routeStaticDiscovery}`);
  }

  html = addSocialMetadata(html);
  html = synchronizeFactsDate(html, route);
  html = enhanceArticleProvenance(html, route);
  html = addProductDirectAnswers(html, route);
  html = addVisibleFaqSchema(html);
  html = addResponsiveProductImages(html);
  html = standardizePricingCtas(html);
  html = versionAuditedAssets(html, auditVersion, routeAssetVersionOverrides.get(route));
  if (productPages.has(route)) {
    const product = productPages.get(route);
    html = enrichProductSchema(html, route, product.name);
    html = repairProductHeadingOrder(html, product.name);
    html = addProductFacts(html, product);
  }

  fs.writeFileSync(file, html);
}

console.log(`Optimized ${routesToOptimize.length} static public pages for crawl links, social metadata, ordered scripts, and product schema.`);
