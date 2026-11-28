#!/usr/bin/env node
// Builds the competitor comparison pages from scripts/compare-data.js:
//   /compare/<competitor>/index.html          one page per competitor
//   /compare/all/index.html                   every competitor side by side
//   /compare/build-it-yourself/index.html     a separate tool for every app, summed
//   /compare/index.html                       rewrites only the block between the
//                                             compare-to:start / compare-to:end markers
//   /index.html                               rewrites only the block between the
//                                             home-compare:start / home-compare:end markers
// Usage: node scripts/build-compare-pages.js
"use strict";

const fs = require("fs");
const path = require("path");
const data = require("./compare-data.js");

const root = path.resolve(__dirname, "..");
const V = {
  flagshipCss: "20261127wlpop1",
  // Never reuse a ?v= value: Cloudflare caches each one for a year.
  compareCss: "20261107tabs1",
  siteJs: "20261123pay1",
  flagshipJs: "20261127wlpop1",
  compareJs: "20261107close1",
  chat: "20260928sync1",
  homeCompareCss: "20261107hc2"
};

const { scale, capabilities, groups, solutions, solutionGroups, competitors, checkedLabel, diy } = data;
const capById = Object.fromEntries(capabilities.map((cap) => [cap.id, cap]));
const TOTAL = capabilities.length;
const DIY_ROUTE = "/compare/build-it-yourself/";

const esc = (value) => String(value ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");
const money = (value) => "$" + Math.round(Math.abs(value)).toLocaleString("en-US");
const listText = (items) => items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
const jsonLd = (value) => JSON.stringify(value).replace(/</g, "\\u003c");
// Copy in compare-data.js may link The CRM Platform app as [App](/route/). Only
// site-relative routes become links; competitor sites are never linked.
const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
const rich = (text) => esc(text).replace(LINK, '<a href="$2">$1</a>');
const plain = (text) => String(text).replace(LINK, "$1");

const ICONS = {
  yes: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8.4 6.4 11.4 12.8 4.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  partial: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 2.8a5.2 5.2 0 0 1 0 10.4Z" fill="currentColor"/></svg>',
  addon: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.4v9.2M3.4 8h9.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  preview: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 5.2V8l2 1.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  no: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
};
ICONS.unknown = ICONS.no;

const LABELS = { yes: "Included", partial: "Partly", addon: "Paid add-on", preview: "In preview", no: "Not included", unknown: "Not listed" };
const icon = (status) => `<span class="cmp-icon is-${status}">${ICONS[status] || ICONS.no}</span>`;

const PROPER = new Set(["Facebook", "Zapier", "Claude", "WordPress"]);
const lc = (label) => {
  const first = label.split(" ")[0];
  return /^[A-Z][a-z-]+$/.test(first) && !PROPER.has(first) ? first.toLowerCase() + label.slice(first.length) : label;
};
const scaleStatus = (cap) => cap.status || "yes";
function compStatus(comp, capId) {
  const entry = comp.caps[capId];
  if (!entry) return { status: "unknown", note: "" };
  return { status: entry[0], note: entry[1] || "" };
}
function counts(comp) {
  const result = { yes: 0, partial: 0, addon: 0, no: 0 };
  for (const cap of capabilities) {
    const { status } = compStatus(comp, cap.id);
    result[status === "unknown" ? "no" : status] += 1;
  }
  return result;
}
const missingCaps = (comp) => capabilities.filter((cap) => ["no", "unknown"].includes(compStatus(comp, cap.id).status));
const planOf = (comp, id) => comp.plans.find((plan) => plan.id === (id || comp.defaultPlan)) || comp.plans[0];
const scaleCaveat = () => {
  const sc = scaleCounts();
  const parts = [];
  if (sc.addon) parts.push(`${sc.addon === 1 ? "one is" : `${sc.addon} are`} a paid add-on`);
  if (sc.preview) parts.push(`${sc.preview === 1 ? "one is" : `${sc.preview} are`} in preview`);
  return parts.length ? ` (${parts.join(" and ")})` : "";
};
const scaleCounts = () => capabilities.reduce((acc, cap) => { acc[scaleStatus(cap)] = (acc[scaleStatus(cap)] || 0) + 1; return acc; }, {});
const fullCaps = (comp) => capabilities.filter((cap) => compStatus(comp, cap.id).status === "yes");
const appsFor = (cap) => [{ app: cap.app, route: cap.route }, ...(cap.more || [])];
// Plain-language caveat for The CRM Platform rows that are not simply included.
function scaleCaveatFor(caps) {
  const notes = [];
  if (caps.some((cap) => scaleStatus(cap) === "addon")) notes.push("Agency client sub-accounts are a paid add-on.");
  if (caps.some((cap) => scaleStatus(cap) === "preview")) notes.push("The Plugin Store is in preview.");
  return notes.length ? ` ${notes.join(" ")}` : "";
}
// The order The CRM Platform apps are named in when answering "does The CRM Platform do what they do?"
const PARITY = ["checkout", "courses", "affiliate-program", "affiliate-marketplace", "video-hosting", "email", "automations", "crm", "pages", "funnel-mapper", "ab-testing", "helpdesk", "community", "webinars", "scheduling", "invoicing", "esign", "projects", "store", "quizzes", "forms", "integrations"];

// ---------- Build it yourself totals ----------
// Each row names The CRM Platform apps behind its capabilities (primary app only,
// so the checkout row stays Pay) and takes its table group from the first.
const diyRows = diy.rows.map((row) => {
  const caps = row.caps.map((id) => capById[id]);
  const apps = caps.map((cap) => ({ app: cap.app, route: cap.route })).filter((item, index, list) => list.findIndex((other) => other.app === item.app) === index);
  return { ...row, group: caps[0] && caps[0].group, apps };
});
const diyTotal = Math.round(diyRows.reduce((sum, row) => sum + row.annual, 0));
const diyToolNames = [...new Set(diyRows.filter((row) => row.annual > 0).map((row) => row.tool))];
const diyTools = diyToolNames.length;
const diyKeep = diyTotal - scale.annual;
const byCost = [...diyRows].filter((row) => row.annual > 0).sort((a, b) => b.annual - a.annual);

// What a competitor's customer still buys on top: the priced build-it-yourself
// tools whose every job that competitor leaves out entirely. Partial and add-on
// jobs are not counted, so this is a low estimate.
function gapTools(comp) {
  const rows = diyRows.filter((row) => row.annual > 0 && row.caps.every((id) => ["no", "unknown"].includes(compStatus(comp, id).status)));
  return { count: rows.length, annual: Math.round(rows.reduce((sum, row) => sum + row.annual, 0)) };
}

// ---------- Shared chrome ----------
function head({ title, description, canonical, ogTitle, ogDescription, image, imageAlt, schema }) {
  const url = `https://example.com${canonical}`;
  const img = `https://example.com${image}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}"><link rel="icon" type="image/svg+xml" href="/images/logo/mark.svg?v=20260721mark1">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="The CRM Platform">
  <meta property="og:locale" content="en_US"><meta property="og:title" content="${esc(ogTitle)}"><meta property="og:description" content="${esc(ogDescription)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${img}">
  <meta property="og:image:secure_url" content="${img}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(ogTitle)}"><meta name="twitter:description" content="${esc(ogDescription)}"><meta name="twitter:image" content="${img}">
  <meta name="twitter:image:alt" content="${esc(imageAlt)}">
  <link rel="preload" href="/fonts/geist-sans-variable.woff2?v=20260721h" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/css/flagship.css?v=${V.flagshipCss}"><link rel="stylesheet" href="/css/compare-vs.css?v=${V.compareCss}">
  <script type="application/ld+json">${jsonLd(schema)}</script>
</head>
<body>
  <header id="site-header"></header>
  <noscript><div class="static-discovery-shell"><nav aria-label="Primary navigation"><a href="/">Home</a><a href="/products/">Products</a><a href="/solutions/">Solutions</a><a href="/feature-atlas/">Feature Atlas</a><a href="/compare/">Compare</a><a href="/pricing/">Pricing</a><a href="/about/">About</a></nav><nav aria-label="Compare The CRM Platform"><a href="/compare/all/">Compare all</a><a href="${DIY_ROUTE}">Build it yourself</a>${competitors.map((comp) => `<a href="/compare/${comp.slug}/">The CRM Platform vs ${esc(comp.name)}</a>`).join("")}</nav><nav aria-label="Company and legal"><a href="#">Support</a><a href="/articles/">Articles</a><a href="#">Terms</a><a href="#">Privacy</a></nav></div></noscript>
`;
}

function foot() {
  return `  <footer id="site-footer"></footer><script defer src="/js/site-data.js?v=${V.siteJs}"></script><script defer src="/js/flagship.js?v=${V.flagshipJs}"></script><script defer src="/js/compare-vs.js?v=${V.compareJs}"></script>
</body></html>
`;
}

const scaleLogo = (size) => `<span class="cmp-logo cmp-logo-scale"${size ? ` style="--cmp-logo:${size}px"` : ""}><img src="/images/logo/mark.svg?v=20260721mark1" alt="" width="64" height="64"></span>`;
const compLogo = (comp, size, alt = "") => `<span class="cmp-logo"${size ? ` style="--cmp-logo:${size}px"` : ""}><img src="${comp.logo}" alt="${esc(alt)}" width="256" height="256" loading="lazy" decoding="async"></span>`;

const RECEIPT_GLYPH = '<span class="cmp-tab-glyph" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 1.5h10v13l-1.7-1.1-1.6 1.1-1.7-1.1-1.6 1.1-1.7-1.1L3 14.5Z" fill="currentColor"/><path d="M5.5 5h5M5.5 7.8h5M5.5 10.6h3" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></svg></span>';
const GRID_GLYPH = '<span class="cmp-tab-glyph" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.4" fill="currentColor"/><rect x="9" y="1.5" width="5.5" height="5.5" rx="1.4" fill="currentColor"/><rect x="1.5" y="9" width="5.5" height="5.5" rx="1.4" fill="currentColor"/><rect x="9" y="9" width="5.5" height="5.5" rx="1.4" fill="currentColor"/></svg></span>';

function tabs(current) {
  const tab = (href, label, media) => `<a class="cmp-tab" href="${href}"${href === current ? ' aria-current="page"' : ""}>${media}<span>${esc(label)}</span></a>`;
  return `<nav class="cmp-tabs-wrap" aria-label="Compare The CRM Platform"><div class="cmp-tabs"><span class="cmp-tabs-label">Compare to</span>${[
    tab("/compare/", "Your stack", '<img src="/images/logo/mark.svg?v=20260721mark1" alt="" width="26" height="26">'),
    ...competitors.map((comp) => tab(`/compare/${comp.slug}/`, comp.name, `<img src="${comp.logo}" alt="" width="26" height="26">`)),
    tab("/compare/all/", "Compare all", GRID_GLYPH),
    tab(DIY_ROUTE, "Build it yourself", RECEIPT_GLYPH)
  ].join("")}</div></nav>`;
}

function footnotes(list) {
  const owners = `${listText(list.map((comp) => comp.name))} and ${list.length > 1 ? "their logos are trademarks" : "its logo are trademarks"} of their respective owners`;
  // comp.sources stay in compare-data.js as our research record; they are never rendered as links.
  return `<div class="cmp-notes">
      <p>*The CRM Platform is one plan at $99 a month with every app included. Where a yearly comparison is shown, it is twelve months at $99.</p>
      <p>Competitor prices were checked ${esc(checkedLabel)}, from each company’s public pricing page. A yearly figure uses the published annual price where there is one, otherwise twelve monthly payments. Feature notes describe the plan shown on each page.</p>
      <p>All product names, logos, and brands are property of their respective owners and are used here only to identify the products being compared. ${esc(owners)}. The CRM Platform is not affiliated with, sponsored by, or endorsed by any of them.</p>
    </div>`;
}

// ---------- One competitor ----------
function capTable(comp, view) {
  const rowsFor = view === "app"
    ? groups.map((group) => ({ group, rows: capabilities.filter((cap) => cap.group === group.id).map((cap) => ({ label: cap.label, cap })) }))
    : solutionGroups.map((group) => ({ group, rows: solutions.filter((item) => item.group === group.id).map((item) => ({ label: item.label, cap: capById[item.cap] })) }));
  const bodies = rowsFor.filter((entry) => entry.rows.length).map(({ group, rows }) => {
    const allYes = rows.every((row) => compStatus(comp, row.cap.id).status === "yes");
    const body = rows.map(({ label, cap }) => {
      const mine = scaleStatus(cap);
      const theirs = compStatus(comp, cap.id);
      const links = appsFor(cap).map((item) => `<a class="cmp-app-link" href="${item.route}">${esc(item.app)}</a>`).join('<span class="cmp-app-sep">·</span>');
      return `<tr data-has="${theirs.status}"><th scope="row">${esc(label)}</th><td data-label="The CRM Platform"><span class="cmp-status is-${mine}">${icon(mine)}${links}</span>${cap.note ? `<span class="cmp-cell-note">${esc(cap.note)}</span>` : ""}</td><td data-label="${esc(comp.name)}"><span class="cmp-status is-${theirs.status}">${icon(theirs.status)}${LABELS[theirs.status]}</span>${theirs.note ? `<span class="cmp-cell-note">${esc(theirs.note)}</span>` : ""}</td></tr>`;
    }).join("");
    return `<tbody><tr class="cmp-group-row cmp-tone-${group.tone}" data-empty="${allYes}"><th colspan="3" scope="colgroup"><span>${esc(group.title)}</span></th></tr>${body}</tbody>`;
  }).join("");
  return `<table class="cmp-table"><caption class="cmp-sr">The CRM Platform compared with ${esc(comp.name)}, ${view === "app" ? "by app" : "by solution"}</caption><colgroup><col class="cmp-col-label"><col class="cmp-col-scale"><col></colgroup><thead><tr><th scope="col">${view === "app" ? "Capability" : "What you want to do"}</th><th scope="col"><span class="cmp-th-brand">${scaleLogo(30)}The CRM Platform</span></th><th scope="col"><span class="cmp-th-brand">${compLogo(comp, 30)}${esc(comp.name)}</span></th></tr></thead>${bodies}</table>`;
}

function legend(includeScaleOnly = true) {
  const items = [["yes", "Included"], ["partial", "Partly"], ["addon", "Paid add-on"], ...(includeScaleOnly ? [["preview", "In preview"]] : []), ["no", "Not included"]];
  return `<div class="cmp-legend">${items.map(([status, label]) => `<span class="is-${status}">${icon(status)}${label}</span>`).join("")}</div>`;
}

function stack(parts) {
  return `<div class="cmp-stack" aria-hidden="true">${parts.filter(([, n]) => n > 0).map(([status, n]) => `<i class="is-${status}" style="width:${(n / TOTAL) * 100}%"></i>`).join("")}</div>`;
}

// When a plan costs less than The CRM Platform, the headline is what The CRM Platform adds, never
// the price gap. The true prices stay visible on the cards and bars beside it.
// js/compare-vs.js choose() mirrors these labels for the plan picker.
function savingsCopy(comp, plan) {
  const diff = plan.annual - scale.annual;
  return diff > 0
    ? { label: "You save every year", amount: money(diff), detail: `with The CRM Platform instead of ${comp.name} ${plan.name}`, direction: "save", diff }
    : { label: "The CRM Platform adds", amount: String(missingCaps(comp).length), detail: `capabilities ${comp.name} doesn’t include, with all ${scale.apps} apps in one plan`, direction: "more", diff };
}

function faqItems(comp) {
  const plan = planOf(comp);
  const diff = plan.annual - scale.annual;
  const missingList = missingCaps(comp);
  const missing = missingList.map((cap) => lc(cap.label));
  const price = `The CRM Platform is $99 a month, $99 a month`;
  const parity = PARITY.map((id) => capById[id]).filter((cap) => fullCaps(comp).includes(cap)).slice(0, 5);
  return [
    diff > 0
      ? {
        q: `Is The CRM Platform cheaper than ${comp.name}?`,
        a: `Yes. ${price}. ${comp.name} ${plan.name} is ${money(plan.annual)} a year at its published price, so The CRM Platform saves you ${money(diff)} a year and adds ${missingList.length} capabilities ${comp.name} doesn’t include.`
      }
      : {
        q: `Why choose The CRM Platform over ${comp.name}?`,
        a: `Because ${comp.name} leaves out ${missingList.length} of the ${TOTAL} capabilities on this page, including ${listText(missing.slice(0, 4))}, so you end up buying them somewhere else. ${price}, with all ${scale.apps} apps and AI usage included. ${comp.name} ${plan.name} is ${money(plan.annual)} a year at its published price, before those extra tools.`
      },
    {
      q: `What does The CRM Platform have that ${comp.name} doesn’t?`,
      a: `${missingList.length} of the ${TOTAL} capabilities on this page aren’t part of ${comp.name} ${plan.name}, including ${listText(missing.slice(0, 6))}. The CRM Platform covers every one, and the grid links each to the app that does it.${scaleCaveatFor(missingList)}`
    },
    {
      q: `Does The CRM Platform do what ${comp.name} does?`,
      a: `Yes. Everything ${comp.name} ${plan.name} includes in full has The CRM Platform app behind it, including ${listText(parity.map((cap) => `${lc(cap.label)} in ${listText(appsFor(cap).map((item) => item.app))}`))}.${scaleCaveatFor(fullCaps(comp))}`
    },
    {
      q: `Can I move from ${comp.name} to The CRM Platform?`,
      a: "Yes. Moving is easy. We have AI agents that help you move."
    }
  ];
}

function competitorPage(comp) {
  const plan = planOf(comp);
  const c = counts(comp);
  const missing = missingCaps(comp);
  const sc = scaleCounts();
  const save = savingsCopy(comp, plan);
  const gap = gapTools(comp);
  const max = Math.max(plan.annual, scale.annual);
  const faqs = faqItems(comp);
  const url = `/compare/${comp.slug}/`;
  const others = competitors.filter((item) => item.slug !== comp.slug);
  const stat = save.direction === "save"
    ? `<span>Save</span><strong>${money(save.diff)}</strong><span>a year · ${missing.length} more capabilities</span>`
    : `<strong>${missing.length}</strong><span>capabilities ${esc(comp.name)} doesn’t include</span>`;

  const picker = comp.plans.length > 1
    ? `<div class="cmp-plan-picker" role="group" aria-label="${esc(comp.name)} plan">${comp.plans.map((item) => `<button type="button" data-cmp-plan data-name="${esc(item.name)}" data-annual="${item.annual}" data-sub="${esc(item.sub)}" data-note="${esc(item.note || "")}" aria-pressed="${item.id === plan.id}">${esc(item.name)}</button>`).join("")}</div>`
    : "";

  const schema = [
    { "@context": "https://schema.org", "@type": "WebPage", name: `The CRM Platform vs ${comp.name}`, url: `https://example.com${url}`, description: `Price, savings, and ${TOTAL} capabilities compared between The CRM Platform and ${comp.name}.`, dateModified: data.checked, isPartOf: { "@type": "WebSite", name: "The CRM Platform", url: "https://example.com/" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Compare", item: "https://example.com/compare/" },
      { "@type": "ListItem", position: 2, name: `The CRM Platform vs ${comp.name}`, item: `https://example.com${url}` }
    ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) }
  ];

  return head({
    title: `The CRM Platform vs ${comp.name}: Price & Features Compared (2026) | The CRM Platform`,
    description: save.direction === "save"
      ? `The CRM Platform vs ${comp.name} ${plan.name}: save ${money(save.diff)} a year and get the ${missing.length} capabilities ${comp.name} doesn’t include. All ${TOTAL} side by side.`
      : `The CRM Platform vs ${comp.name} ${plan.name}: the ${missing.length} capabilities ${comp.name} doesn’t include, the yearly price, and all ${TOTAL} side by side.`,
    canonical: url,
    ogTitle: `The CRM Platform vs ${comp.name}`,
    ogDescription: save.direction === "save" ? `Save ${money(save.diff)} a year and get ${missing.length} capabilities ${comp.name} doesn’t include.` : `${missing.length} capabilities ${comp.name} doesn’t include, under one The CRM Platform login.`,
    image: `/images/social/compare-${comp.slug}.jpg?v=20261107cmp1`,
    imageAlt: `The CRM Platform vs ${comp.name} price and feature comparison.`,
    schema
  }) + `  <main id="main-content">
    <section class="page-hero cmp-hero"><div class="site-wrap">
      <div class="cmp-faceoff" aria-hidden="true">${scaleLogo()}<span class="cmp-vs">vs</span>${compLogo(comp)}</div>
      <span class="eyebrow">Compare to ${esc(comp.name)}</span>
      <h1>The CRM Platform vs ${esc(comp.name)}</h1>
      <p>${esc(comp.pitch)}</p>
      <div class="cmp-hero-stat">${stat}</div>
      <div class="button-row"><a class="button" href="${scale.checkout}">Get The CRM Platform for $99/month</a><a class="button button-secondary" href="#grid">See all ${TOTAL} side by side</a></div>
    </div></section>

    <section class="cmp-tabs-section"><div class="site-wrap">${tabs(url)}</div></section>

    <section class="section-tight" id="price"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">The price</span><h2 class="section-title">$99 a month. Every app.</h2></div><p>${comp.plans.length > 1 ? `Pick the ${esc(comp.name)} plan you pay for. The numbers update.` : `${esc(comp.name)} sells one main plan. Here is a year of it next to a year of The CRM Platform.`}</p></div>
      <div class="cmp-price" data-cmp-pricing data-scale-annual="${scale.annual}" data-competitor="${esc(comp.name)}" data-missing="${missing.length}" data-apps="${scale.apps}" data-credits="${esc(scale.credits)}">
        <article class="cmp-price-card">
          <div class="cmp-price-head">${compLogo(comp, 48, `${comp.name} logo`)}<div><strong>${esc(comp.name)}</strong><small>Plan: <span data-cmp-plan-name>${esc(plan.name)}</span></small></div></div>
          ${picker}
          <p class="cmp-price-amount"><span data-cmp-plan-annual>${money(plan.annual)}</span><small>/year</small></p>
          <p class="cmp-price-sub" data-cmp-plan-sub>${esc(plan.sub)}</p>
          <p class="cmp-price-note" data-cmp-plan-note>${esc(plan.note || "")}</p>
        </article>
        <article class="cmp-price-card cmp-price-card-scale">
          <div class="cmp-price-head">${scaleLogo(48)}<div><strong>The CRM Platform</strong><small>Plan: Everything included</small></div></div>
          <p class="cmp-price-amount">$99<small>/month</small></p>
          <p class="cmp-price-sub">$99/month, everything included</p>
          <p class="cmp-price-note">All ${scale.apps} apps and the built-in features on this page, with AI usage included.</p>
        </article>
        <div class="cmp-savings" data-cmp-savings data-direction="${save.direction}">
          <div class="cmp-savings-figure"><small data-cmp-savings-label>${esc(save.label)}</small><strong data-cmp-savings-amount>${esc(save.amount)}</strong><span data-cmp-savings-detail>${esc(save.detail)}</span></div>
          <div class="cmp-bars">
            <div class="cmp-bar-row"><span>${esc(comp.name)}</span><span class="cmp-bar-track"><span class="cmp-bar-fill" data-cmp-bar="competitor" style="--w:${Math.max(4, (plan.annual / max) * 100)}%"></span></span><span class="cmp-bar-value" data-cmp-plan-annual>${money(plan.annual)}</span></div>
            <div class="cmp-bar-row cmp-bar-row-scale"><span>The CRM Platform</span><span class="cmp-bar-track"><span class="cmp-bar-fill" data-cmp-bar="scale" style="--w:${Math.max(4, (scale.annual / max) * 100)}%"></span></span><span class="cmp-bar-value">${money(scale.annual)}</span></div>
          </div>
        </div>
      </div>
      <div class="cmp-score reveal">
        <div><h3>The CRM Platform covers all ${TOTAL}. ${esc(comp.name)} covers ${c.yes} in full.</h3><p>${missing.length} of these aren’t part of ${esc(comp.name)} ${esc(plan.name)} at all${c.partial ? `, and ${c.partial} more are only partly there` : ""}${c.addon ? `. ${c.addon === 1 ? "One more costs" : `${c.addon} more cost`} extra` : ""}. The CRM Platform covers every one${scaleCaveat()}.</p></div>
        <div class="cmp-score-bars">
          <div class="cmp-score-row"><small><span>The CRM Platform</span><span>${TOTAL}/${TOTAL}</span></small>${stack([["yes", sc.yes || 0], ["addon", sc.addon || 0], ["preview", sc.preview || 0]])}</div>
          <div class="cmp-score-row"><small><span>${esc(comp.name)} ${esc(plan.name)}</span><span>${c.yes + c.partial + c.addon}/${TOTAL}</span></small>${stack([["yes", c.yes], ["partial", c.partial], ["addon", c.addon]])}</div>
          ${legend()}
        </div>
      </div>
    </div></section>

    <section class="section" id="grid"><div class="site-wrap" data-cmp-scope>
      <div class="cmp-head"><div><span class="eyebrow">Feature by feature</span><h2 class="section-title">Everything The CRM Platform does, next to ${esc(comp.name)}.</h2></div><p>See it by app, or by the job you need done. Every The CRM Platform row links to the app that does it.</p></div>
      <div class="cmp-controls">
        <div class="cmp-switch" role="group" aria-label="Compare by"><button type="button" data-cmp-view="app" aria-pressed="true">By app</button><button type="button" data-cmp-view="solution" aria-pressed="false">By solution</button></div>
        <label class="cmp-filter"><input type="checkbox" data-cmp-missing>Only show what ${esc(comp.name)} is missing</label>
      </div>
      <div data-cmp-panel="app">${capTable(comp, "app")}</div>
      <div data-cmp-panel="solution" hidden>${capTable(comp, "solution")}</div>
    </div></section>

    <section class="section-tight" id="why-scale"><div class="site-wrap" data-cmp-close data-addon="${gap.annual}">
      <div class="cmp-head"><div><span class="eyebrow">Why switch</span><h2 class="section-title">Why The CRM Platform wins.</h2></div><p>Every gap in ${esc(comp.name)} has The CRM Platform app that fills it. Here’s what you get, and what it costs.</p></div>
      <div class="cmp-wins">
        <article class="cmp-win-card is-scale reveal"><h3>${scaleLogo(40)}<span>Where The CRM Platform wins</span></h3><ul>${comp.scaleWins.map((item) => `<li>${icon("yes")}<span>${rich(item)}</span></li>`).join("")}</ul><div class="cmp-win-foot"><span class="cmp-win-price"><b>$99</b><small>a month, everything included</small></span><span><b>All ${TOTAL}</b>capabilities on this page</span><span><b>${scale.apps}</b>apps</span><span><b>${scale.credits}</b>AI credits a month</span></div></article>
        <article class="cmp-win-card is-short reveal"><h3>${compLogo(comp, 40)}<span>Where ${esc(comp.name)} falls short</span></h3><ul>${comp.fallsShort.map((item) => `<li>${icon("no")}<span>${esc(item)}</span></li>`).join("")}</ul><div class="cmp-win-foot"><span class="cmp-win-price"><b data-cmp-plan-annual>${money(plan.annual)}</b><small>a year for <em data-cmp-plan-name>${esc(plan.name)}</em></small></span><span><b>${missing.length}</b>not included</span><span><b>${c.partial}</b>only partly there</span>${c.addon ? `<span><b>${c.addon}</b>${c.addon === 1 ? "costs" : "cost"} extra</span>` : ""}</div>${gap.count ? `<p class="cmp-win-extra">Then you buy ${gap.count} more ${gap.count === 1 ? "tool" : "tools"} to fill the gaps: at least ${money(gap.annual)} a year. <a href="${DIY_ROUTE}">See every price</a></p>` : ""}</article>
      </div>
      <div class="cmp-close reveal">
        <div class="cmp-close-copy">
          <span class="eyebrow">The bottom line</span>
          <div data-cmp-close-mode="save"${save.direction === "save" ? "" : " hidden"}><h3>Save <span data-cmp-close-amount>${money(Math.max(save.diff, 0))}</span> a year.</h3><p>Move from ${esc(comp.name)} <span data-cmp-plan-name>${esc(plan.name)}</span> to The CRM Platform. Pay less, and get the ${missing.length} capabilities it leaves out. Put the savings into ads, offers and growth.</p></div>
          <div data-cmp-close-mode="more"${save.direction === "more" ? "" : " hidden"}><h3>All of it for <span>$99</span> a month.</h3><p>${esc(comp.name)} <span data-cmp-plan-name>${esc(plan.name)}</span> is <span data-cmp-plan-annual>${money(plan.annual)}</span> a year. Add the ${gap.count} other ${gap.count === 1 ? "tool" : "tools"} you need, and the bill is at least <span data-cmp-close-total>${money(plan.annual + gap.annual)}</span> a year. The CRM Platform does all of those jobs.</p></div>
        </div>
        <div class="cmp-close-cta"><p>Check out The CRM Platform today.</p><a class="button" href="${scale.checkout}">Get The CRM Platform for $99/month</a></div>
      </div>
    </div></section>

    <section class="section-tight"><div class="site-wrap"><div class="cmp-move reveal">
      <div><span class="eyebrow">Switching from ${esc(comp.name)}?</span><h2>Moving is easy. We have AI agents that help you move.</h2><div class="button-row"><a class="button" href="${scale.checkout}">Get The CRM Platform for $99/month</a><a class="button button-secondary" href="/agent-native/">Meet the AI agents</a></div></div>
      <ol class="cmp-move-steps"><li>Start The CRM Platform</li><li>Tell the AI agents what you run on ${esc(comp.name)}</li><li>Let them help you move it over</li></ol>
    </div></div></section>

    <section class="section-tight"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">Common questions</span><h2 class="section-title">The CRM Platform vs ${esc(comp.name)}, answered.</h2></div></div>
      <div class="cmp-faq">${faqs.map((item) => `<details><summary>${esc(item.q)}</summary><p>${esc(item.a)}</p></details>`).join("")}</div>
    </div></section>

    <section class="section-tight"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">Keep comparing</span><h2 class="section-title">See how the others stack up.</h2></div></div>
      ${cards(others)}
      ${footnotes([comp])}
    </div></section>
  </main>
` + foot();
}

// ---------- Cards (hub + keep comparing) ----------
function cards(list, { withDiy = true } = {}) {
  const card = (comp) => {
    const plan = planOf(comp);
    const diff = plan.annual - scale.annual;
    const save = diff > 0 ? `<span class="cmp-card-save"><b>${money(diff)}</b>saved a year vs ${esc(plan.name)}</span>` : `<span class="cmp-card-save"><b>+${missingCaps(comp).length}</b>capabilities ${esc(comp.name)} doesn’t include</span>`;
    return `<a class="cmp-card" href="/compare/${comp.slug}/"><span class="cmp-card-top">${compLogo(comp, 44)}<span><strong>${esc(comp.name)}</strong><small>${esc(comp.kind)}</small></span></span>${save}<span class="cmp-card-gap">Falls short on ${TOTAL - counts(comp).yes} of ${TOTAL}</span></a>`;
  };
  const all = `<a class="cmp-card cmp-card-all" href="/compare/all/"><span class="cmp-card-all-logos">${scaleLogo(34)}${competitors.map((comp) => compLogo(comp, 34)).join("")}</span><h3>Compare all ${competitors.length} side by side.</h3><span class="cmp-card-gap">Every platform, every capability, one grid</span></a>`;
  const diyCard = `<a class="cmp-card cmp-card-diy" href="${DIY_ROUTE}"><span class="cmp-card-diy-top"><small>Build it yourself</small><b>${money(diyTotal)}<i>/yr</i></b></span><h3>${diyTools} separate tools, or The CRM Platform at ${money(scale.annual)}.</h3><span class="cmp-card-gap">See every tool and its price</span></a>`;
  return `<div class="cmp-cards">${list.map(card).join("")}${all}${withDiy ? diyCard : ""}</div>`;
}

// ---------- Compare all ----------
function matrix(view) {
  const rowsFor = view === "app"
    ? groups.map((group) => ({ group, rows: capabilities.filter((cap) => cap.group === group.id).map((cap) => ({ label: cap.label, cap })) }))
    : solutionGroups.map((group) => ({ group, rows: solutions.filter((item) => item.group === group.id).map((item) => ({ label: item.label, cap: capById[item.cap] })) }));
  const cell = (status, note, who) => `<td${who === "scale" ? ' class="cmp-col-scale"' : ""} title="${esc(LABELS[status] + (note ? `: ${note}` : ""))}">${icon(status)}<span class="cmp-sr">${esc(LABELS[status] + (note ? `: ${note}` : ""))}</span></td>`;
  const bodies = rowsFor.filter((entry) => entry.rows.length).map(({ group, rows }) => `<tbody><tr class="cmp-group-row cmp-tone-${group.tone}"><th scope="colgroup" colspan="${competitors.length + 2}"><span>${esc(group.title)}</span></th></tr>${rows.map(({ label, cap }) => `<tr><th scope="row">${esc(label)}</th>${cell(scaleStatus(cap), cap.note, "scale")}${competitors.map((comp) => { const s = compStatus(comp, cap.id); return cell(s.status, s.note); }).join("")}</tr>`).join("")}</tbody>`).join("");
  const header = `<thead><tr><th scope="col">${view === "app" ? "Capability" : "What you want to do"}</th><th scope="col" class="cmp-col-scale"><span class="cmp-matrix-head">${scaleLogo(38)}The CRM Platform<small>$99/month</small></span></th>${competitors.map((comp) => `<th scope="col"><a class="cmp-matrix-head" href="/compare/${comp.slug}/">${compLogo(comp, 38)}${esc(comp.name)}<small>${esc(planOf(comp).name)}</small></a></th>`).join("")}</tr></thead>`;
  const footer = `<tfoot><tr><th scope="row">Included<small>of ${TOTAL} capabilities</small></th><td class="cmp-col-scale">${TOTAL}<small>all</small></td>${competitors.map((comp) => { const c = counts(comp); return `<td>${c.yes}<small>+${c.partial} partly</small></td>`; }).join("")}</tr></tfoot>`;
  return `<div class="cmp-matrix-wrap" tabindex="0" role="region" aria-label="Every platform compared ${view === "app" ? "by app" : "by solution"}"><table class="cmp-matrix"><caption class="cmp-sr">The CRM Platform and ${competitors.length} other platforms compared ${view === "app" ? "by app" : "by solution"}</caption>${header}${bodies}${footer}</table></div>`;
}

function allPage() {
  const sorted = [...competitors].sort((a, b) => planOf(b).annual - planOf(a).annual);
  const max = Math.max(scale.annual, ...competitors.map((comp) => planOf(comp).annual));
  const board = [
    `<div class="cmp-board-row is-scale"><span class="cmp-board-name">${scaleLogo(40)}<span><strong>The CRM Platform</strong><small>$99/month · all ${TOTAL}</small></span></span><span class="cmp-bar-track"><span class="cmp-bar-fill" style="--w:${(scale.annual / max) * 100}%"></span></span><span class="cmp-board-cost"><strong>$99/mo</strong><small>$99/month</small></span></div>`,
    ...sorted.map((comp) => {
      const plan = planOf(comp);
      const diff = plan.annual - scale.annual;
      const c = counts(comp);
      return `<a class="cmp-board-row" href="/compare/${comp.slug}/"><span class="cmp-board-name">${compLogo(comp, 40)}<span><strong>${esc(comp.name)}</strong><small>${esc(plan.name)} · ${c.yes} of ${TOTAL}</small></span></span><span class="cmp-bar-track"><span class="cmp-bar-fill" style="--w:${Math.max(3, (plan.annual / max) * 100)}%"></span></span><span class="cmp-board-cost"><strong>${money(plan.annual)}/yr</strong>${diff > 0 ? `<small>Save ${money(diff)} with The CRM Platform</small>` : `<small class="is-more">Missing ${missingCaps(comp).length} of ${TOTAL}</small>`}</span></a>`;
    })
  ].join("");
  const totalSave = sorted.filter((comp) => planOf(comp).annual > scale.annual).length;
  const schema = [
    { "@context": "https://schema.org", "@type": "WebPage", name: "Compare The CRM Platform with every all-in-one platform", url: "https://example.com/compare/all/", description: `The CRM Platform compared side by side with ${competitors.map((comp) => comp.name).join(", ")}.`, dateModified: data.checked, isPartOf: { "@type": "WebSite", name: "The CRM Platform", url: "https://example.com/" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Compare", item: "https://example.com/compare/" },
      { "@type": "ListItem", position: 2, name: "Compare all", item: "https://example.com/compare/all/" }
    ] }
  ];
  return head({
    title: "Compare The CRM Platform vs GoHighLevel, ClickFunnels, Kajabi & More | The CRM Platform",
    description: `The CRM Platform side by side with ${competitors.map((comp) => comp.name).join(", ")}: yearly price, savings, and ${TOTAL} capabilities in one grid.`,
    canonical: "/compare/all/",
    ogTitle: "The CRM Platform vs every all-in-one",
    ogDescription: `${competitors.length} platforms, ${TOTAL} capabilities, one grid. See what a year really costs.`,
    image: "/images/social/compare-all.jpg?v=20261107cmp1",
    imageAlt: "The CRM Platform compared with eight marketing platforms in one grid.",
    schema
  }) + `  <main id="main-content">
    <section class="page-hero cmp-hero"><div class="site-wrap">
      <div class="cmp-faceoff" aria-hidden="true">${scaleLogo()}<span class="cmp-vs">vs</span><span class="cmp-card-all-logos" style="max-width:260px;justify-content:center">${competitors.map((comp) => compLogo(comp, 44)).join("")}</span></div>
      <span class="eyebrow">Compare all</span>
      <h1>The CRM Platform vs every <span class="cmp-nowrap">all-in-one.</span></h1>
      <p>${competitors.length} platforms and ${TOTAL} capabilities in one grid. See what a year of each really costs, and what you still have to buy somewhere else.</p>
      <div class="cmp-hero-stat"><strong>${totalSave} of ${competitors.length}</strong><span>cost more per year than The CRM Platform at $99/month</span></div>
      <div class="button-row"><a class="button" href="${scale.checkout}">Get The CRM Platform for $99/month</a><a class="button button-secondary" href="#matrix">Jump to the grid</a></div>
    </div></section>

    <section class="cmp-tabs-section"><div class="site-wrap">${tabs("/compare/all/")}</div></section>

    <section class="section-tight" id="yearly-cost"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">The price</span><h2 class="section-title">What a year really costs.</h2></div><p>Each platform on the plan compared on its own page. Tap one to change the plan and see every row it’s missing.</p></div>
      <div class="cmp-board reveal">${board}</div>
    </div></section>

    <section class="section" id="matrix"><div class="site-wrap" data-cmp-scope>
      <div class="cmp-head"><div><span class="eyebrow">Feature by feature</span><h2 class="section-title">Every platform. Every capability.</h2></div><p>Switch between apps and solutions. Hover or tap a mark to read the note behind it.</p></div>
      <div class="cmp-controls">
        <div class="cmp-switch" role="group" aria-label="Compare by"><button type="button" data-cmp-view="app" aria-pressed="true">By app</button><button type="button" data-cmp-view="solution" aria-pressed="false">By solution</button></div>
        ${legend()}
      </div>
      <div data-cmp-panel="app">${matrix("app")}</div>
      <div data-cmp-panel="solution" hidden>${matrix("solution")}</div>
    </div></section>

    <section class="section-tight"><div class="site-wrap"><div class="cmp-move reveal">
      <div><span class="eyebrow">Ready to switch?</span><h2>Moving is easy. We have AI agents that help you move.</h2><div class="button-row"><a class="button" href="${scale.checkout}">Get The CRM Platform for $99/month</a><a class="button button-secondary" href="/agent-native/">Meet the AI agents</a></div></div>
      <ol class="cmp-move-steps"><li>Start The CRM Platform</li><li>Tell the AI agents what you use today</li><li>Let them help you move it over</li></ol>
    </div></div></section>

    <section class="section-tight"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">One at a time</span><h2 class="section-title">Pick one platform to compare.</h2></div></div>
      ${cards(competitors).replace(/<a class="cmp-card cmp-card-all"[\s\S]*?<\/a>/, "")}
      ${footnotes(competitors)}
    </div></section>
  </main>
` + foot();
}

// ---------- Hub block on /compare/ ----------
function hubBlock() {
  return `<!-- compare-to:start (generated by scripts/build-compare-pages.js) -->
    <section class="cmp-tabs-section"><div class="site-wrap">${tabs("/compare/")}</div></section>
    ${boardSection({ hub: true })}

    ${aloneSection()}

    <section class="section-tight" id="compare-to"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">Compare to</span><h2 class="section-title">Pick the platform you use today.</h2></div><p>See a year of their plan next to The CRM Platform at $99/month, what they’re missing, and every capability side by side.</p></div>
      ${cards(competitors)}
      <p class="cmp-notes" style="border:0;padding-top:16px">*The CRM Platform is $99 a month with everything included. Competitor prices come from their public pricing pages, checked ${esc(checkedLabel)}. All product names and logos belong to their owners and are used only to identify the products compared.</p>
    </div></section>
    <!-- compare-to:end -->`;
}

// ---------- Build it yourself ----------
function diyTable() {
  const bodies = groups.map((group) => {
    const rows = diyRows.filter((row) => row.group === group.id);
    if (!rows.length) return "";
    const subtotal = rows.reduce((sum, row) => sum + row.annual, 0);
    const body = rows.map((row) => {
      const links = row.apps.map((item) => `<a class="cmp-app-link" href="${item.route}">${esc(item.app)}</a>`).join('<span class="cmp-app-sep">·</span>');
      const cost = row.covered ? '<b class="diy-cost is-covered">$0</b>' : `<b class="diy-cost">${money(row.annual)}</b>`;
      return `<tr${row.covered ? ' class="is-covered"' : ""}><th scope="row">${esc(row.need)}</th><td data-label="The CRM Platform"><span class="cmp-status is-yes">${icon("yes")}${links}</span></td><td data-label="Build it yourself"><span class="diy-tool"><span><strong>${esc(row.tool)}</strong> ${esc(row.plan)}</span>${cost}</span>${row.note ? `<span class="cmp-cell-note">${esc(row.note)}</span>` : ""}</td></tr>`;
    }).join("");
    return `<tbody><tr class="cmp-group-row cmp-tone-${group.tone}"><th colspan="3" scope="colgroup"><span>${esc(group.title)}</span><em class="diy-subtotal">${money(subtotal)} a year</em></th></tr>${body}</tbody>`;
  }).join("");
  return `<table class="cmp-table diy-table"><caption class="cmp-sr">Each The CRM Platform app next to the stand-alone tool for the same job and its yearly price for one user</caption><colgroup><col class="cmp-col-label"><col class="cmp-col-scale"><col></colgroup><thead><tr><th scope="col">What you need</th><th scope="col"><span class="cmp-th-brand">${scaleLogo(30)}The CRM Platform</span></th><th scope="col"><span class="diy-th">Build it yourself<small>per year</small></span></th></tr></thead>${bodies}</table>`;
}

function diyFaqs() {
  const extras = diy.notCounted.filter((item) => !item.onBoth).map((item) => capById[item.cap]);
  return [
    {
      q: "How much does it cost to buy every tool yourself?",
      a: `About ${money(diyTotal)} a year for one user. That is ${diyTools} separate tools, billed yearly at the regular price, checked ${diy.checkedLabel}. The CRM Platform does the same jobs for $99 a month, $99 a month, so you keep ${money(diyKeep)}.`
    },
    {
      q: "Why is this the low estimate?",
      a: `Every price is for one user on the lowest plan that does the job. Seats, contacts and traffic push many of them higher. The total also leaves out ${extras.length} things The CRM Platform includes: ${listText(extras.map((cap) => `${lc(cap.label)} (${cap.app})`))}.`
    },
    {
      q: "Which tools does The CRM Platform replace?",
      a: `${listText(diyToolNames)}. The table pairs each one with The CRM Platform app that does the job.`
    },
    {
      q: "Can I move my work into The CRM Platform?",
      a: "Yes. Moving is easy. We have AI agents that help you move."
    }
  ];
}

function diyPage() {
  const faqs = diyFaqs();
  const included = diy.notCounted.filter((item) => !item.onBoth);
  const both = diy.notCounted.filter((item) => item.onBoth).map((item) => capById[item.cap]);
  const schema = [
    { "@context": "https://schema.org", "@type": "WebPage", name: "Build it yourself vs The CRM Platform", url: `https://example.com${DIY_ROUTE}`, description: `What a separate tool for every The CRM Platform app costs a year for one user, next to The CRM Platform at $99 a month.`, dateModified: diy.checked, isPartOf: { "@type": "WebSite", name: "The CRM Platform", url: "https://example.com/" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Compare", item: "https://example.com/compare/" },
      { "@type": "ListItem", position: 2, name: "Build it yourself", item: `https://example.com${DIY_ROUTE}` }
    ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) }
  ];
  const owners = `${listText(diyToolNames)} and their logos are trademarks of their respective owners`;

  return head({
    title: `Build It Yourself vs The CRM Platform: ${diyTools} Tools Cost ${money(diyTotal)} a Year | The CRM Platform`,
    description: `A separate tool for every The CRM Platform app costs ${money(diyTotal)} a year for one user. The CRM Platform does every job for $99 a month. See all ${diyTools} tools and prices, line by line.`,
    canonical: DIY_ROUTE,
    ogTitle: "Build it yourself vs The CRM Platform",
    ogDescription: `${diyTools} separate tools cost ${money(diyTotal)} a year. The CRM Platform is $99 a month.`,
    image: "/images/social/compare-build-it-yourself.jpg?v=20261107diy1",
    imageAlt: `Buying ${diyTools} separate tools costs ${money(diyTotal)} a year, next to The CRM Platform.`,
    schema
  }) + `  <main id="main-content">
    <section class="page-hero cmp-hero"><div class="site-wrap">
      <div class="cmp-faceoff" aria-hidden="true">${scaleLogo()}<span class="cmp-vs">vs</span><span class="diy-pile"><b>${diyTools}</b>tools</span></div>
      <span class="eyebrow">Build it yourself</span>
      <h1>Buy every tool yourself? That’s ${money(diyTotal)} a year.</h1>
      <p>We priced a separate tool for each job The CRM Platform does, for one user on yearly billing. Here’s the bill, line by line, next to The CRM Platform at $99 a month.</p>
      <div class="cmp-hero-stat"><span>You keep</span><strong>${money(diyKeep)}</strong><span>a year with The CRM Platform at $99/month</span></div>
      <div class="button-row"><a class="button" href="${scale.checkout}">Get The CRM Platform for $99/month</a><a class="button button-secondary" href="#bill">See the full bill</a></div>
    </div></section>

    <section class="cmp-tabs-section"><div class="site-wrap">${tabs(DIY_ROUTE)}</div></section>

    <section class="section-tight" id="bill"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">The bill, line by line</span><h2 class="section-title">One tool for every job.</h2></div><p>Each row pairs The CRM Platform app with a stand-alone tool for the same job, priced for one user on yearly billing. Where one plan already covers two jobs, it’s counted once.</p></div>
      ${diyTable()}
    </div></section>

    <section class="section-tight" id="total"><div class="site-wrap">
      <div class="diy-total reveal">
        <div class="diy-total-side is-diy"><small>Build it yourself</small><strong>${money(diyTotal)}<span>/year</span></strong><p>${diyTools} tools, ${diyTools} bills and ${diyTools} logins, priced for one user.</p></div>
        <div class="diy-total-side is-scale"><small>${scaleLogo(26)}The CRM Platform</small><strong>$99<span>/month</span></strong><p>$99/month. All ${scale.apps} apps, one bill, one login.</p></div>
        <div class="diy-total-keep"><small>You keep</small><strong>${money(diyKeep)}</strong><span>every year with The CRM Platform</span></div>
      </div>
      <div class="diy-fine">
        <div class="diy-fine-card reveal"><h3>This is the low estimate.</h3><p>Every price is for one user, billed yearly at the regular price, on the lowest plan that does the job. Add teammates, contacts or traffic, and many of these bills go up.</p><p>When one plan already does two jobs, we count it once: ${listText(diyRows.filter((row) => row.covered).map((row) => row.once))}.</p></div>
        <div class="diy-fine-card reveal"><h3>The CRM Platform includes these too. None are in the total.</h3><ul class="diy-left-out">${included.map((item) => { const cap = capById[item.cap]; return `<li>${icon("yes")}<span><a href="${cap.route}">${esc(cap.app)}</a> · ${esc(item.text)}</span></li>`; }).join("")}</ul><p class="diy-both">Left out of both sides: ${both.map((cap) => (scaleStatus(cap) === "addon" ? `${cap.app}, a paid add-on` : `the ${cap.app}, which is in preview`)).join(", and ")}.</p></div>
      </div>
    </div></section>

    <section class="section-tight"><div class="site-wrap"><div class="cmp-move reveal">
      <div><span class="eyebrow">One membership</span><h2>Trade ${diyTools} bills for one.</h2><p>The CRM Platform is $99 a month, $99 a month. You keep ${money(diyKeep)} for ads, offers and growth.</p><div class="button-row"><a class="button" href="${scale.checkout}">Get The CRM Platform for $99/month</a><a class="button button-secondary" href="/agent-native/">Meet the AI agents</a></div></div>
      <ol class="cmp-move-steps"><li>Start The CRM Platform</li><li>Let the AI agents help you move your work over</li><li>Cancel the tools you no longer need</li></ol>
    </div></div></section>

    <section class="section-tight"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">Common questions</span><h2 class="section-title">Building it yourself, answered.</h2></div></div>
      <div class="cmp-faq">${faqs.map((item) => `<details><summary>${esc(item.q)}</summary><p>${esc(item.a)}</p></details>`).join("")}</div>
    </div></section>

    <section class="section-tight"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">Keep comparing</span><h2 class="section-title">Or compare an all-in-one.</h2></div></div>
      ${cards(competitors, { withDiy: false })}
      <div class="cmp-notes">
        <p>*The CRM Platform is one plan at $99 a month with every app included. Where a yearly comparison is shown, it is twelve months at $99.</p>
        <p>Tool prices were checked ${esc(diy.checkedLabel)}, from each company’s public pricing page: one user, yearly billing (twelve monthly payments where there is no yearly plan), and regular prices rather than intro deals, before taxes, card fees and usage charges. Where one plan already covers two jobs, it is counted once. Plan notes describe the plan shown in each row.</p>
        <p>All product names, logos, and brands are property of their respective owners and are used here only to identify the products being compared. ${esc(owners)}. The CRM Platform is not affiliated with, sponsored by, or endorsed by any of them.</p>
      </div>
    </div></section>
  </main>
` + foot();
}

// ---------- The all-in-one board and the build-it-yourself bill ----------
// Shared by the home page (/index.html) and the /compare/ hub.
// The headline is value, not sticker price: a plan cheaper than The CRM Platform shows
// its true bill once the tools it leaves out are added (the guard below keeps
// that bill above The CRM Platform).
function boardSection({ hub = false } = {}) {
  const sorted = [...competitors].sort((a, b) => planOf(b).annual - planOf(a).annual);
  const row = (comp) => {
    const plan = planOf(comp);
    const diff = plan.annual - scale.annual;
    const yes = counts(comp).yes;
    const trueBill = plan.annual + gapTools(comp).annual;
    return `<a class="hc-row" href="/compare/${comp.slug}/"><span class="hc-name"><span class="hc-logo"><img src="${comp.logo}" alt="" width="256" height="256" loading="lazy" decoding="async"></span><span><strong>${esc(comp.name)}</strong><small>${esc(plan.name)} · ${yes} of ${TOTAL}</small></span></span><span class="hc-meter" aria-hidden="true"><i style="--w:${(yes / TOTAL) * 100}%"></i></span><span class="hc-cost"><strong>${money(plan.annual)}/yr</strong>${diff > 0 ? `<small>Save ${money(diff)} with The CRM Platform</small>` : `<small class="is-more">${money(trueBill)}+/yr with the tools it lacks</small>`}</span></a>`;
  };
  const best = Math.max(...competitors.map((comp) => counts(comp).yes));
  const note = hub
    ? `Bars show how many of the ${TOTAL} capabilities each plan includes. A plan cheaper than The CRM Platform also shows its bill once you add the separate tools for the jobs it leaves out. Prices and sources are in the notes below.`
    : `Bars show how many of the ${TOTAL} capabilities each plan includes. A plan cheaper than The CRM Platform also shows its bill once you add the separate tools for the jobs it leaves out. *The CRM Platform is $99 a month. Competitor prices come from their public pricing pages, checked ${esc(checkedLabel)}. Names and logos belong to their owners and are used only to identify the products compared.`;
  return `<section class="hc-section${hub ? " hc-section--hub" : ""}" id="compare-platforms" aria-labelledby="hc-compare-title"><div class="site-wrap">
      <div class="hc-head reveal"><div><span class="eyebrow">Compare</span><h2 id="hc-compare-title">Does more.<br> Costs less.</h2></div><p>The CRM Platform covers all ${TOTAL} capabilities in our comparison for $99 a month. None of these ${competitors.length} all-in-ones covers more than ${best}. Even the cheapest end up costing more once you buy the tools they leave out.</p></div>
      <div class="hc-board reveal">
        <div class="hc-row is-scale"><span class="hc-name"><span class="hc-logo"><img src="/images/logo/mark.svg?v=20260721mark1" alt="" width="64" height="64"></span><span><strong>The CRM Platform</strong><small>$99/month · all ${TOTAL} of ${TOTAL}</small></span></span><span class="hc-meter" aria-hidden="true"><i style="--w:100%"></i></span><span class="hc-cost"><strong>$99/mo</strong><small>$99/month</small></span></div>
        ${sorted.map(row).join("\n        ")}
      </div>
      <div class="hc-foot reveal"><a class="button" href="/compare/all/">Compare all side by side</a><p>${note}</p></div>
    </div></section>`;
}

function aloneSection() {
  const top = byCost.slice(0, 6);
  return `<section class="hc-alone" id="go-it-alone" aria-labelledby="hc-alone-title"><div class="site-wrap"><div class="hc-alone-panel reveal">
      <div class="hc-alone-copy">
        <span class="eyebrow">Thinking of doing it alone?</span>
        <h2 id="hc-alone-title">Price it out first. It’s ${money(diyTotal)} a year.</h2>
        <p>Buy a separate tool for each job The CRM Platform does, and you’ll pay for ${diyTools} subscriptions and juggle ${diyTools} logins. For one user, the bills come to ${money(diyTotal)} a year. The CRM Platform does every one of those jobs for ${money(scale.annual)}. You keep ${money(diyKeep)} for ads, offers and growth.</p>
        <div class="button-row"><a class="button" href="${DIY_ROUTE}">See the full bill</a><a class="button button-secondary" href="${scale.checkout}">Get The CRM Platform for $99/month</a></div>
      </div>
      <div class="hc-receipt" role="group" aria-label="The do-it-yourself bill">
        <small class="hc-receipt-title">The do-it-yourself bill</small>
        <ul>${top.map((item) => `<li><span>${esc(item.tool)} ${esc(item.plan)}</span><b>${money(item.annual)}</b></li>`).join("")}</ul>
        <p class="hc-receipt-more">+ ${diyTools - top.length} more tools</p>
        <div class="hc-receipt-total"><span>Total, one user</span><strong>${money(diyTotal)}/yr</strong></div>
        <div class="hc-receipt-scale"><span>The CRM Platform</span><strong>$99/mo</strong></div>
      </div>
    </div></div></section>`;
}

// Home page block (/index.html): two sections below the hero.
function homeBlock() {
  return `<!-- home-compare:start (generated by scripts/build-compare-pages.js) -->
    ${boardSection()}

    ${aloneSection()}
    <!-- home-compare:end -->`;
}

// ---------- Write ----------
function write(relative, html) {
  const file = path.join(root, relative);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`wrote ${relative}`);
}

if (!competitors.length) {
  console.error("No competitors in scripts/compare-data.js; nothing to build.");
  process.exit(1);
}
// Guard the sales-page rule: The CRM Platform wins on the left, their gaps on the right,
// and every app link points at a real The CRM Platform page.
const routeExists = (route) => fs.existsSync(path.join(root, route.replace(/^\/+|\/+$/g, ""), "index.html"));
for (const cap of capabilities) for (const item of appsFor(cap)) if (!routeExists(item.route)) throw new Error(`${cap.id}: no page at ${item.route}`);
const PRAISE = /\b(solid|polished|strong|great|mature|lean|real strengths|low-cost pick)\b/i;
for (const comp of competitors) {
  if (comp.wins || comp.watch) throw new Error(`${comp.slug}: "wins"/"watch" were removed; use scaleWins and fallsShort`);
  if (!Array.isArray(comp.scaleWins) || comp.scaleWins.length < 4 || comp.scaleWins.length > 6) throw new Error(`${comp.slug}: scaleWins needs 4 to 6 lines`);
  if (!Array.isArray(comp.fallsShort) || comp.fallsShort.length < 4 || comp.fallsShort.length > 6) throw new Error(`${comp.slug}: fallsShort needs 4 to 6 lines`);
  for (const line of comp.scaleWins) {
    if (!LINK.test(line)) throw new Error(`${comp.slug}: every scaleWins line must link The CRM Platform app: ${line}`);
    LINK.lastIndex = 0;
    for (const match of line.matchAll(LINK)) if (!routeExists(match[2])) throw new Error(`${comp.slug}: no page at ${match[2]}`);
  }
  const copy = [comp.pitch, comp.kind, ...comp.scaleWins, ...comp.fallsShort, ...comp.plans.map((p) => p.note || ""), ...Object.values(comp.caps).map((entry) => entry[1] || "")];
  for (const text of copy) if (PRAISE.test(plain(text))) throw new Error(`${comp.slug}: praise word in "${text}"`);
  for (const id of Object.keys(comp.caps)) if (!capById[id]) throw new Error(`${comp.slug}: unknown capability ${id}`);
  for (const cap of capabilities) if (!comp.caps[cap.id]) console.warn(`warn: ${comp.slug} has no entry for ${cap.id}`);
  write(`compare/${comp.slug}/index.html`, competitorPage(comp));
}
write("compare/all/index.html", allPage());

// Build it yourself: every row needs a known capability, a price and a source,
// a covered row adds $0, and no capability is priced twice.
const priced = new Set();
for (const row of diy.rows) {
  for (const id of row.caps) {
    if (!capById[id]) throw new Error(`diy: unknown capability ${id}`);
    if (priced.has(id)) throw new Error(`diy: ${id} is priced twice`);
    priced.add(id);
  }
  if (!row.tool || !row.plan || !row.source || typeof row.annual !== "number") throw new Error(`diy: ${row.need} needs tool, plan, annual and source`);
  if (row.covered ? row.annual !== 0 || !row.once : row.annual <= 0) throw new Error(`diy: ${row.need} has the wrong price or no "once" text for its covered flag`);
  if (PRAISE.test(row.note)) throw new Error(`diy: praise word in "${row.note}"`);
}
for (const item of diy.notCounted) {
  if (!capById[item.cap]) throw new Error(`diy: unknown capability ${item.cap}`);
  if (priced.has(item.cap)) throw new Error(`diy: ${item.cap} is both priced and not counted`);
}
// The closing "bottom line" must never make The CRM Platform look like the dearer choice:
// any plan cheaper than The CRM Platform needs gap tools that lift its true bill above it.
for (const comp of competitors) {
  const gap = gapTools(comp);
  for (const item of comp.plans) {
    if (item.annual < scale.annual && item.annual + gap.annual <= scale.annual) throw new Error(`${comp.slug} ${item.name}: plan plus gap tools (${item.annual + gap.annual}) is not above The CRM Platform`);
  }
}
write("compare/build-it-yourself/index.html", diyPage());

// Indexable compare routes, read by scripts/qa-site.js and scripts/generate-discovery-files.js.
fs.writeFileSync(path.join(root, "compare/routes.json"), JSON.stringify({
  note: "Generated by scripts/build-compare-pages.js. Indexable competitor compare routes.",
  routes: ["/compare/all/", DIY_ROUTE, ...competitors.map((comp) => `/compare/${comp.slug}/`)]
}, null, 2) + "\n");
console.log("wrote compare/routes.json");

const hubFile = path.join(root, "compare/index.html");
let hub = fs.readFileSync(hubFile, "utf8");
const block = hubBlock();
if (hub.includes("<!-- compare-to:start")) {
  hub = hub.replace(/<!-- compare-to:start[\s\S]*?<!-- compare-to:end -->/, block);
} else {
  hub = hub.replace(/(<section class="page-hero">[\s\S]*?<\/section>)/, `$1\n\n    ${block}`);
}
if (!hub.includes(`/css/compare-vs.css?v=${V.compareCss}`)) {
  hub = hub.replace(/<link rel="stylesheet" href="\/css\/compare-vs\.css\?v=[^"]+">/, "")
    .replace(/(<link rel="stylesheet" href="\/css\/flagship\.css\?v=[^"]+">)/, `$1<link rel="stylesheet" href="/css/compare-vs.css?v=${V.compareCss}">`);
}
hub = hub.replace(/<link rel="stylesheet" href="\/css\/home-compare\.css\?v=[^"]+">/, "")
  .replace(/(<link rel="stylesheet" href="\/css\/compare-vs\.css\?v=[^"]+">)/, `$1<link rel="stylesheet" href="/css/home-compare.css?v=${V.homeCompareCss}">`);
if (!hub.includes(`/css/home-compare.css?v=${V.homeCompareCss}`)) throw new Error("compare/index.html must load /css/home-compare.css");
fs.writeFileSync(hubFile, hub);
console.log("updated compare/index.html");

// Home page: only the marked block is generated; the rest of index.html is hand-edited.
const homeFile = path.join(root, "index.html");
let home = fs.readFileSync(homeFile, "utf8");
if (!home.includes("<!-- home-compare:start")) throw new Error("index.html is missing the <!-- home-compare:start --> / <!-- home-compare:end --> markers");
home = home.replace(/<!-- home-compare:start[\s\S]*?<!-- home-compare:end -->/, homeBlock());
home = home.replace(/<link rel="stylesheet" href="\/css\/home-compare\.css\?v=[^"]+">/, `<link rel="stylesheet" href="/css/home-compare.css?v=${V.homeCompareCss}">`);
if (!home.includes(`/css/home-compare.css?v=${V.homeCompareCss}`)) throw new Error("index.html must load /css/home-compare.css");
fs.writeFileSync(homeFile, home);
console.log("updated index.html");
