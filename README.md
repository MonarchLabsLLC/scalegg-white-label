# The CRM Platform — White-Label Marketing Site

A complete, static marketing website for your white-label edition of the platform:
a homepage, a page for every app, the Feature Atlas (2,900+ feature pages), comparison
pages, solution pages, articles, a video library, and a one-plan pricing → checkout →
thank-you flow.

It ships with the neutral placeholder brand **"The CRM Platform"**. You (or your coding
agent) rebrand it with the onboarding quiz below.

> **Before you launch, rewrite the copy in your own voice.** Every white-label customer
> starts from this same template. If you publish it with the wording unchanged, your site
> is a near-copy of every other customer's site, and search engines treat duplicate pages
> as low value: they pick one version to rank and bury the rest. The quiz's brand-voice questions and
> [section 6](#6-make-the-copy-your-own-required-before-launch) walk your coding agent
> through a full rewrite.

> **License:** proprietary, not open source. Only current, active, paying white-label
> customers of Monarch Labs may use these pages. See [LICENSE](LICENSE).

---

## 1. Install and run locally

You only need [Node.js](https://nodejs.org) 18+ (for the build scripts) and any static
file server. There is nothing to install with npm.

```bash
git clone https://github.com/MonarchLabsLLC/scalegg-white-label.git
cd scalegg-white-label
git tag template-baseline   # marks the untouched template, used by the copy-overlap check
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
| Mail Reply | `/mail-reply/` | | Tube Hero | `/tube-hero/` |
| Screencast Producer | `/screencast-producer/` | | Video Editor | `/video-editor/` |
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
   > checklist** in section 5. Then rewrite all of the site's copy in my brand voice,
   > following section 6, until `node scripts/check-copy-overlap.mjs` passes. Rebuild the
   > generated pages, run the site locally, and give me the URL to review.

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
- Rewrite every page's copy in the buyer's brand voice before launch (section 6). The
  template wording is shared by every white-label customer; shipping it unchanged creates
  duplicate content. Same facts and offers, new words.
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

**Brand voice and copy** (needed for the rewrite in section 6, which is required)
18. Who is your ideal customer, in one or two sentences? (e.g. "solo coaches with a
    small online course business")
19. Describe your brand voice in three words. (e.g. warm, direct, practical)
20. Formal or casual? "You" or "we"? Any reading level target?
21. Words or phrases you always use, and words you never want on your site?
22. Paste a sample of copy you like, or a URL of a site whose tone you want to be close to.
    [none: the agent proposes a voice from answers 18–21]
23. Anything the copy must stress that the template undersells (niche, guarantee,
    support, done-for-you service, local market)?
    Record a short **Voice guide** in `BRAND.md` from these answers. Then show the buyer
    a rewritten homepage hero and one app page section in that voice and get a yes before
    rewriting the rest.

**Launch**
24. Analytics or tracking code to add (Google Analytics, Meta Pixel …)? [none]
25. Where will you host it?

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
- [ ] **All copy rewritten in your brand voice** (section 6); `node scripts/check-copy-overlap.mjs` passes
- [ ] Analytics
- [ ] Search for leftovers: `grep -rniE "example\.com|\[Owner Name\]|\[Company Name\]|\[Add your" --include=*.html .`
- [ ] Final click-through on desktop and mobile

---

## 6. Make the copy your own (required before launch)

Every customer receives the same template. Rewrite the wording so your site is not a
duplicate of anyone else's. The goal is **the same message in your words**: keep every
fact, offer, price, product name and page, and change how it is said.

**What to rewrite:** every headline, eyebrow, paragraph, list item, card, button label,
FAQ question and answer, `<title>`, meta description, Open Graph / Twitter text, and
JSON-LD descriptions and FAQ text (keep JSON-LD FAQs word-for-word in sync with the
visible FAQ).

**What to keep exactly:** markup, classes, links and routes; product and app names (as
chosen in the quiz); prices, numbers, limits and dates; in-app UI labels the copy refers
to (button names, menu paths); third-party names; `alt` text may be rewritten but is not
required.

**Where the copy lives** (edit the sources, then rebuild; never hand-edit generated HTML):

| Copy | Source | Rebuild |
| --- | --- | --- |
| Home, app pages, pricing, about, articles, other hand-written pages | `**/index.html` (not the generated folders below) | none |
| Header, menus, footer, product cards, plan text | `js/site-data.js`, `js/data.js`, other `js/*.js` string literals | none |
| Feature Atlas (2,900+ pages) | `feature-atlas/data/<app>.json` (`tagline`, `elevator_pitch`, `summary`, `description`, `feature`, `advantage`, `benefit`, `promised_land`), `feature-atlas/data/screenshots.json` captions, template text in `scripts/build-feature-atlas.mjs` | `node scripts/build-feature-atlas.mjs` |
| Compare pages | `scripts/compare-data.js`, template text in `scripts/build-compare-pages.js` | `node scripts/build-compare-pages.js` |
| Solution pages | `scripts/solution-content.js`, template text in `scripts/generate-solution-pages.js` | `node scripts/generate-solution-pages.js` |
| Video library | `videos/library.json`, template text in `scripts/build-video-library.mjs` | `node scripts/build-video-library.mjs` |
| "Recently added" blocks and some product FAQs | `scripts/product-updates-content.js`, `scripts/product-answer-content.js` (mirror the same new wording into the matching block on each product page) | none |

**How the agent should work:**
1. Write the Voice guide in `BRAND.md` (quiz questions 18–23) and get the buyer's OK on
   a sample.
2. Rewrite in this order: homepage, pricing/checkout/thank-you, app pages, data files
   and generators, articles and the rest. Parallel sub-agents work well; give each one a
   group of files and the Voice guide so the tone stays consistent.
3. Rewrite each sentence for real. Change structure and openings, not one word in
   five. Keep roughly the same length so the layout holds, and keep headlines short.
   Do not invent new claims, features, numbers or testimonials.
4. Rebuild the generated pages, then run:

   ```bash
   node scripts/check-copy-overlap.mjs   # compares with the template-baseline tag
   ```

   It measures the template's sentences still on your pages and lists the pages with the
   most left. It passes when the whole site is under 20% and no page is at 40% or more
   (it exits non-zero until then); names, UI labels and prices keep a little overlap, and
   that is fine. No baseline tag? Use `--ref <commit you cloned>`.
5. Click through the site on desktop and at 390px wide to check nothing wraps badly.

---

© 2026 Monarch Labs LLC. All rights reserved. Proprietary — see LICENSE.
