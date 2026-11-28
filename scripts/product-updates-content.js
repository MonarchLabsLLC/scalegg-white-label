"use strict";

// Curated "Recently added" features for product pages, drawn from the
// product changelog. scripts/inject-product-updates.js renders each entry
// between marker comments on the page. Plain text only; the injector escapes
// it.

module.exports = {
  "/integrations-and-automations/": {
    heading: "Ten The CRM Platform apps now connect through Zapier.",
    intro: "Build Zapier workflows around Mail, Pay, Courses, CRM, Webinar, Quiz, Calendar, Store, Invoices, and Video. Your products and workspaces appear automatically.",
    items: [
      { title: "Start from real business moments", body: "Trigger Zaps from purchases, bookings, webinar attendance, completed quizzes, paid invoices, captured leads, and video engagement." },
      { title: "Act inside The CRM Platform apps", body: "Organize contacts, move leads, grant course access, register webinar attendees, and create invoices from the tools you already use." },
      { title: "Mail listens to the whole suite", body: "Mail automations can start from activity in CRM, Webinar, Quiz, Calendar, Store, Invoices, Video, Pay, and Courses.", link: { href: "/mail/", label: "See Mail" } },
      { title: "Sell courses on any checkout", body: "Courses access webhooks connect plans to any checkout.", link: { href: "/courses/", label: "See Courses" } },
      { title: "Connect your chatbot anywhere", body: "Every ChatAgent chatbot and help center has a developer connection for voice agents, phone systems, support desks, and custom apps.", link: { href: "/chatagent/", label: "See ChatAgent" } },
      { title: "Send campaign assets out", body: "Campaigns can prepare actions in apps connected through Composio, such as Google Docs, Notion, or X, for an owner to approve.", link: { href: "/campaigns/", label: "See Campaigns" } }
    ]
  },
  "/campaigns/": {
    heading: "Your AI team got faster and sharper.",
    intro: "New ways to turn customer research into campaigns, and to put finished work where you use it.",
    items: [
      { title: "Up to 10 jobs at once", body: "Alex now runs independent jobs side by side. Pages, emails, funnels, ads, and social content no longer wait in line, while ordered work like wireframe, copy, and design still happens in sequence." },
      { title: "Ideal client profiles your way", body: "Create 1, 2, 4, 6, or 8 profiles. Let AI pick each audience or direct it yourself, add another profile later, upload one as Markdown, or bring in the profiles linked to your Brands Brand Kit." },
      { title: "ICP Campaign Workspace", body: "Turn one profile into 4P hooks, then into editable drafts across 12 formats: emails, affiliate swipes, YouTube scripts, short-form video, social ads, landing pages, VSL hooks, webinar big ideas, lead magnets, course lessons, and radio or TV concepts." },
      { title: "Send assets to your connected apps", body: "A new Connected Apps tab lets you ask your agent to organize emails in Google Docs, save content in Notion, or prepare an X post. An owner or admin approves the plan before anything goes out." },
      { title: "A newer, faster AI engine", body: "Alex and the specialist team run on our newest AI engine for faster, more consistent output, with automatic failover if a connection becomes unavailable." }
    ]
  },
  "/pages/": {
    heading: "Bring your sites. Build whole websites. Fewer steps.",
    intro: "Recent Pages updates let you import the sites you already have, build a whole website in one request, and start from a bigger library.",
    items: [
      { title: "Import your existing sites", body: "Bring a site from another page builder into Pages in a few clicks. Choose the pages or funnel folders you want, and they arrive looking the same and much lighter, with their images copied over." },
      { title: "Build a whole website in one request", body: "Describe the site in chat and the AI builds every page, with one header and footer shared across all of them. Click anything to fine-tune it, then publish to your own address." },
      { title: "A much larger template library", body: "Browse complete website templates, funnels, single pages, and thousands of blocks. Designs arrive in their original form, and the AI can rewrite the copy or adapt the layout for your offer." },
      { title: "Buttons that open popups", body: "Point any button at a popup with a contact form, signup form, or any HTML, script, or iframe embed. Several buttons can share one popup, and visitors never leave the page." },
      { title: "Update many pages in one request", body: "With SuperPowers, ask the agent to fix headers, footers, navigation, mobile layout, SEO, or AEO across several pages at once. Review every change before it saves; publishing stays separate." },
      { title: "AI that sees your references", body: "Upload a screenshot or visual reference and the AI uses it while it builds, so your layout and style ideas carry into the page." }
    ]
  },
  "/courses/": {
    heading: "Teach, certify, and sell with less busywork.",
    intro: "Courses added certification, drip scheduling, outside checkouts, and a course you can talk to.",
    items: [
      { title: "AI certification builder", body: "Generate quiz questions from your lessons and YouTube transcripts, set passing scores, time and attempt limits, and award verifiable certifications learners can share with a public link. You approve every question." },
      { title: "Drip content", body: "Release a course, module, or lesson immediately, after days or weeks, on a set date, after members finish something else, or only for selected plans. Choose what members see before it opens." },
      { title: "Sell on any checkout", body: "Connect each plan to any platform with an access webhook. Purchases, renewals, cancellations, and refunds update access automatically." },
      { title: "Chat with your course", body: "Learners ask questions about the whole course or the lesson they are on. The Course Guide answers from your lessons, summaries, and transcripts, with references." },
      { title: "Your own domain and branding", body: "Put your community on its own domain or subdomain with a guided setup, then personalize the sign-in page members see." },
      { title: "12 learner languages", body: "Learners choose from 12 interface languages for navigation, progress, lesson controls, transcripts, and quizzes. Your course content stays exactly as you wrote it." },
      { title: "Public, unlisted, or private", body: "Choose who can find each course. Unlisted courses open by direct link; private courses stay with current students and managers." },
      { title: "AI lesson tools", body: "Create explanations, checklists, FAQs, and reflection questions from a lesson, generate a module of 1 to 10 lessons, or build an AI quiz, then edit before anything is added." },
      { title: "A livelier community", body: "Polls, drafts, scheduled posts, pinned posts, @mentions, GIPHY, a welcome or VSL video on your public page, and targeted broadcasts you can send now or schedule." }
    ]
  },
  "/mail/": {
    heading: "Automations that follow the whole customer journey.",
    intro: "Mail now listens to your other The CRM Platform products and shares customer details with your CRM.",
    items: [
      { title: "Triggers from across the suite", body: "Start automations from CRM, Webinar, Quiz, Calendar, Store, Invoices, Video, Pay, and Courses: a booking, purchase, webinar, quiz, invoice, video, or deal." },
      { title: "Conditions in plain language", body: "Choose the product first, then pick Has or Does not have, Did or Did not, Is or Is not. You only see the apps included with your account." },
      { title: "Sync with CRM", body: "Choose contacts by list, tag, segment, pipeline, or stage and preview before syncing. Five ready recipes turn form fills and clicks into opportunities and start follow-up when deals change or close." },
      { title: "Smart Forms", body: "Build registrations, applications, intake, and service requests from ten templates, with file uploads, multi-step logic, response views, and spreadsheet export.", link: { href: "/features/smart-forms/", label: "See Smart Forms" } }
    ]
  },
  "/store/": {
    heading: "More ways to sell, and a better store to shop.",
    intro: "Recent Store updates add printed books, a flexible home page, and clearer product choices.",
    items: [
      { title: "Printed books with Lulu", body: "Connect your Lulu account, upload print-ready files, and sell printed books next to digital products. Paid orders go to Lulu automatically, with live shipping, tracking, and delivery estimates." },
      { title: "A home page with 30 sections", body: "Add, arrange, duplicate, and hide up to 30 sections, including product collections, rich text with an image, and custom HTML." },
      { title: "Variants your way", body: "Show options as dropdowns or as buttons and swatches, and assign a photo to each variant so shoppers see exactly what they chose through cart and checkout." },
      { title: "Live print-on-demand shipping", body: "Checkout calculates live Printful and Printify delivery options once the shipping address is entered." },
      { title: "Richer product content", body: "Format descriptions with links, lists, images, tables, and highlights, or switch to HTML. Upload a separate logo for dark themes." }
    ]
  },
  "/invoices/": {
    heading: "Get paid by more customers, more clearly.",
    intro: "Invoices now handles international customers and gives payers clearer guidance at checkout.",
    items: [
      { title: "Customers worldwide", body: "Payment forms, customer profiles, and company settings accept addresses from 250 countries and territories in each region's own format." },
      { title: "International card payments", body: "Eligible businesses outside the United States can connect Stripe through secure onboarding and accept cards directly." },
      { title: "Branded payment buttons", body: "Set the label and colors of every Webform payment button, show the amount on the button, and apply one header color to your logo, details, and invoice title." },
      { title: "Refunds where you work", body: "Refund completed card payments right from Webform Payments, with a confirmation showing the amount and a synced transaction history." },
      { title: "Clearer payment problems", body: "Customers see what went wrong, such as security code, billing ZIP, or expiration date, with a practical next step, and uncertain results are flagged before anyone pays twice." },
      { title: "A sharper Virtual Terminal", body: "The selected payment source is obvious, ACH appears when enabled, and you can require staff to add a description to every charge." }
    ]
  },
  "/blog/": {
    heading: "Know what works, and publish on your schedule.",
    intro: "Blog added real traffic data, automatic SEO plumbing, and finer publishing control.",
    items: [
      { title: "Real traffic analytics", body: "See page views, unique visitors, sources, referring sites, and top posts compared with the previous period, then export a CSV. Tracking starts automatically." },
      { title: "Automatic sitemaps", body: "Every published blog gets an always-current sitemap and robots discovery. Copy it from Settings and submit it once to Google or Bing." },
      { title: "Clean post URLs", body: "Use yourblog.com/post-name instead of /posts/post-name. Old links keep working, and a preview address stays available for review." },
      { title: "Draft and schedule precisely", body: "Move published posts back to draft, alone or in bulk, and schedule any post for an exact date and time." },
      { title: "Control trust badges", body: "Hide the Affiliate theme's review and trust badges when they don't fit your brand, without touching your posts." }
    ]
  },
  "/video/": {
    heading: "Host anywhere. Play beautifully.",
    intro: "Video is no longer limited to YouTube links, and playback got smoother for every viewer.",
    items: [
      { title: "Your own Mux account", body: "Upload straight from your computer or import videos already in Mux. Uploads resume if your connection drops, and your overlays, calls to action, and opt-in forms still work. Mux's free tier covers about 100,000 viewing minutes a month." },
      { title: "Vertical video and Shorts", body: "Choose Portrait 9:16 and vertical videos fill a matching frame with no empty side bars, in previews, shared pages, and embeds." },
      { title: "Smoother playback", body: "Custom thumbnails load correctly, a play click is remembered while the video loads, dragging the progress bar previews the new spot, and changing quality keeps your place." }
    ]
  },
  "/chatagent/": {
    heading: "Let customers type, talk, or reach you anywhere.",
    intro: "ChatAgent added voice, a developer connection for every bot, and more control over what it knows.",
    items: [
      { title: "Voice agents", body: "Offer chat, voice, or both. Visitors tap the microphone, see the transcript, and hear the answer. Choose from 13 voices, set the speaking speed, and write a shorter greeting for voice." },
      { title: "Connect your bot to other tools", body: "Every chatbot and help center is ready for voice agents, phone systems, support desks, automations, and custom apps. Create private keys, copy examples, or hand an AI coding agent everything with Copy Markdown for Agents." },
      { title: "Learns from your support team", body: "Connect HelpDesk and your team's helpful replies become screened, reviewable knowledge for the chatbots you choose." },
      { title: "Easier knowledge upkeep", body: "Import large sitemaps in batches, edit or delete saved text sources, copy answers in one click, and let visitors open a larger, resizable chat window." }
    ]
  },
  "/helpdesk/": {
    heading: "Clear a rush of tickets in one conversation.",
    intro: "HelpDesk added an AI agent, ChatAgent-powered replies, and fuller customer context.",
    items: [
      { title: "Help Desk Agent", body: "Ask it to find every ticket about an outage, summarize common requests, and draft one reply for everyone affected. Replies and closures happen only after you approve them." },
      { title: "Answers from your knowledge base", body: "Connect up to five ChatAgent help centers or chatbots, and Emily drafts ready-to-review replies. She can also answer before a ticket waits in line, while sensitive questions go straight to your team." },
      { title: "Train your chatbots from replies", body: "Mark a reply to train your chatbot. After the ticket closes, useful guidance is screened for personal information and synced every 7 or 30 days, or on demand." },
      { title: "Customer context on every ticket", body: "See matched purchases, refunds, email activity, CRM details, and open deals from Pay, Mail, and Sales Suite without leaving the ticket." },
      { title: "Faster day-to-day handling", body: "Star the tickets you're working, share links by ticket number, and let customers reopen a closed ticket or start a new one when they reply." }
    ]
  },
  "/studio/": {
    heading: "The best video models, with fewer retakes.",
    intro: "Studio keeps adding top video models and a simpler path from idea to finished ad.",
    items: [
      { title: "Storyboard Studio commercials", body: "Share an idea, review the script, and let AI Director produce a 15-, 30-, or 60-second commercial with the same character in every scene. Download the full kit to finish elsewhere if you prefer." },
      { title: "Top video models in one place", body: "Choose from leading models, including Seedance 2.5 for 30-second takes, MiniMax H3 for 2K with stereo sound, H3 Max for near-instant drafts, FLUX.3 for natural people, and Gemini Omni 1.1 Flash up to 4K." },
      { title: "Costs before you create", body: "Compare video models with upfront cost estimates. If a scene hits a recoverable model problem, a compatible alternative can take over without losing your script or finished scenes." },
      { title: "Your own Fal.ai key or credits", body: "Pay for images with your own Fal.ai balance at wholesale rates or with built-in credits. If your key has a billing problem, credits provide a backup attempt." },
      { title: "One gallery with Images", body: "Images and videos from Studio and Images share a gallery, and Pages can use them directly." }
    ]
  },
  "/images/": {
    heading: "Choose how you pay for every image.",
    intro: "Images now shares its connection and gallery with Studio.",
    items: [
      { title: "Bring your own Fal.ai key", body: "Use your own Fal.ai balance with no monthly fee and wholesale pricing, or keep using built-in credits. Your key is stored securely and never shown again." },
      { title: "Automatic backup attempt", body: "If your Fal.ai account hits a balance, billing, or key problem, built-in credits make one backup attempt so your work keeps moving." },
      { title: "A shared gallery", body: "Images from Images and Studio live in one gallery, ready to use in Pages pages." }
    ]
  },
  "/calendar/": {
    heading: "Easier booking pages and fewer missed changes.",
    intro: "Calendar got a refreshed workspace and new ways to present and track your meetings.",
    items: [
      { title: "Full-page booking pages", body: "Customize a full booking page with grid or list dates, layout, width, background, logo, and welcome message, with desktop and mobile previews. Your booking link stays the same." },
      { title: "Booking and cancellation alerts", body: "Get one email whenever a meeting is booked or canceled, including cancellations from a connected calendar." },
      { title: "Find and manage meetings", body: "Search, filter, and sort meetings, export booked meetings as CSV or calendar files, and review a bulk cancellation before confirming." },
      { title: "Your email provider", body: "Send confirmations, reminders, and notifications through Resend or SendGrid, and test the connection first." }
    ]
  },
  "/brands/": {
    heading: "Ideal client profiles from your Brand Kit.",
    intro: "Brands now reads the work you've done and suggests who you should be talking to.",
    items: [
      { title: "Suggested customer types", body: "Brands proposes the ideal clients that fit your business and points out which one to focus on first." },
      { title: "Full profiles in plain language", body: "Each profile covers what they struggle with, what they want, what keeps them stuck, and the words they use to describe the problem." },
      { title: "Ready for every campaign", body: "Edit, clone, download, or delete profiles. Campaigns can import them with your Brand Kit, so every message starts from the same customer." }
    ]
  },
  "/crm/": {
    heading: "Marketing and sales finally share the same customer.",
    intro: "CRM now works hand in hand with Mail, and the agent can act for you once you approve.",
    items: [
      { title: "Add to Mail", body: "Put a contact, everyone at a company, or a selection from your contacts list onto a Mail list, tag, or sequence in one click. The marketing readiness card shows consent, lists, and the last click before you reach out." },
      { title: "Mail steps in workflows", body: "Enroll a contact in a sequence, add a tag, subscribe them to a list, or hand Mail an event, right inside a workflow. Something happening in Mail can start a workflow here too." },
      { title: "Sales Suite Agent", body: "Ask about deals, contacts, and follow-ups. It prepares stage moves, activities, emails, texts, and Mail hand-offs, drafts whole workflows from one sentence, and works from Claude Code, Codex, or Cursor. Nothing runs until you approve it." }
    ]
  },
  "/leadfinder/": {
    heading: "Describe your prospect. Review before anything moves.",
    intro: "A new agent turns a plain description of your ideal prospect into an organized lead search.",
    items: [
      { title: "Search by conversation", body: "Answer a few questions to refine who you want, then inspect, enrich, and score the leads you select." },
      { title: "Costs shown first", body: "See the expected credit cost before a paid search or enrichment begins." },
      { title: "Clean CRM transfers", body: "Preview exactly which records move into CRM, including duplicates, incomplete records, and skipped leads, before you approve." }
    ]
  },
  "/testing/": {
    heading: "Plan split tests by talking them through.",
    intro: "Testing now has its own built-in agent and works with SuperPowers in Codex and Claude Code.",
    items: [
      { title: "Agent-native testing", body: "Ask about your projects and tests, explore headline or page variations, and get installation guidance from the built-in agent or from Codex and Claude Code." },
      { title: "Pick the goal that pays", body: "Measure registrations, attendance, purchases, or revenue per visitor, so a test that wins sign-ups but loses sales doesn't fool you." },
      { title: "You approve every launch", body: "Proposals and installation instructions are never a live launch. Consequential changes still wait for your approval." }
    ]
  },
  "/webinar/": {
    heading: "Keep the conversation going after the webinar.",
    intro: "Webinar events now drive the rest of your The CRM Platform stack.",
    items: [
      { title: "Automate from attendance", body: "Use registrations and attendance to start Mail automations, so attendees and no-shows each get the right follow-up." },
      { title: "Zapier workflows", body: "Register attendees or react to webinar attendance in Zapier, alongside the other apps you already use.", link: { href: "/integrations-and-automations/", label: "See integrations" } }
    ]
  },
  "/quiz/": {
    heading: "Every completed quiz can start the next step.",
    intro: "Quiz results now flow into the rest of your stack.",
    items: [
      { title: "Mail automations", body: "A completed quiz can start a Mail automation that organizes the contact and sends the right follow-up." },
      { title: "Zapier workflows", body: "Send completed quizzes to Zapier to update your CRM, notify your team, or start work in other apps.", link: { href: "/integrations-and-automations/", label: "See integrations" } }
    ]
  }
};
