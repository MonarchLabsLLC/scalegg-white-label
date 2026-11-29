# The CRM Platform — White-Label Marketing Site

A complete, static marketing website for your white-label edition of the platform:
a homepage, a page for every app, the Feature Atlas (2,900+ feature pages), comparison
pages, solution pages, articles, a video library, and a one-plan pricing → checkout →
thank-you flow.

It ships with the neutral placeholder brand **"The CRM Platform"**. You (or your coding
agent) rebrand it with the onboarding quiz below.

> **License:** proprietary, not open source. Only current, active, paying white-label
> customers of Monarch Labs may use these pages. See [LICENSE](LICENSE).

---

## 1. Install and run locally

You only need [Node.js](https://nodejs.org) 18+ (for the build scripts) and any static
file server. There is nothing to install with npm.

```bash
git clone https://github.com/MonarchLabsLLC/scalegg-white-label.git
cd scalegg-white-label
npm start
# open http://localhost:4321
```

`npm start` runs `npx --yes serve@14 -l 4321 .`. If port 4321 is already used by
another app, `serve` picks a different port and prints it on the
"Accepting connections at …" line; open that address instead. A blank page usually means
another app owns that port, or the server was started outside the repo folder.

No Node? `python3 -m http.server 4321` works too.

Serve from the folder root: links are root-relative (`/pricing/`, `/mail/` …).

### Rebuild generated pages

After you rename apps or change app copy, rebuild the generated parts:

```bash
node scripts/build-feature-atlas.mjs        # Feature Atlas + sitemap.xml + llms.txt
node scripts/build-compare-pages.js         # /compare/*
node scripts/generate-solution-pages.js     # /solutions/*
node scripts/build-video-library.mjs        # /videos/*
```

### Deploy

It is plain static HTML. Upload the folder to any static host (Netlify, Vercel,
Cloudflare Pages, S3 + CloudFront, Nginx). Then search-and-replace `https://example.com`
with your real domain (canonical URLs, sitemap, Open Graph tags).

---

## 2. Where things live

| What | Where |
| --- | --- |
| Header, nav, mega menu, footer | `js/flagship.js` (renders) + `js/site-data.js` (data: products, nav groups, footer links) |
| App list, names, taglines, categories | `js/site-data.js` → `products`, `featurePages`, `navigation` |
| One page per app | `/<app-slug>/index.html` (e.g. `mail/index.html`, `pay/index.html`) |
| Feature Atlas source | `feature-atlas/registry.json` (apps) + `feature-atlas/data/<slug>.json` (features). Never hand-edit the generated HTML. |
| Pricing / checkout / thank-you | `pricing/index.html`, `checkout/index.html`, `checkout/thank-you/index.html`, styles in `css/wl-commerce.css` |
| Logo and favicon | `images/logo/logo.svg`, `logo-white.svg`, `mark.svg`, `favicon.svg` |
| Design system | `DESIGN.md` (colors, type, spacing, components) + `css/flagship.css` tokens |
| Videos | `media/`, `videos/` (library data: `videos/library.json`) |

### Current app names and URLs

| App | URL | | App | URL |
| --- | --- | --- | --- | --- |
| Pay | `/pay/` | | Calendar | `/calendar/` |
| Mail | `/mail/` | | Invoices | `/invoices/` |
| Pages | `/pages/` | | Documents | `/documents/` |
| Courses | `/courses/` | | Studio | `/studio/` |
| Campaigns | `/campaigns/` | | Images | `/images/` |
| Ads | `/ads/` | | Brands | `/brands/` |
| Store | `/store/` | | GPTs | `/gpts/` |
| Blog | `/blog/` | | High Ticket Offers | `/high-ticket-offers/` |
| Video | `/video/` | | Terms Docs | `/terms-docs/` |
| Webinar | `/webinar/` | | Quiz | `/quiz/` |
| Local SEO | `/local-seo/` | | Funnel Mapping | `/funnel-mapping/` |
| LeadFinder | `/leadfinder/` | | Affiliate Pages | `/affiliate-pages/` |
| Outreach Agent | `/outreach-agent/` | | Testing | `/testing/` |
| CRM | `/crm/` | | ChatAgent | `/chatagent/` |
| Sales Suite (LeadFinder + Outreach Agent + CRM) | `/sales-suite/` | | HelpDesk | `/helpdesk/` |
| Forms | `/forms/` | | Projects | `/projects/` |
| Smart Forms | `/features/smart-forms/` | | Apps | `/apps/` |
| Automations | `/automations/` | | Sequences | `/sequences/` |
| Proof Widget | `/proof-widget/` | | Ideal Client Profile | `/ideal-client-profile/` |

---

## 3. Use it with a coding agent

This repo is built to be customized by an AI coding agent (Claude Code, Codex, Cursor …).

1. Open the repo folder in your agent.
2. Paste this prompt:

   > Read README.md and DESIGN.md in this repo. Then run the **Onboarding quiz** in
   > section 4 with me, one question at a time. Save my answers to `BRAND.md`. When the
   > quiz is done, show me a plan, then apply it, working through the **Customization
   > checklist** in section 5. Rebuild the generated pages, run the site locally, and
   > give me the URL to review.

3. Answer the questions. The agent does the edits.

### Rules for the agent

- Platform name and app names must be changed **everywhere**: visible copy, `<title>`,
  meta/Open Graph tags, JSON-LD, alt text, `js/site-data.js`, `feature-atlas/registry.json`
  and `feature-atlas/data/*.json`. Grep for the old name afterwards; zero hits.
- Renaming an app's URL means: rename its folder, update every `href`, `site-data.js`
  `route`, the Feature Atlas registry `slug`/`route` and its data file name, then rebuild
  the Atlas. Keep URLs lowercase and hyphenated (`/email-marketing/`); display names use spaces.
- Never hand-edit generated files (`feature-atlas/**/index.html`, `sitemap.xml`, `llms.txt`,
  `compare/*`, `solutions/*`). Edit their sources and rebuild.
- Never commit secrets, API keys, or `.env` files.
- Leave the login links (`/login/`, `https://app.example.com`) for the platform team
  unless told otherwise.
- After changes, serve the site and click through: home, one app page, Feature Atlas,
  pricing → checkout → thank-you, on desktop and at 390px wide.

---

## 4. Onboarding quiz (the agent asks these)

Ask one at a time. Offer the default in brackets. Record answers in `BRAND.md`.

**Brand**
1. What is your platform's brand name? [The CRM Platform]
2. Short tagline for the homepage hero? [keep current]
3. Your domain (for canonical URLs, sitemap, social tags)? [example.com]
4. Company legal name and owner/founder name? (shown on About, footer, license notices)
5. Support email and support/help-desk URL? [`#` placeholders]
6. URLs for your Privacy Policy, Terms of Service and Cookie Policy? [`#` placeholders]
7. Social profile links (X, Facebook, Instagram, YouTube, LinkedIn)? [hide]

**App names** — read the table in section 2 aloud, then for each app ask:
8. Are you happy with the name **Pay** (`/pay/`), or rename it? … repeat for every app
   (Mail, Pages, Courses, Campaigns, Ads, Store, Blog, Video, Webinar, Local SEO,
   LeadFinder, Outreach Agent, CRM, Sales Suite, Calendar, Invoices, Documents, Studio,
   Images, Brands, GPTs, High Ticket Offers, Terms Docs, Quiz, Funnel Mapping,
   Affiliate Pages, Testing, ChatAgent, HelpDesk, Projects, Apps, Forms, Smart Forms,
   Automations, Sequences, Proof Widget, Ideal Client Profile).
   Tip: offer "keep all" first so they can skip the list.
9. Should any app be hidden from the site entirely?

**Design**
10. Keep the current design system (DESIGN.md: black-and-white editorial with pastel
    color blocks), adjust colors/fonts, or upload your own `DESIGN.md`?
    - If they upload one: replace `DESIGN.md`, then map its tokens onto the CSS custom
      properties in `css/flagship.css` (`--ink`, `--paper`, `--lime`, `--lilac`, `--cream`,
      `--coral`, `--mint`, …) and fonts in `fonts/`.
11. Do you have a logo? (SVG preferred; a light and a dark version, plus a square icon)
    [use the generic placeholder in `images/logo/`]
12. Brand colors (hex)? [keep]

**Media**
13. Keep the current product videos and video library? (Yes / No / Replace some later.)
    More videos may be supplied later; if "No", hide video embeds and the `/videos/` link.
14. A photo of the owner/founder for the About page? [placeholder silhouette]

**Pricing and checkout**
15. Plan name and price? [The CRM Platform, $99/month, everything included, no annual]
16. Which checkout/payment provider will you embed? (Stripe, your Pay app, other) — and
    paste the embed code or checkout link.
17. Refund policy and plan limits to show in the pricing FAQ?

**Launch**
18. Analytics or tracking code to add (Google Analytics, Meta Pixel …)? [none]
19. Where will you host it?

---

## 5. Customization checklist

- [ ] Brand name replaced everywhere (grep for `The CRM Platform` — zero hits left unless kept)
- [ ] Logo: `images/logo/logo.svg`, `logo-white.svg`, `mark.svg`, `favicon.svg`
- [ ] Social share images in `images/social/` (1200×630); they still show the original artwork
- [ ] Product screenshots in `images/` and `images/atlas/` (some may show original app names)
- [ ] Domain: replace `https://example.com` and `https://app.example.com`
- [ ] App names and URLs (section 2), then rebuild the Feature Atlas
- [ ] Homepage hero, tagline and FAQ
- [ ] About page: `[Owner Name]`, `[Company Name]`, owner photo (`images/owner-placeholder.svg`)
- [ ] Pricing page: plan name, price, included list, FAQ (`[Add your … here]` placeholders)
- [ ] Checkout: paste your payment widget into `#checkout-widget` in `checkout/index.html`,
      set its success URL to `/checkout/thank-you/`
- [ ] Thank-you page: next steps, login URL, support link
- [ ] Support, privacy, terms and cookie links (currently `#`)
- [ ] Videos: keep, replace, or hide
- [ ] Footer: company name, address, copyright line, social links
- [ ] Design system / colors / fonts (DESIGN.md + `css/flagship.css`)
- [ ] Analytics
- [ ] Search for leftovers: `grep -rniE "example\.com|\[Owner Name\]|\[Company Name\]|\[Add your" --include=*.html .`
- [ ] Final click-through on desktop and mobile

---

© 2026 Monarch Labs LLC. All rights reserved. Proprietary — see LICENSE.
