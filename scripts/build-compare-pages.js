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
  if (caps.some((cap) => scaleStatus(cap) === "addon")) notes.push("Agency client sub-accounts cost extra as a paid add-on.");
  if (caps.some((cap) => scaleStatus(cap) === "preview")) notes.push("The Plugin Store is still in preview.");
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
  const owners = `${listText(list.map((comp) => comp.name))} and ${list.length > 1 ? "their logos are trademarks" : "its logo are trademarks"} held by their respective owners`;
  // comp.sources stay in compare-data.js as our research record; they are never rendered as links.
  return `<div class="cmp-notes">
      <p>*The CRM Platform costs $99 a month on a single plan that bundles every app. Any yearly figure shown for it is twelve months at $99.</p>
      <p>Competitor prices reflect each company’s public pricing page as of ${esc(checkedLabel)}. Yearly figures use the published annual price when one exists, and twelve monthly payments when none does. Feature notes describe the plan shown on each page.</p>
      <p>Every product name, logo and brand belongs to its owner and appears here only to identify what is being compared. ${esc(owners)}. The CRM Platform has no affiliation with, sponsorship from, or endorsement by any of them.</p>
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
  return `<table class="cmp-table"><caption class="cmp-sr">The CRM Platform compared with ${esc(comp.name)}, ${view === "app" ? "by app" : "by solution"}</caption><colgroup><col class="cmp-col-label"><col class="cmp-col-scale"><col></colgroup><thead><tr><th scope="col">${view === "app" ? "Capability" : "What you need done"}</th><th scope="col"><span class="cmp-th-brand">${scaleLogo(30)}The CRM Platform</span></th><th scope="col"><span class="cmp-th-brand">${compLogo(comp, 30)}${esc(comp.name)}</span></th></tr></thead>${bodies}</table>`;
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
  const price = `The CRM Platform costs $99 a month`;
  const parity = PARITY.map((id) => capById[id]).filter((cap) => fullCaps(comp).includes(cap)).slice(0, 5);
  return [
    diff > 0
      ? {
        q: `Does The CRM Platform cost less than ${comp.name}?`,
        a: `Yes. ${price}. At its published price, ${comp.name} ${plan.name} runs ${money(plan.annual)} a year. Switching saves you ${money(diff)} annually and brings ${missingList.length} capabilities that ${comp.name} lacks.`
      }
      : {
        q: `Why pick The CRM Platform instead of ${comp.name}?`,
        a: `Because ${comp.name} doesn’t cover ${missingList.length} of the ${TOTAL} capabilities listed here, among them ${listText(missing.slice(0, 4))}, you end up paying another vendor for them. ${price}, with all ${scale.apps} apps and AI usage included. By comparison, ${comp.name} ${plan.name} costs ${money(plan.annual)} a year at its published price before you add those extra tools.`
      },
    {
      q: `Which capabilities does The CRM Platform add beyond ${comp.name}?`,
      a: `${comp.name} ${plan.name} leaves out ${missingList.length} of the ${TOTAL} capabilities compared here, such as ${listText(missing.slice(0, 6))}. The CRM Platform handles all of them, and each row in the grid points to the app responsible.${scaleCaveatFor(missingList)}`
    },
    {
      q: `Can The CRM Platform replace what ${comp.name} does?`,
      a: `Yes. Each capability that ${comp.name} ${plan.name} fully includes has a matching The CRM Platform app, for example ${listText(parity.map((cap) => `${lc(cap.label)} in ${listText(appsFor(cap).map((item) => item.app))}`))}.${scaleCaveatFor(fullCaps(comp))}`
    },
    {
      q: `Can I switch from ${comp.name} to The CRM Platform?`,
      a: "Yes. Switching is simple, and our AI agents help you make the move."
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
    ? `<span>Save</span><strong>${money(save.diff)}</strong><span>per year · plus ${missing.length} more capabilities</span>`
    : `<strong>${missing.length}</strong><span>capabilities missing from ${esc(comp.name)}</span>`;

  const picker = comp.plans.length > 1
    ? `<div class="cmp-plan-picker" role="group" aria-label="${esc(comp.name)} plan">${comp.plans.map((item) => `<button type="button" data-cmp-plan data-name="${esc(item.name)}" data-annual="${item.annual}" data-sub="${esc(item.sub)}" data-note="${esc(item.note || "")}" aria-pressed="${item.id === plan.id}">${esc(item.name)}</button>`).join("")}</div>`
    : "";

  const schema = [
    { "@context": "https://schema.org", "@type": "WebPage", name: `The CRM Platform vs ${comp.name}`, url: `https://example.com${url}`, description: `A comparison of price, savings and ${TOTAL} capabilities for The CRM Platform and ${comp.name}.`, dateModified: data.checked, isPartOf: { "@type": "WebSite", name: "The CRM Platform", url: "https://example.com/" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Compare", item: "https://example.com/compare/" },
      { "@type": "ListItem", position: 2, name: `The CRM Platform vs ${comp.name}`, item: `https://example.com${url}` }
    ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) }
  ];

  return head({
    title: `${comp.name} vs The CRM Platform: Pricing and Feature Comparison (2026) | The CRM Platform`,
    description: save.direction === "save"
      ? `Compare The CRM Platform with ${comp.name} ${plan.name}. Save ${money(save.diff)} a year, gain the ${missing.length} capabilities ${comp.name} lacks, and view all ${TOTAL} in one grid.`
      : `Compare The CRM Platform with ${comp.name} ${plan.name}: the ${missing.length} capabilities ${comp.name} lacks, the yearly price, and all ${TOTAL} in one grid.`,
    canonical: url,
    ogTitle: `The CRM Platform vs ${comp.name}`,
    ogDescription: save.direction === "save" ? `Spend ${money(save.diff)} less per year and gain ${missing.length} capabilities that ${comp.name} lacks.` : `${missing.length} capabilities missing from ${comp.name}, all available under a single The CRM Platform login.`,
    image: `/images/social/compare-${comp.slug}.jpg?v=20261107cmp1`,
    imageAlt: `The CRM Platform vs ${comp.name} price and feature comparison.`,
    schema
  }) + `  <main id="main-content">
    <section class="page-hero cmp-hero"><div class="site-wrap">
      <div class="cmp-faceoff" aria-hidden="true">${scaleLogo()}<span class="cmp-vs">vs</span>${compLogo(comp)}</div>
      <span class="eyebrow">Head to head with ${esc(comp.name)}</span>
      <h1>The CRM Platform vs ${esc(comp.name)}</h1>
      <p>${esc(comp.pitch)}</p>
      <div class="cmp-hero-stat">${stat}</div>
      <div class="button-row"><a class="button" href="${scale.checkout}">Join The CRM Platform for $99/month</a><a class="button button-secondary" href="#grid">View all ${TOTAL} in one grid</a></div>
    </div></section>

    <section class="cmp-tabs-section"><div class="site-wrap">${tabs(url)}</div></section>

    <section class="section-tight" id="price"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">The price</span><h2 class="section-title">Every app for $99 a month.</h2></div><p>${comp.plans.length > 1 ? `Choose the ${esc(comp.name)} plan you’re on and the figures adjust.` : `${esc(comp.name)} offers one main plan. Below, a year of it sits beside a year of The CRM Platform.`}</p></div>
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
          <p class="cmp-price-sub">$99/month with everything bundled in</p>
          <p class="cmp-price-note">Every one of the ${scale.apps} apps and the built-in features listed here, plus AI usage.</p>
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
        <div><h3>The CRM Platform has all ${TOTAL}. ${esc(comp.name)} fully has ${c.yes}.</h3><p>${missing.length} of them are absent from ${esc(comp.name)} ${esc(plan.name)} entirely${c.partial ? `, and ${c.partial} more are only partly covered` : ""}${c.addon ? `. ${c.addon === 1 ? "One more costs" : `${c.addon} more cost`} extra` : ""}. The CRM Platform handles every one${scaleCaveat()}.</p></div>
        <div class="cmp-score-bars">
          <div class="cmp-score-row"><small><span>The CRM Platform</span><span>${TOTAL}/${TOTAL}</span></small>${stack([["yes", sc.yes || 0], ["addon", sc.addon || 0], ["preview", sc.preview || 0]])}</div>
          <div class="cmp-score-row"><small><span>${esc(comp.name)} ${esc(plan.name)}</span><span>${c.yes + c.partial + c.addon}/${TOTAL}</span></small>${stack([["yes", c.yes], ["partial", c.partial], ["addon", c.addon]])}</div>
          ${legend()}
        </div>
      </div>
    </div></section>

    <section class="section" id="grid"><div class="site-wrap" data-cmp-scope>
      <div class="cmp-head"><div><span class="eyebrow">Capability by capability</span><h2 class="section-title">All The CRM Platform does, set beside ${esc(comp.name)}.</h2></div><p>Browse by app or by the job you want done. Each The CRM Platform row links to the app behind it.</p></div>
      <div class="cmp-controls">
        <div class="cmp-switch" role="group" aria-label="Compare by"><button type="button" data-cmp-view="app" aria-pressed="true">By app</button><button type="button" data-cmp-view="solution" aria-pressed="false">By solution</button></div>
        <label class="cmp-filter"><input type="checkbox" data-cmp-missing>Show only what ${esc(comp.name)} lacks</label>
      </div>
      <div data-cmp-panel="app">${capTable(comp, "app")}</div>
      <div data-cmp-panel="solution" hidden>${capTable(comp, "solution")}</div>
    </div></section>

    <section class="section-tight" id="why-scale"><div class="site-wrap" data-cmp-close data-addon="${gap.annual}">
      <div class="cmp-head"><div><span class="eyebrow">Reasons to switch</span><h2 class="section-title">Where The CRM Platform comes out ahead.</h2></div><p>For each gap in ${esc(comp.name)}, there is a The CRM Platform app that fills it. Here is what you get and what it costs.</p></div>
      <div class="cmp-wins">
        <article class="cmp-win-card is-scale reveal"><h3>${scaleLogo(40)}<span>Where The CRM Platform leads</span></h3><ul>${comp.scaleWins.map((item) => `<li>${icon("yes")}<span>${rich(item)}</span></li>`).join("")}</ul><div class="cmp-win-foot"><span class="cmp-win-price"><b>$99</b><small>a month, all of it included</small></span><span><b>All ${TOTAL}</b>capabilities listed here</span><span><b>${scale.apps}</b>apps</span><span><b>${scale.credits}</b>AI credits a month</span></div></article>
        <article class="cmp-win-card is-short reveal"><h3>${compLogo(comp, 40)}<span>Where ${esc(comp.name)} comes up short</span></h3><ul>${comp.fallsShort.map((item) => `<li>${icon("no")}<span>${esc(item)}</span></li>`).join("")}</ul><div class="cmp-win-foot"><span class="cmp-win-price"><b data-cmp-plan-annual>${money(plan.annual)}</b><small>per year for <em data-cmp-plan-name>${esc(plan.name)}</em></small></span><span><b>${missing.length}</b>not included</span><span><b>${c.partial}</b>only partly covered</span>${c.addon ? `<span><b>${c.addon}</b>${c.addon === 1 ? "costs" : "cost"} extra</span>` : ""}</div>${gap.count ? `<p class="cmp-win-extra">Filling those gaps means buying ${gap.count} more ${gap.count === 1 ? "tool" : "tools"}, at least ${money(gap.annual)} a year. <a href="${DIY_ROUTE}">Check every price</a></p>` : ""}</article>
      </div>
      <div class="cmp-close reveal">
        <div class="cmp-close-copy">
          <span class="eyebrow">In short</span>
          <div data-cmp-close-mode="save"${save.direction === "save" ? "" : " hidden"}><h3>Cut <span data-cmp-close-amount>${money(Math.max(save.diff, 0))}</span> from your yearly bill.</h3><p>Switch from ${esc(comp.name)} <span data-cmp-plan-name>${esc(plan.name)}</span> to The CRM Platform. You pay less and gain the ${missing.length} capabilities it lacks. Spend the difference on ads, offers and growth.</p></div>
          <div data-cmp-close-mode="more"${save.direction === "more" ? "" : " hidden"}><h3>Everything for <span>$99</span> a month.</h3><p>${esc(comp.name)} <span data-cmp-plan-name>${esc(plan.name)}</span> is <span data-cmp-plan-annual>${money(plan.annual)}</span> a year. Include the ${gap.count} other ${gap.count === 1 ? "tool" : "tools"} you need and the total reaches at least <span data-cmp-close-total>${money(plan.annual + gap.annual)}</span> a year. The CRM Platform covers all of those jobs.</p></div>
        </div>
        <div class="cmp-close-cta"><p>Try The CRM Platform today.</p><a class="button" href="${scale.checkout}">Join The CRM Platform for $99/month</a></div>
      </div>
    </div></section>

    <section class="section-tight"><div class="site-wrap"><div class="cmp-move reveal">
      <div><span class="eyebrow">Leaving ${esc(comp.name)}?</span><h2>Switching is simple. Our AI agents help you make the move.</h2><div class="button-row"><a class="button" href="${scale.checkout}">Join The CRM Platform for $99/month</a><a class="button button-secondary" href="/agent-native/">Meet our AI agents</a></div></div>
      <ol class="cmp-move-steps"><li>Sign up for The CRM Platform</li><li>Describe your ${esc(comp.name)} setup to the AI agents</li><li>They help carry it across</li></ol>
    </div></div></section>

    <section class="section-tight"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">Questions people ask</span><h2 class="section-title">Your questions about The CRM Platform and ${esc(comp.name)}.</h2></div></div>
      <div class="cmp-faq">${faqs.map((item) => `<details><summary>${esc(item.q)}</summary><p>${esc(item.a)}</p></details>`).join("")}</div>
    </div></section>

    <section class="section-tight"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">More comparisons</span><h2 class="section-title">Check the other platforms.</h2></div></div>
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
    const save = diff > 0 ? `<span class="cmp-card-save"><b>${money(diff)}</b>saved yearly against ${esc(plan.name)}</span>` : `<span class="cmp-card-save"><b>+${missingCaps(comp).length}</b>capabilities missing from ${esc(comp.name)}</span>`;
    return `<a class="cmp-card" href="/compare/${comp.slug}/"><span class="cmp-card-top">${compLogo(comp, 44)}<span><strong>${esc(comp.name)}</strong><small>${esc(comp.kind)}</small></span></span>${save}<span class="cmp-card-gap">Missing ${TOTAL - counts(comp).yes} of ${TOTAL}</span></a>`;
  };
  const all = `<a class="cmp-card cmp-card-all" href="/compare/all/"><span class="cmp-card-all-logos">${scaleLogo(34)}${competitors.map((comp) => compLogo(comp, 34)).join("")}</span><h3>See all ${competitors.length} head to head.</h3><span class="cmp-card-gap">All platforms and capabilities in a single grid</span></a>`;
  const diyCard = `<a class="cmp-card cmp-card-diy" href="${DIY_ROUTE}"><span class="cmp-card-diy-top"><small>Build it yourself</small><b>${money(diyTotal)}<i>/yr</i></b></span><h3>${diyTools} standalone tools, or The CRM Platform at ${money(scale.annual)}.</h3><span class="cmp-card-gap">View each tool and what it costs</span></a>`;
  return `<div class="cmp-cards">${list.map(card).join("")}${all}${withDiy ? diyCard : ""}</div>`;
}

// ---------- Compare all ----------
function matrix(view) {
  const rowsFor = view === "app"
    ? groups.map((group) => ({ group, rows: capabilities.filter((cap) => cap.group === group.id).map((cap) => ({ label: cap.label, cap })) }))
    : solutionGroups.map((group) => ({ group, rows: solutions.filter((item) => item.group === group.id).map((item) => ({ label: item.label, cap: capById[item.cap] })) }));
  const cell = (status, note, who) => `<td${who === "scale" ? ' class="cmp-col-scale"' : ""} title="${esc(LABELS[status] + (note ? `: ${note}` : ""))}">${icon(status)}<span class="cmp-sr">${esc(LABELS[status] + (note ? `: ${note}` : ""))}</span></td>`;
  const bodies = rowsFor.filter((entry) => entry.rows.length).map(({ group, rows }) => `<tbody><tr class="cmp-group-row cmp-tone-${group.tone}"><th scope="colgroup" colspan="${competitors.length + 2}"><span>${esc(group.title)}</span></th></tr>${rows.map(({ label, cap }) => `<tr><th scope="row">${esc(label)}</th>${cell(scaleStatus(cap), cap.note, "scale")}${competitors.map((comp) => { const s = compStatus(comp, cap.id); return cell(s.status, s.note); }).join("")}</tr>`).join("")}</tbody>`).join("");
  const header = `<thead><tr><th scope="col">${view === "app" ? "Capability" : "What you need done"}</th><th scope="col" class="cmp-col-scale"><span class="cmp-matrix-head">${scaleLogo(38)}The CRM Platform<small>$99/month</small></span></th>${competitors.map((comp) => `<th scope="col"><a class="cmp-matrix-head" href="/compare/${comp.slug}/">${compLogo(comp, 38)}${esc(comp.name)}<small>${esc(planOf(comp).name)}</small></a></th>`).join("")}</tr></thead>`;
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
      return `<a class="cmp-board-row" href="/compare/${comp.slug}/"><span class="cmp-board-name">${compLogo(comp, 40)}<span><strong>${esc(comp.name)}</strong><small>${esc(plan.name)} · ${c.yes} of ${TOTAL}</small></span></span><span class="cmp-bar-track"><span class="cmp-bar-fill" style="--w:${Math.max(3, (plan.annual / max) * 100)}%"></span></span><span class="cmp-board-cost"><strong>${money(plan.annual)}/yr</strong>${diff > 0 ? `<small>Keep ${money(diff)} with The CRM Platform</small>` : `<small class="is-more">Missing ${missingCaps(comp).length} of ${TOTAL}</small>`}</span></a>`;
    })
  ].join("");
  const totalSave = sorted.filter((comp) => planOf(comp).annual > scale.annual).length;
  const schema = [
    { "@context": "https://schema.org", "@type": "WebPage", name: "Compare The CRM Platform with every all-in-one platform", url: "https://example.com/compare/all/", description: `A side-by-side look at The CRM Platform and ${competitors.map((comp) => comp.name).join(", ")}.`, dateModified: data.checked, isPartOf: { "@type": "WebSite", name: "The CRM Platform", url: "https://example.com/" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Compare", item: "https://example.com/compare/" },
      { "@type": "ListItem", position: 2, name: "Compare all", item: "https://example.com/compare/all/" }
    ] }
  ];
  return head({
    title: "The CRM Platform Against GoHighLevel, ClickFunnels, Kajabi and More | The CRM Platform",
    description: `See The CRM Platform next to ${competitors.map((comp) => comp.name).join(", ")}, with yearly pricing, savings and ${TOTAL} capabilities laid out in one grid.`,
    canonical: "/compare/all/",
    ogTitle: "The CRM Platform against every all-in-one",
    ogDescription: `${competitors.length} platforms and ${TOTAL} capabilities in a single grid, plus the true cost of a year.`,
    image: "/images/social/compare-all.jpg?v=20261107cmp1",
    imageAlt: "The CRM Platform compared with eight marketing platforms in one grid.",
    schema
  }) + `  <main id="main-content">
    <section class="page-hero cmp-hero"><div class="site-wrap">
      <div class="cmp-faceoff" aria-hidden="true">${scaleLogo()}<span class="cmp-vs">vs</span><span class="cmp-card-all-logos" style="max-width:260px;justify-content:center">${competitors.map((comp) => compLogo(comp, 44)).join("")}</span></div>
      <span class="eyebrow">Compare all</span>
      <h1>The CRM Platform against every <span class="cmp-nowrap">all-in-one.</span></h1>
      <p>One grid covers ${competitors.length} platforms and ${TOTAL} capabilities. Check what a year of each actually costs and what you’d still need to buy elsewhere.</p>
      <div class="cmp-hero-stat"><strong>${totalSave} of ${competitors.length}</strong><span>charge more each year than The CRM Platform at $99/month</span></div>
      <div class="button-row"><a class="button" href="${scale.checkout}">Join The CRM Platform for $99/month</a><a class="button button-secondary" href="#matrix">Go to the grid</a></div>
    </div></section>

    <section class="cmp-tabs-section"><div class="site-wrap">${tabs("/compare/all/")}</div></section>

    <section class="section-tight" id="yearly-cost"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">The price</span><h2 class="section-title">The real cost of a year.</h2></div><p>Every platform is shown on the plan used for its own comparison page. Tap one to switch plans and see each row it lacks.</p></div>
      <div class="cmp-board reveal">${board}</div>
    </div></section>

    <section class="section" id="matrix"><div class="site-wrap" data-cmp-scope>
      <div class="cmp-head"><div><span class="eyebrow">Capability by capability</span><h2 class="section-title">All platforms. All capabilities.</h2></div><p>Toggle between apps and solutions. Hover over or tap a mark for its note.</p></div>
      <div class="cmp-controls">
        <div class="cmp-switch" role="group" aria-label="Compare by"><button type="button" data-cmp-view="app" aria-pressed="true">By app</button><button type="button" data-cmp-view="solution" aria-pressed="false">By solution</button></div>
        ${legend()}
      </div>
      <div data-cmp-panel="app">${matrix("app")}</div>
      <div data-cmp-panel="solution" hidden>${matrix("solution")}</div>
    </div></section>

    <section class="section-tight"><div class="site-wrap"><div class="cmp-move reveal">
      <div><span class="eyebrow">Ready to move?</span><h2>Switching is simple. Our AI agents help you make the move.</h2><div class="button-row"><a class="button" href="${scale.checkout}">Join The CRM Platform for $99/month</a><a class="button button-secondary" href="/agent-native/">Meet our AI agents</a></div></div>
      <ol class="cmp-move-steps"><li>Sign up for The CRM Platform</li><li>Tell the AI agents which tools you use now</li><li>They help carry it across</li></ol>
    </div></div></section>

    <section class="section-tight"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">Individually</span><h2 class="section-title">Choose a single platform.</h2></div></div>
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
      <div class="cmp-head"><div><span class="eyebrow">Compare to</span><h2 class="section-title">Choose the platform you’re on now.</h2></div><p>Compare a year of their plan with The CRM Platform at $99/month, see what they lack, and view every capability together.</p></div>
      ${cards(competitors)}
      <p class="cmp-notes" style="border:0;padding-top:16px">*The CRM Platform costs $99 a month with everything included. Competitor prices are taken from their public pricing pages, checked ${esc(checkedLabel)}. Product names and logos are owned by their respective holders and appear only to identify the products compared.</p>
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
      q: "What would it cost to buy every tool on your own?",
      a: `Roughly ${money(diyTotal)} a year for one user, spread across ${diyTools} separate tools billed yearly at the regular price, as checked ${diy.checkedLabel}. The CRM Platform handles the same jobs for $99 a month, so you keep ${money(diyKeep)}.`
    },
    {
      q: "Why call this a low estimate?",
      a: `Each price covers one user on the cheapest plan that gets the job done. Extra seats, contacts and traffic raise many of them. The total also omits ${extras.length} things that The CRM Platform includes: ${listText(extras.map((cap) => `${lc(cap.label)} (${cap.app})`))}.`
    },
    {
      q: "What does The CRM Platform stand in for?",
      a: `${listText(diyToolNames)}. The table matches each one to the app in The CRM Platform that does the same job.`
    },
    {
      q: "Can I bring my work over to The CRM Platform?",
      a: "Yes. Switching is simple, and our AI agents help you make the move."
    }
  ];
}

function diyPage() {
  const faqs = diyFaqs();
  const included = diy.notCounted.filter((item) => !item.onBoth);
  const both = diy.notCounted.filter((item) => item.onBoth).map((item) => capById[item.cap]);
  const schema = [
    { "@context": "https://schema.org", "@type": "WebPage", name: "Build it yourself vs The CRM Platform", url: `https://example.com${DIY_ROUTE}`, description: `The yearly cost for one user of buying a standalone tool for each The CRM Platform app, compared with The CRM Platform at $99 a month.`, dateModified: diy.checked, isPartOf: { "@type": "WebSite", name: "The CRM Platform", url: "https://example.com/" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Compare", item: "https://example.com/compare/" },
      { "@type": "ListItem", position: 2, name: "Build it yourself", item: `https://example.com${DIY_ROUTE}` }
    ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) }
  ];
  const owners = `${listText(diyToolNames)} and their logos are trademarks held by their respective owners`;

  return head({
    title: `Build It Yourself or The CRM Platform: ${diyTools} Tools Run ${money(diyTotal)} a Year | The CRM Platform`,
    description: `Buying a standalone tool for each The CRM Platform app comes to ${money(diyTotal)} a year for one user, while The CRM Platform covers every job for $99 a month. Browse all ${diyTools} tools and prices line by line.`,
    canonical: DIY_ROUTE,
    ogTitle: "Build it yourself vs The CRM Platform",
    ogDescription: `${diyTools} standalone tools add up to ${money(diyTotal)} a year. The CRM Platform costs $99 a month.`,
    image: "/images/social/compare-build-it-yourself.jpg?v=20261107diy1",
    imageAlt: `Buying ${diyTools} separate tools costs ${money(diyTotal)} a year, next to The CRM Platform.`,
    schema
  }) + `  <main id="main-content">
    <section class="page-hero cmp-hero"><div class="site-wrap">
      <div class="cmp-faceoff" aria-hidden="true">${scaleLogo()}<span class="cmp-vs">vs</span><span class="diy-pile"><b>${diyTools}</b>tools</span></div>
      <span class="eyebrow">Build it yourself</span>
      <h1>Buying every tool on your own comes to ${money(diyTotal)} a year.</h1>
      <p>We priced one standalone tool per job that The CRM Platform handles, for a single user on yearly billing. The bill below runs line by line, beside The CRM Platform at $99 a month.</p>
      <div class="cmp-hero-stat"><span>You keep</span><strong>${money(diyKeep)}</strong><span>each year on The CRM Platform at $99/month</span></div>
      <div class="button-row"><a class="button" href="${scale.checkout}">Join The CRM Platform for $99/month</a><a class="button button-secondary" href="#bill">View the full bill</a></div>
    </div></section>

    <section class="cmp-tabs-section"><div class="site-wrap">${tabs(DIY_ROUTE)}</div></section>

    <section class="section-tight" id="bill"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">Itemized bill</span><h2 class="section-title">A separate tool per job.</h2></div><p>Every row sets a The CRM Platform app beside the standalone tool for the same job, priced for one user on yearly billing. A plan that already covers two jobs is counted once.</p></div>
      ${diyTable()}
    </div></section>

    <section class="section-tight" id="total"><div class="site-wrap">
      <div class="diy-total reveal">
        <div class="diy-total-side is-diy"><small>Build it yourself</small><strong>${money(diyTotal)}<span>/year</span></strong><p>${diyTools} tools, ${diyTools} bills, ${diyTools} logins, all priced for one user.</p></div>
        <div class="diy-total-side is-scale"><small>${scaleLogo(26)}The CRM Platform</small><strong>$99<span>/month</span></strong><p>$99/month for all ${scale.apps} apps, with one bill and one login.</p></div>
        <div class="diy-total-keep"><small>You keep</small><strong>${money(diyKeep)}</strong><span>each year on The CRM Platform</span></div>
      </div>
      <div class="diy-fine">
        <div class="diy-fine-card reveal"><h3>Treat this as a low estimate.</h3><p>Each price is for one user, billed yearly at the regular rate, on the cheapest plan that does the job. Adding teammates, contacts or traffic pushes many of these bills up.</p><p>If one plan already handles two jobs, we count it a single time: ${listText(diyRows.filter((row) => row.covered).map((row) => row.once))}.</p></div>
        <div class="diy-fine-card reveal"><h3>The CRM Platform also includes these. None are counted in the total.</h3><ul class="diy-left-out">${included.map((item) => { const cap = capById[item.cap]; return `<li>${icon("yes")}<span><a href="${cap.route}">${esc(cap.app)}</a> · ${esc(item.text)}</span></li>`; }).join("")}</ul><p class="diy-both">Excluded from both sides: ${both.map((cap) => (scaleStatus(cap) === "addon" ? `${cap.app}, a paid add-on` : `the ${cap.app}, which is in preview`)).join(", and ")}.</p></div>
      </div>
    </div></section>

    <section class="section-tight"><div class="site-wrap"><div class="cmp-move reveal">
      <div><span class="eyebrow">A single membership</span><h2>Swap ${diyTools} bills for one.</h2><p>The CRM Platform costs $99 a month. That leaves ${money(diyKeep)} for ads, offers and growth.</p><div class="button-row"><a class="button" href="${scale.checkout}">Join The CRM Platform for $99/month</a><a class="button button-secondary" href="/agent-native/">Meet our AI agents</a></div></div>
      <ol class="cmp-move-steps"><li>Sign up for The CRM Platform</li><li>Have the AI agents help carry your work across</li><li>Drop the tools you don’t need anymore</li></ol>
    </div></div></section>

    <section class="section-tight"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">Questions people ask</span><h2 class="section-title">Questions about doing it yourself.</h2></div></div>
      <div class="cmp-faq">${faqs.map((item) => `<details><summary>${esc(item.q)}</summary><p>${esc(item.a)}</p></details>`).join("")}</div>
    </div></section>

    <section class="section-tight"><div class="site-wrap">
      <div class="cmp-head"><div><span class="eyebrow">More comparisons</span><h2 class="section-title">Or look at an all-in-one.</h2></div></div>
      ${cards(competitors, { withDiy: false })}
      <div class="cmp-notes">
        <p>*The CRM Platform costs $99 a month on a single plan that bundles every app. Any yearly figure shown for it is twelve months at $99.</p>
        <p>Tool prices reflect each company’s public pricing page as of ${esc(diy.checkedLabel)}. They assume one user and yearly billing (twelve monthly payments if no yearly plan exists), at regular prices instead of intro deals, and exclude taxes, card fees and usage charges. A plan that already covers two jobs is counted once. Plan notes refer to the plan listed in each row.</p>
        <p>Every product name, logo and brand belongs to its owner and appears here only to identify what is being compared. ${esc(owners)}. The CRM Platform has no affiliation with, sponsorship from, or endorsement by any of them.</p>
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
    return `<a class="hc-row" href="/compare/${comp.slug}/"><span class="hc-name"><span class="hc-logo"><img src="${comp.logo}" alt="" width="256" height="256" loading="lazy" decoding="async"></span><span><strong>${esc(comp.name)}</strong><small>${esc(plan.name)} · ${yes} of ${TOTAL}</small></span></span><span class="hc-meter" aria-hidden="true"><i style="--w:${(yes / TOTAL) * 100}%"></i></span><span class="hc-cost"><strong>${money(plan.annual)}/yr</strong>${diff > 0 ? `<small>Keep ${money(diff)} with The CRM Platform</small>` : `<small class="is-more">${money(trueBill)}+/yr once you add the tools it lacks</small>`}</span></a>`;
  };
  const best = Math.max(...competitors.map((comp) => counts(comp).yes));
  const note = hub
    ? `Each bar shows how many of the ${TOTAL} capabilities a plan includes. For a plan priced below The CRM Platform, we also show its bill after adding separate tools for the jobs it skips. Prices and sources appear in the notes below.`
    : `Each bar shows how many of the ${TOTAL} capabilities a plan includes. For a plan priced below The CRM Platform, we also show its bill after adding separate tools for the jobs it skips. *The CRM Platform costs $99 a month. Competitor prices are taken from their public pricing pages, checked ${esc(checkedLabel)}. Names and logos belong to their owners and appear only to identify the compared products.`;
  return `<section class="hc-section${hub ? " hc-section--hub" : ""}" id="compare-platforms" aria-labelledby="hc-compare-title"><div class="site-wrap">
      <div class="hc-head reveal"><div><span class="eyebrow">Compare</span><h2 id="hc-compare-title">Offers more.<br> Costs less.</h2></div><p>For $99 a month, The CRM Platform includes all ${TOTAL} capabilities we compared. Not one of these ${competitors.length} all-in-ones offers more than ${best}. Even the cheapest cost more once you add the tools they omit.</p></div>
      <div class="hc-board reveal">
        <div class="hc-row is-scale"><span class="hc-name"><span class="hc-logo"><img src="/images/logo/logo.svg" alt="The CRM Platform" width="64" height="64"></span><span><strong>The CRM Platform</strong><small>$99/month · all ${TOTAL} of ${TOTAL}</small></span></span><span class="hc-meter" aria-hidden="true"><i style="--w:100%"></i></span><span class="hc-cost"><strong>$99/mo</strong><small>$99/month</small></span></div>
        ${sorted.map(row).join("\n        ")}
      </div>
      <div class="hc-foot reveal"><a class="button" href="/compare/all/">See every plan in one view</a><p>${note}</p></div>
    </div></section>`;
}

function aloneSection() {
  const top = byCost.slice(0, 6);
  return `<section class="hc-alone" id="go-it-alone" aria-labelledby="hc-alone-title"><div class="site-wrap"><div class="hc-alone-panel reveal">
      <div class="hc-alone-copy">
        <span class="eyebrow">Considering a DIY stack?</span>
        <h2 id="hc-alone-title">Run the numbers first: ${money(diyTotal)} a year.</h2>
        <p>Pick up a separate tool for every job The CRM Platform handles and you’re paying for ${diyTools} subscriptions and managing ${diyTools} logins. For a single user that totals ${money(diyTotal)} a year. The CRM Platform covers all of those jobs for ${money(scale.annual)}, which leaves ${money(diyKeep)} for ads, offers and growth.</p>
        <div class="button-row"><a class="button" href="${DIY_ROUTE}">View the full bill</a><a class="button button-secondary" href="${scale.checkout}">Join The CRM Platform for $99/month</a></div>
      </div>
      <div class="hc-receipt" role="group" aria-label="Your do-it-yourself bill">
        <small class="hc-receipt-title">Your do-it-yourself bill</small>
        <ul>${top.map((item) => `<li><span>${esc(item.tool)} ${esc(item.plan)}</span><b>${money(item.annual)}</b></li>`).join("")}</ul>
        <p class="hc-receipt-more">+ ${diyTools - top.length} other tools</p>
        <div class="hc-receipt-total"><span>One-user total</span><strong>${money(diyTotal)}/yr</strong></div>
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
