#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { products, featurePages } = require("../js/site-data.js");
const { groups, solutions } = require("./solution-content.js");

const root = path.resolve(__dirname, "..");
const shellVersion = "20261127wlpop1";
const navigationVersion = "20261127wlpop1";
const solutionVersion = "20260928sync1";
const socialVersion = "20260726og1";
const productBySlug = new Map([...products, ...featurePages].map((product) => [product.slug, product]));
const solutionBySlug = new Map(solutions.map((solution) => [solution.slug, solution]));

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function routeFor(slug) {
  return `/solutions/${slug}/`;
}

function documentShell({ title, description, route, schema, main }) {
  const imageUrl = `https://example.com/images/social/products.jpg?v=${socialVersion}`;
  const imageAlt = `Branded The CRM Platform page preview for ${title.replace(/[.!?]+$/, "")}.`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="https://example.com${route}">
  <link rel="icon" type="image/svg+xml" href="/images/logo/mark.svg?v=20260721mark1">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="The CRM Platform">
  <meta property="og:locale" content="en_US">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="https://example.com${route}">
  <meta property="og:image" content="${imageUrl}">
  <meta property="og:image:secure_url" content="${imageUrl}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${imageUrl}">
  <meta name="twitter:image:alt" content="${esc(imageAlt)}">
  <link rel="preload" href="/fonts/geist-sans-variable.woff2?v=20260721h" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/flagship.css?v=${shellVersion}">
  <link rel="stylesheet" href="/css/solution-pages.css?v=${solutionVersion}">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body data-footer-cta="false">
  <header id="site-header"></header>
  <noscript><div class="static-discovery-shell"><nav aria-label="Primary navigation"><a href="/">Home</a><a href="/products/">Products</a><a href="/solutions/">Solutions</a><a href="/feature-atlas/">Feature Atlas</a><a href="/compare/">Compare</a><a href="/pricing/">Pricing</a><a href="/about/">About</a></nav><nav aria-label="Company and legal"><a href="/articles/">Articles</a><a href="#">Terms</a><a href="#">Privacy</a></nav></div></noscript>
  <main id="main-content">${main}</main>
  <footer id="site-footer"></footer>
  <script defer src="/js/site-data.js?v=20261123pay1"></script>
  <script defer src="/js/flagship.js?v=${navigationVersion}"></script>
</body>
</html>
`;
}

function audienceLink(solution) {
  const group = groups.find((item) => item.id === solution.group);
  return `<a class="solution-audience-card" href="${routeFor(solution.slug)}"><small>${esc(group.name)}</small><h3>${esc(solution.name)}</h3><p>${esc(solution.description)}</p><span>View the apps and workflow →</span></a>`;
}

function audienceName(solution) {
  if (/^(AI|B2B|SaaS|YouTube)/.test(solution.name)) return solution.name;
  return `${solution.name.charAt(0).toLowerCase()}${solution.name.slice(1)}`;
}

function metadataDescription(solution) {
  const jobs = solution.apps.slice(0, 3).map(([, role]) => role.toLowerCase());
  const work = `${jobs.slice(0, -1).join(", ")}, and ${jobs.at(-1)}`;
  return `The CRM Platform gives ${audienceName(solution)} AI marketing tools to ${work}, all from a single platform.`;
}

function renderHub() {
  const groupSections = groups.map((group, index) => {
    const cards = group.solutions.map((slug) => audienceLink(solutionBySlug.get(slug))).join("");
    return `<section class="solution-family solution-tone-${group.tone} reveal"><div class="solution-family-head"><span>${String(index + 1).padStart(2, "0")}</span><div><small>${esc(group.name)}</small><h2>${esc(group.helper)}</h2></div></div><div class="solution-audience-grid">${cards}</div></section>`;
  }).join("");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "CollectionPage",
      name: "The CRM Platform solutions by audience",
      url: "https://example.com/solutions/",
      description: "Browse The CRM Platform AI marketing apps by business type, covering campaigns, pages, creative, sales, courses, and operations.",
      isPartOf: { "@id": "https://example.com/#website" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: solutions.map((solution, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: solution.name,
          url: `https://example.com${routeFor(solution.slug)}`
        }))
      }
    }, {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://example.com/" },
        { "@type": "ListItem", position: 2, name: "Solutions", item: "https://example.com/solutions/" }
      ]
    }]
  };

  const main = `
    <section class="solution-hub-hero">
      <div class="site-wrap solution-hub-hero-grid">
        <div class="reveal"><span class="eyebrow">AI marketing software for every business</span><h1>Match the apps to how you sell.</h1><p><strong>The CRM Platform is a single AI-powered marketing suite.</strong> Choose the business that looks most like yours, and we will point you to the apps for campaigns, pages, creative, sales, courses, customer service, and operations.</p><div class="button-row"><a class="button" href="#audiences">Find my business</a><a class="button button-secondary" href="/products/">Browse all 30 apps</a></div></div>
        <div class="audience-map reveal" role="img" aria-label="Audience map showing experts, commerce businesses, creators, organizations, and specialist niches around The CRM Platform"><span class="audience-map-core">The CRM Platform<small>Choose your business.<br>Get your apps.</small></span><i class="map-experts">Experts</i><i class="map-commerce">Commerce</i><i class="map-creators">Creators</i><i class="map-orgs">Organizations</i><i class="map-niches">Niches</i></div>
      </div>
    </section>
    <section class="solution-hub-intro"><div class="site-wrap"><span class="section-kicker">Pick the closest match</span><h2 class="section-title">Begin with what you already do.</h2><p class="section-lede">Open your business type for six recommended apps, what each one handles, and the quickest route to running everything on The CRM Platform.</p></div></section>
    <section class="solution-family-list" id="audiences"><div class="site-wrap">${groupSections}</div></section>
    <section class="solution-compatibility"><div class="site-wrap solution-compatibility-panel reveal"><div><span class="eyebrow">One platform</span><h2>All of your work lives in The CRM Platform.</h2><p>CRM, funnels, email, checkout, courses, and the agents behind them, under one login and one membership.</p></div><div class="button-row"><a class="button" href="/products/">Browse every app</a><a class="button button-secondary" href="/pricing/">See pricing</a></div></div></section>
  `;

  return documentShell({
    title: "AI Marketing Software for Every Business Type | The CRM Platform",
    description: "Discover The CRM Platform AI marketing apps for your business, with workflows for campaigns, pages, creative, sales, courses, support, and operations.",
    route: "/solutions/",
    schema,
    main
  });
}

function renderProductCard([slug, role]) {
  const product = productBySlug.get(slug);
  if (!product) throw new Error(`Unknown solution product slug: ${slug}`);
  return `<a class="solution-app-card" href="${product.route}"><span class="solution-app-mark" aria-hidden="true">${esc(product.name.split(/\s|\./).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase())}</span><small>Use it for ${esc(role.toLowerCase())}</small><h3>${esc(product.name)}</h3><p>${esc(product.description)}</p><em>Learn what ${esc(product.name)} does →</em></a>`;
}

function renderSolutionPage(solution) {
  const group = groups.find((item) => item.id === solution.group);
  const related = group.solutions.filter((slug) => slug !== solution.slug).map((slug) => solutionBySlug.get(slug));
  const apps = solution.apps.map(renderProductCard).join("");
  const sceneApps = solution.apps.map(([slug, role], index) => {
    const product = productBySlug.get(slug);
    return `<span style="--scene-order:${index}"><b>${esc(product.name)}</b><small>${esc(role)}</small></span>`;
  }).join("");
  const pains = solution.pains.map(([title, copy], index) => `<article><span>0${index + 1}</span><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`).join("");
  const outcomes = solution.outcomes.map(([title, copy]) => `<article><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`).join("");
  const flow = solution.flow.map(([title, copy], index) => `<article><span>0${index + 1}</span><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`).join("");
  const faqs = solution.faqs.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join("");
  const relatedMarkup = related.map(audienceLink).join("");
  const route = routeFor(solution.slug);
  const title = `${solution.name}: AI Marketing Tools | The CRM Platform`;
  const description = metadataDescription(solution);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "WebPage",
      name: title,
      url: `https://example.com${route}`,
      description,
      audience: { "@type": "Audience", audienceType: solution.name },
      isPartOf: { "@id": "https://example.com/#website" }
    }, {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://example.com/" },
        { "@type": "ListItem", position: 2, name: "Solutions", item: "https://example.com/solutions/" },
        { "@type": "ListItem", position: 3, name: solution.name, item: `https://example.com${route}` }
      ]
    }, {
      "@type": "FAQPage",
      mainEntity: solution.faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer }
      }))
    }]
  };

  const main = `
    <section class="solution-page-hero solution-tone-${solution.tone}">
      <div class="site-wrap solution-page-hero-grid">
        <div class="reveal"><a class="solution-back" href="/solutions/">← Back to all solutions</a><span class="eyebrow">${esc(solution.eyebrow)}</span><h1>${esc(solution.headline)}</h1><p class="solution-hero-primary-answer"><strong>The CRM Platform is one AI-powered marketing suite built for ${esc(audienceName(solution))}.</strong> ${esc(solution.description)}</p><p class="solution-hero-support">${esc(solution.heroSupport)}</p><div class="button-row solution-hero-actions"><a class="button" href="/pricing/">Get started</a><a class="button button-secondary" href="#app-stack">View my six-app stack</a></div></div>
        <div class="solution-stack-scene reveal" aria-label="The recommended The CRM Platform app stack for ${esc(solution.name)}"><div class="scene-heading"><small>Your stack on The CRM Platform</small><strong>${esc(solution.name)}</strong></div><div class="scene-apps">${sceneApps}</div><div class="scene-status"><i></i> Campaigns keeps the launch coordinated</div></div>
      </div>
    </section>
    <section class="solution-pain-section"><div class="site-wrap"><div class="solution-section-heading reveal"><span class="eyebrow">The price of a disconnected stack</span><h2>${esc(solution.problemHeading)}</h2><p>${esc(solution.problemIntro)}</p></div><div class="solution-pain-grid reveal">${pains}</div></div></section>
    <section class="solution-flow-section solution-tone-${solution.tone}"><div class="site-wrap"><div class="solution-section-heading reveal"><span class="eyebrow">How the work moves</span><h2>${esc(solution.flowHeading)}</h2><p>${esc(solution.flowIntro)}</p></div><div class="solution-flow-grid reveal">${flow}</div></div></section>
    <section class="solution-app-section" id="app-stack"><div class="site-wrap"><div class="solution-section-heading reveal"><span class="eyebrow">Your app stack</span><h2>${esc(solution.stackHeading)}</h2><p>${esc(solution.stackIntro)}</p></div><div class="solution-app-grid reveal">${apps}</div></div></section>
    <section class="solution-outcome-section solution-tone-${solution.tone}"><div class="site-wrap"><div class="solution-section-heading reveal"><span class="eyebrow">What you get</span><h2>${esc(solution.closing)}</h2></div><div class="solution-outcome-grid reveal">${outcomes}</div></div></section>
    <section class="solution-crm-strip"><div class="site-wrap"><div class="solution-crm-panel reveal"><div><span class="eyebrow">One platform</span><h2>${esc(solution.crmHeading)}</h2><p>${esc(solution.crmCopy)}</p></div><div class="button-row"><a class="button" href="/products/">Browse every app</a><a class="button button-secondary" href="#app-stack">Look over the app stack</a></div></div></div></section>
    <section class="solution-plan-strip"><div class="site-wrap solution-plan-panel reveal"><div><span class="eyebrow">Start with what helps most</span><h2>${esc(solution.planHeading)}</h2><p>${esc(solution.planCopy)}</p></div><a class="button" href="/pricing/">Get started →</a></div></section>
    <section class="solution-faq"><div class="site-wrap"><div class="solution-section-heading reveal"><span class="eyebrow">Clear answers up front</span><h2>Before you begin, know this.</h2></div><div class="solution-faq-list reveal">${faqs}</div></div></section>
    <section class="solution-related"><div class="site-wrap"><div class="solution-section-heading reveal"><span class="eyebrow">Also in ${esc(group.name)}</span><h2>${esc(solution.relatedHeading)}</h2></div><div class="solution-related-grid reveal">${relatedMarkup}</div></div></section>
    <section class="solution-final"><div class="site-wrap"><div class="solution-final-panel reveal"><span class="eyebrow">${esc(solution.eyebrow)}</span><h2>${esc(solution.closing)}</h2><p>${esc(solution.closingCopy)}</p><div class="button-row"><a class="button" href="/pricing/">Get started</a><a class="button button-secondary" href="/products/">Explore apps</a></div></div></div></section>
  `;

  return documentShell({ title, description, route, schema, main });
}

fs.mkdirSync(path.join(root, "solutions"), { recursive: true });
fs.writeFileSync(path.join(root, "solutions", "index.html"), renderHub());

for (const solution of solutions) {
  const directory = path.join(root, "solutions", solution.slug);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, "index.html"), renderSolutionPage(solution));
}

console.log(`Generated the solutions hub and ${solutions.length} audience solution pages.`);
