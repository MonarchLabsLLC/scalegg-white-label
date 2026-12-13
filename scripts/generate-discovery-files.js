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
- [Video Studio](https://example.com/video-studio/): The four-app desktop video production suite inside The CRM Platform (Video Editor v1.0.40, AI Editor v1.0.40, Tube Hero v1.0.22, and Screencast Producer v1.3.2) sharing one login, Alibaba HappyWan (up to 45s) and Google Nano Banana 3 AI video and stills engines, non-destructive AI reshooting and timeline editing, the Hallmark 9:16 Shorts Design System (5 Theme Looks + 17 vertical blocks), on-device voice-follow teleprompter, and one-click Open in FilmCraft handoff. Part of the $99 plan.
- [Video Editor](https://example.com/video-editor/): Part of Video Studio (v1.0.40). A desktop app that makes any video you can describe: 15 formats, 11 Viral Video formats, 37 3D looks, the Hallmark 9:16 Shorts Design System (5 Theme Looks + Use My Brand Guide, 17 reusable vertical motion blocks, optional Line-by-Line Beat Planner, and automatic Micro SFX Cue Sheet), Brand Knowledge documents, Google Nano Banana 3 stills (~$0.05 1K), and 4-model Order 1-4 AI video auto-fallback led by Alibaba HappyWan (default #1: up to 45s single-pass, 70 reference inputs, native audio), Gemini Omni 1.2 Flash, Kling 4.0, and Seedance 2.5 (4K). Part of the $99 plan.
- [AI Editor](https://example.com/ai-editor/): Part of Video Studio (v1.0.40). The AI Editing Room with HappyWan Edit Video (default, up to 45s continuous editing), Kling 4.0 V2V Edit, and Kling O3 Pro Edit on a real non-destructive multi-layer AI video timeline (Cut Here ranges, stacked layers, v1, v2, and v3 version compare, live Before/After Split Compare, ~$0.05 Google Nano Banana 3 preview stills first) for 10 cinema relighting presets, 31 clean empty HD premade locations with instant HD preview modal on every preset card, outfit swap, 12 camera angles + 3 shot sizes, 9 AI camera moves, and Edit with prompt native binary brush masking. Part of the $99 plan.
- [Mail Reply](https://example.com/mail-reply/): Instagram and Facebook comment-to-DM, Story reply, and Messenger automation built inside Mail, with follow-gates, tracked link buttons, and 1-click Smart Form lead capture. Part of the $99 plan.
- [Screencast Producer](https://example.com/screencast-producer/): Part of Video Studio (v1.3.2). A desktop recording and native timeline studio with 16 live Screen + Camera PiP layouts, an on-device voice-follow teleprompter (zero API key), multi-track timeline editor with automatic screen zoom keyframes, AI Eye Contact and studio voice cleanup, one-click Make Hallmark Short handoff into Video Editor, and a 21-tool local MCP server. Part of the $99 plan.
- [Tube Hero](https://example.com/tube-hero/): Part of Video Studio (v1.0.22). A complete YouTube studio desktop app for Mac, Windows, and Linux with 4 ways to start (Reverse Engineer, Start from Audio/Video with dynamic talking-head framing, Guided Wizard, and Free Flow), 20 built-in Design Systems (including Hallmark 9:16 Shorts as Design #20), 98 Motion Graphic Blocks (including 17 vertical Hallmark blocks), Alibaba HappyWan default AI clips and 31-Location Studio Makeover (up to 45s) with instant HD preset previews, Google Nano Banana 3 stills and thumbnails (~$0.05 preview stills), and one-click Open in FilmCraft. Part of the $99 plan.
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
