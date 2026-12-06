#!/usr/bin/env node

const fs = require("node:fs");
const path = require("node:path");
const { products, featurePages, routes: routeRegistry, catalogFacts } = require("../js/site-data.js");
const { solutions } = require("./solution-content.js");

const root = path.resolve(__dirname, "..");
const permanentPages = routeRegistry.public;

const productRoutes = [...new Set(
  products
    .filter((product) => product.status === "available" && product.route)
    .map((product) => product.route.split("#")[0])
)];

const featureRoutes = featurePages.map((feature) => feature.route);

const solutionRoutes = solutions.map((solution) => `/solutions/${solution.slug}/`);

// Feature Atlas routes come from scripts/build-feature-atlas.mjs (fixture maps excluded).
const atlasRoutesFile = path.join(root, "feature-atlas", "routes.json");
const atlasRoutes = fs.existsSync(atlasRoutesFile) ? JSON.parse(fs.readFileSync(atlasRoutesFile, "utf8")).routes : [];

// Video Library routes come from scripts/build-video-library.mjs (unpublished videos excluded).
const videoRoutesFile = path.join(root, "videos", "routes.json");
const videoRoutes = fs.existsSync(videoRoutesFile) ? JSON.parse(fs.readFileSync(videoRoutesFile, "utf8")).routes : [];

// Competitor compare routes come from scripts/build-compare-pages.js.
const compareRoutesFile = path.join(root, "compare", "routes.json");
const compareRoutes = fs.existsSync(compareRoutesFile) ? JSON.parse(fs.readFileSync(compareRoutesFile, "utf8")).routes : [];

const publicRoutes = [...permanentPages.flatMap((route) => (route === "/compare/" ? [route, ...compareRoutes] : [route])), routeRegistry.productChooser.route, ...solutionRoutes, ...productRoutes, ...featureRoutes, ...videoRoutes, ...atlasRoutes]
  .filter((route, index, routes) => routes.indexOf(route) === index);
const verifiedDate = catalogFacts.lastVerified;

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicRoutes.map((route) => [
    "  <url>",
    `    <loc>https://example.com${route}</loc>`,
    "  </url>"
  ].join("\n")),
  "</urlset>",
  ""
].join("\n");

const productLinks = products
  .filter((product) => product.status === "available" && product.route)
  .filter((product, index, list) => list.findIndex((item) => item.route.split("#")[0] === product.route.split("#")[0]) === index)
  .map((product) => `- [${product.name}](https://example.com${product.route.split("#")[0]}): ${product.description}`)
  .join("\n");

const solutionLinks = solutions
  .map((solution) => `- [${solution.name}](https://example.com/solutions/${solution.slug}/): ${solution.description}`)
  .join("\n");

const featureLinks = featurePages
  .map((feature) => {
    const parent = products.find((product) => product.slug === feature.parentSlug);
    return `- [${feature.name}](https://example.com${feature.route}): A feature inside ${parent.name}. ${feature.description}`;
  })
  .join("\n");

const atlasRegistryFile = path.join(root, "feature-atlas", "registry.json");
const atlasRegistry = fs.existsSync(atlasRegistryFile) ? JSON.parse(fs.readFileSync(atlasRegistryFile, "utf8")) : null;
const atlasApps = atlasRegistry ? atlasRegistry.apps : null;
// The Atlas line takes its app count from the Atlas registry, like the generated Atlas pages.
// registry.platform entries (the Plugin Store and Developer Platform) get Atlas links but are not apps.
const atlasAppCount = atlasApps ? atlasApps.length : catalogFacts.listedTotal;
const atlasLinks = atlasApps
  ? [...atlasApps, ...(atlasRegistry.platform || [])]
    .map((app) => `- [${app.name} features](https://example.com/feature-atlas/${app.slug}/): Every ${app.name} feature, mapped from what it does to where it takes you.`)
    .join("\n")
  : "- [Feature Atlas](https://example.com/feature-atlas/)";

const llms = `# The CRM Platform

> The CRM Platform is the all-in AI-powered marketing suite for campaigns, pages, content, courses, commerce, leads, client delivery, and operations. Campaigns is the flagship campaign operating system, and The CRM Platform is the agent-native all-in-one platform that replaces the separate CRM, funnel, email, checkout, and course tools.

Use these indexable pages as the official public source map.

Last verified: ${verifiedDate}.

${catalogFacts.exactCountSentence}

## Start here
- [Homepage](https://example.com/): Platform overview, application categories, Campaigns flagship demonstration, compatibility positioning, and the public plan.
- [Products](https://example.com/products/): Filter the active product catalog by outcome and availability.
- [Feature Atlas](https://example.com/feature-atlas/): Searchable map of every feature in all ${atlasAppCount} The CRM Platform apps. Each feature page explains what it does, why it is better than the usual way, what it gets you, and where to find it inside the app.
- [Video Library](https://example.com/videos/): Short product videos, about two minutes each, for The CRM Platform overview, every app, and the built-in features. One page per video.
- [Solutions](https://example.com/solutions/): Audience-specific application stacks for 18 business types and niches.
- [Pricing](https://example.com/pricing/): The single The CRM Platform plan at $99 a month, with every app and feature included.
- [Integrations & Automations](https://example.com/integrations-and-automations/): How The CRM Platform connects with Zapier, Make.com, n8n, Composio, webhooks, and a REST API, including the ten The CRM Platform apps available in Zapier.
- [Smart Forms](https://example.com/features/smart-forms/): Multi-step intake, registration, application, and service-request forms with response views and follow-up workflows.
- [Video Editor](https://example.com/video-editor/): A desktop app where the AI agent you already use produces sales videos, demos, 3D, cartoons, clips, Shorts, and short-form social videos from a written description. Part of the $99 plan.
- [Mail Reply](https://example.com/mail-reply/): Instagram and Facebook comment-to-DM, Story reply, and Messenger automation built inside Mail, with follow-gates, tracked link buttons, and 1-click Smart Form lead capture. Part of the $99 plan.
- [Screencast Producer](https://example.com/screencast-producer/): A desktop recording studio for Mac and Windows that shows camera, microphone, screens, and computer audio together, records in scenes with a teleprompter, and keeps every take in a project. Part of the $99 plan.
- [Tube Hero](https://example.com/tube-hero/): A desktop app for Mac, Windows, and Linux where the AI agent you already use turns a topic into a long-form YouTube video. You approve the plan, the script, and the storyboard. Part of the $99 plan.
- [Team & Workspaces](https://example.com/team-and-workspaces/): Owners invite up to 15 teammates into selected apps with their own logins, while billing, money, and ownership stay with the owner.
- [Plugin Store](https://example.com/plugins/): In preview. Where members add plugins, built and hosted by outside developers, to 16 The CRM Platform apps, with permissions shown before install, approvals for consequential actions, and instant uninstall. No plugins are listed yet.
- [Plugin Store for Developers](https://example.com/plugins/developers/): The Developer Platform and platform SDK for building plugins across 16 apps, 253 actions, and 106 events. Free plugins are free to list, paid plugins carry a 30% platform fee, and developer access is by invitation for now.
- [Compare](https://example.com/compare/): The CRM Platform compared with GoHighLevel, ClickFunnels, Kartra, SamCart, ThriveCart, Kajabi, Keap, and Systeme.io on price and 45 capabilities, plus an editable stack calculator.\n- [Compare all side by side](https://example.com/compare/all/): Every compared platform and capability in one grid.\n- [Build it yourself](https://example.com/compare/build-it-yourself/): What a separate tool for every The CRM Platform app costs a year for one user, line by line, next to The CRM Platform at $99 a month.
- [About](https://example.com/about/): Company information for The CRM Platform and [Company Name].

## Products
${productLinks}

## Feature Atlas
${atlasLinks}

## Featured capabilities
${featureLinks}

## Solutions by audience
${solutionLinks}

## Articles
- [Articles](https://example.com/articles/): Practical guides to connected AI workflows and adoption.
- [Winning With AI starts with a business operating system](https://example.com/articles/winning-with-ai-business-operating-system/)
- [Build a connected AI marketing workflow](https://example.com/articles/ai-tool-sprawl-connected-marketing-workflow/)
- [Winning With AI across a modern marketing team](https://example.com/articles/winning-with-ai-modern-marketing-team/)
- [A 90-day AI adoption roadmap for small business](https://example.com/articles/90-day-ai-adoption-roadmap-small-business/)

## Company and support
- [About](https://example.com/about/): Company information and the official contact address.
- [Brand kit](https://example.com/brand-kit/): Approved The CRM Platform names, marks, colors, and usage guidance.

## Optional
- [XML sitemap](https://example.com/sitemap.xml)
- [Robots policy](https://example.com/robots.txt)
`;

fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(root, "llms.txt"), llms);

console.log(`Wrote ${publicRoutes.length} public sitemap routes, ${productRoutes.length} canonical product routes, ${featureRoutes.length} feature routes, ${videoRoutes.length} Video Library routes, and ${atlasRoutes.length} Feature Atlas routes.`);
