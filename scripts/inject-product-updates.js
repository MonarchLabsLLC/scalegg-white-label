#!/usr/bin/env node
"use strict";

// Renders scripts/product-updates-content.js into each product page as a
// "Recently added" section. Idempotent: re-running replaces the block between
// the marker comments and never duplicates the stylesheet link.

const fs = require("node:fs");
const path = require("node:path");
const updates = require("./product-updates-content.js");

const root = path.resolve(__dirname, "..");
const cssVersion = "20260924updates1";
const cssTag = `<link rel="stylesheet" href="/css/product-updates.css?v=${cssVersion}">`;
const startMarker = "<!-- product-updates:start -->";
const endMarker = "<!-- product-updates:end -->";
// Insert before the first anchor found on the page.
const anchors = [
  '<section class="section product-direct-answers">',
  '<section class="section" id="related-workflow">',
  '<section class="cc-final">',
  '<section class="section-tight"><div class="site-wrap"><div class="scale-cta">'
];

function esc(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function render(route, { heading, intro, items }) {
  const id = `updates-${route.replaceAll("/", "")}`;
  const cards = items.map((item) => {
    const tag = "<small>New</small>";
    const link = item.link ? `<a href="${esc(item.link.href)}">${esc(item.link.label)} →</a>` : "";
    return `<article class="product-update-card reveal">${tag}<h3>${esc(item.title)}</h3><p>${esc(item.body)}</p>${link}</article>`;
  }).join("");
  return `${startMarker}
    <section class="product-updates" aria-labelledby="${id}"><div class="site-wrap"><div class="product-updates-head reveal"><div><span class="eyebrow">Recently added</span><h2 id="${id}">${esc(heading)}</h2></div><p>${esc(intro)}</p></div><div class="product-updates-grid">${cards}</div></div></section>
    ${endMarker}`;
}

let changed = 0;
for (const [route, content] of Object.entries(updates)) {
  const file = path.join(root, route.replace(/^\//, ""), "index.html");
  let html = fs.readFileSync(file, "utf8");
  const block = render(route, content);
  const existing = html.indexOf(startMarker);
  if (existing >= 0) {
    const end = html.indexOf(endMarker, existing) + endMarker.length;
    html = html.slice(0, existing) + block + html.slice(end);
  } else {
    const anchor = anchors.find((candidate) => html.includes(candidate));
    if (!anchor) throw new Error(`${route}: no insertion anchor found`);
    html = html.replace(anchor, `${block}\n    ${anchor}`);
  }
  html = html.replace(/\s*<link rel="stylesheet" href="\/css\/product-updates\.css\?v=[^"]*">/, "");
  html = html.replace("</head>", `  ${cssTag}\n</head>`);
  fs.writeFileSync(file, html);
  changed += 1;
}
console.log(`Rendered product updates on ${changed} pages.`);
