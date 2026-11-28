(function (root, factory) {
  const data = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  if (root) root.SCALE_SITE_DATA = data;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const products = [
    {
      slug: "brandbaser",
      name: "Brands",
      route: "/brands/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Brands",
      tier: "included",
      category: "Campaigns & Strategy",
      status: "available",
      flagship: false,
      theme: "lilac",
      eyebrow: "Know your business",
      tagline: "Answer 27 questions once. Give every campaign the same brand truth.",
      description: "Turn your voice, offers, audience, and visual direction into one reusable source of truth you can review before any campaign uses it.",
      features: ["27-question brand knowledgebase", "Ideal client profiles and positioning", "Reusable brand kits for connected workflows"],
      workflow: ["Answer the 27 questions", "Review the brand and buyer intelligence", "Reuse only what you approve"],
      related: ["clickcampaigns", "pagebuilder", "creatorstudio"]
    },
    {
      slug: "clickcampaigns",
      name: "Campaigns",
      route: "/campaigns/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Campaigns",
      tier: "included",
      category: "Campaigns & Strategy",
      status: "available",
      flagship: true,
      theme: "lime",
      eyebrow: "Plan the campaign",
      tagline: "Give one brief to an AI campaign team that keeps the whole launch connected.",
      description: "Alex—the AI Campaign Marketing Strategist built into Campaigns—coordinates 20+ software specialist roles inside one editable, versioned campaign workspace.",
      features: ["AI Campaign Manager plus 20+ specialist roles", "Campaign Wizard and conversational CoWork", "Editable, versioned campaign artifacts"],
      workflow: ["Give Alex the campaign objective", "Approve the plan and assignments", "Review every artifact before it leaves"],
      related: ["brandbaser", "pagebuilder", "imager"]
    },
    {
      slug: "pagebuilder",
      name: "Pages",
      route: "/pages/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Pages",
      tier: "included",
      category: "Websites & Audience",
      status: "available",
      flagship: false,
      theme: "cream",
      eyebrow: "Publish the offer",
      tagline: "Build a brand-aware website with AI—then keep the files.",
      description: "Choose an art-directed design system, apply your brand and offer, edit by chat, visual controls, or code, then export the finished files.",
      features: ["75 bundled design systems", "108 blocks across 18 categories", "Visual, conversational, and code editing"],
      workflow: ["Choose a complete design system", "Build with active brand context", "Review mobile, SEO, and every file"],
      related: ["clickcampaigns", "brandbaser", "courses"]
    },
    {
      slug: "appbuilder",
      name: "Apps",
      route: "/apps/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Apps",
      tier: "included",
      category: "Websites & Audience",
      status: "available",
      flagship: false,
      theme: "lilac",
      eyebrow: "Build the application",
      tagline: "Describe the app you need. Get a working one, with sign-in and a database.",
      description: "Describe an app in plain English and an AI assistant builds a working web application with sign-in, its own database, email, file uploads, and payments already in place.",
      features: ["Sign-in and a database in every new app", "The preview is the real running app", "One-button publishing with hosting included"],
      workflow: ["Describe the app in plain English", "Click through the running app as it is built", "Publish it to its own address"],
      related: ["pagebuilder", "mailbaser", "scalegg"]
    },
    {
      slug: "courses",
      name: "Courses",
      route: "/courses/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Courses",
      tier: "included",
      category: "Courses & Commerce",
      status: "available",
      flagship: false,
      theme: "coral",
      eyebrow: "Deliver the transformation",
      tagline: "Turn your source material into an editable course with AI.",
      description: "Use the Courses AI builder to organize approved source material into a curriculum, edit every layer, then teach through courses, community, quizzes, certificates, and live sessions.",
      features: ["AI-assisted curriculum structure", "Courses, community, and live sessions", "Quizzes, certificates, and progress"],
      workflow: ["Choose one of five source paths", "Edit the generated curriculum", "Teach and improve the course"],
      related: ["pagebuilder", "videoplayer", "mystore"]
    },
    {
      slug: "imager",
      name: "Images",
      route: "/images/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Images",
      tier: "included",
      category: "Content & Media",
      status: "available",
      flagship: false,
      theme: "navy",
      eyebrow: "Create the visuals",
      tagline: "Create, edit, compare, and finish campaign images in one AI workspace.",
      description: "Use 10 focused tools to generate, edit, compare, package, mock up, and upscale campaign images without rebuilding the job across separate apps.",
      features: ["10 native visual tools", "34 styles and 64 presets", "Mockups, upscaling, and handoff"],
      workflow: ["Start with a prompt or reference", "Compare and refine the result", "Approve and package the image"],
      related: ["creatorstudio", "clickcampaigns", "pagebuilder"]
    },
    {
      slug: "creatorstudio",
      name: "Studio",
      route: "/studio/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Studio",
      tier: "included",
      category: "Content & Media",
      status: "available",
      flagship: false,
      theme: "pink",
      eyebrow: "Produce every format",
      tagline: "Create seven campaign-ready media formats without starting over.",
      description: "Create AI video, UGC ads, storyboards, YouTube thumbnails, infographics, mind maps, and process maps in seven focused studios with one shared gallery.",
      features: ["Seven purpose-built production studios", "Model-aware AI video workflows", "Studio and Images asset handoff"],
      workflow: ["Choose the exact media job", "Direct the studio built for it", "Review and save the result"],
      related: ["imager", "clickcampaigns", "videoplayer"]
    },
    {
      slug: "mailbaser",
      name: "Mail",
      route: "/mail/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Mail",
      tier: "included",
      category: "Campaigns & Strategy",
      status: "available",
      flagship: false,
      theme: "mint",
      eyebrow: "Full email marketing",
      tagline: "Write it. Send it. Automate what happens next.",
      description: "Build broadcasts, forms, audience segments, sequences, and visual automations in one email-marketing workspace.",
      features: ["Broadcasts, templates, and a visual email builder", "Contacts, lists, tags, and live audience segments", "Sequences, automations, forms, and analytics"],
      workflow: ["Organize the audience", "Build the message and rules", "Review, send, and measure"],
      related: ["clickcampaigns", "brandbaser", "courses"]
    },
    {
      slug: "mystore",
      name: "Store",
      route: "/store/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Store",
      tier: "included",
      category: "Courses & Commerce",
      status: "available",
      flagship: false,
      theme: "lime",
      eyebrow: "Open the store",
      tagline: "Open the store. Run the business behind it.",
      description: "Launch a designed storefront, build the catalog, take configured payments, manage orders, recover carts, and connect available fulfillment providers.",
      features: ["Six storefront templates and 17 themes", "Products, promotions, checkout, and orders", "Analytics, recovery, and fulfillment workflows"],
      workflow: ["Design the storefront", "Add products and payment options", "Manage orders and fulfillment"],
      related: ["courses", "invoicer", "pagebuilder"]
    },
    {
      slug: "invoicer",
      name: "Invoices",
      route: "/invoices/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Invoices",
      tier: "included",
      category: "AI & Operations",
      status: "available",
      flagship: false,
      theme: "cream",
      eyebrow: "Invoice and payment operations",
      tagline: "Send the bill. Take the payment. Reconcile what happened.",
      description: "Create and send invoices, accept configured online payments, reuse customer and item records, track transactions, and organize recurring billing.",
      features: ["Customer, item, invoice, PDF, and email workflows", "Online payment and transaction records", "Recurring invoice templates"],
      workflow: ["Build and send the invoice", "Give the client a payment path", "Track the transaction record"],
      related: ["projectbaser", "calendarbug", "pipeleads-crm"]
    },
    {
      slug: "blogbaser",
      name: "Blog",
      route: "/blog/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Blog",
      tier: "included",
      category: "Websites & Audience",
      status: "available",
      flagship: false,
      theme: "cream",
      eyebrow: "Build the publication",
      tagline: "Turn real source material into an AI-assisted publishing system.",
      description: "Research, draft, schedule, and publish with reusable Voice DNA, Affiliate Writer, evergreen and news automation, plus the complete Local SEO module.",
      features: ["Research campaigns and reusable Voice DNA", "Affiliate and automated editorial workflows", "Local SEO inside Blog"],
      workflow: ["Add the source material", "Choose the editorial workflow", "Review, schedule, and publish"],
      related: ["brandbaser", "mailbaser", "pagebuilder"]
    },
    {
      slug: "videoplayer",
      name: "Video",
      route: "/video/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Video",
      tier: "included",
      category: "Content & Media",
      status: "available",
      flagship: false,
      theme: "navy",
      eyebrow: "Turn video into a campaign",
      tagline: "The video is the content. The player is the campaign.",
      description: "Wrap a YouTube video in your own branded player, then add timed calls to action, lead capture, embeds, playback controls, and viewing analytics.",
      features: ["Branded, responsive YouTube player", "Timed conversion and lead-capture layers", "Views, plays, completions, and watch time"],
      workflow: ["Add the YouTube source", "Design the player and timeline", "Publish and review viewer data"],
      related: ["creatorstudio", "courses", "pagebuilder"]
    },
    {
      slug: "chatbaser",
      name: "ChatAgent",
      route: "/chatagent/",
      publicSite: "https://app.example.com/",
      publicSiteName: "ChatAgent",
      tier: "included",
      category: "AI & Operations",
      status: "available",
      flagship: false,
      theme: "mint",
      eyebrow: "Knowledge-grounded AI agents",
      tagline: "Build an AI agent that answers from your approved knowledge.",
      description: "Give an AI agent one job, approved files or text, clear instructions, and a defined identity. Test it in the playground, then improve it from chat logs and analytics.",
      features: ["Agent purpose, instructions, personality, and appearance", "File and direct-text knowledge management", "Playground, persistent conversations, logs, analytics, and export"],
      workflow: ["Define and ground the agent", "Test the real conversation", "Inspect weak answers and refine"],
      related: ["hdhelpdesk", "scalegpts", "brandbaser"]
    },
    {
      slug: "hdhelpdesk",
      name: "HelpDesk",
      route: "/helpdesk/",
      publicSite: "https://app.example.com/",
      publicSiteName: "HelpDesk",
      tier: "included",
      category: "AI & Operations",
      status: "available",
      flagship: false,
      theme: "lilac",
      eyebrow: "Ticketing and live support",
      tagline: "Route every support request to a clear owner and next step.",
      description: "Run branded helpdesks with ticket assignment, real-time chat, customer portals, team roles, canned responses, audit trails, and performance analytics.",
      features: ["Ticket lifecycle, priority, assignment, tags, notes, and audit trail", "Real-time live chat and branded customer portals", "Team roles, canned responses, 15 themes, and support analytics"],
      workflow: ["Capture and assign the request", "Respond with the full context", "Resolve it and review performance"],
      related: ["chatbaser", "projectbaser", "courses"]
    },
    {
      slug: "quizfunnels",
      name: "Quiz",
      route: "/quiz/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Quiz",
      tier: "included",
      category: "Campaigns & Strategy",
      status: "available",
      flagship: false,
      theme: "coral",
      eyebrow: "Interactive segmentation",
      tagline: "Ask the question that changes the next step.",
      description: "Build branching quizzes and surveys with 12 question types, three outcome systems, tailored result pages, lead capture, embeds, webhooks, and funnel analytics.",
      features: ["12 question types and conditional paths", "Points, category, and rule-based outcomes", "Result pages, lead capture, embeds, webhooks, and analytics"],
      workflow: ["Build the questions and branches", "Design each result path", "Publish and review funnel data"],
      related: ["clickcampaigns", "funnelmapper", "mailbaser"]
    },
    {
      slug: "funnelmapper",
      name: "Funnel Mapping",
      route: "/funnel-mapping/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Funnel Mapping",
      tier: "included",
      category: "Campaigns & Strategy",
      status: "available",
      flagship: false,
      theme: "cream",
      eyebrow: "Visual funnel architecture",
      tagline: "See the campaign before you pay to build it.",
      description: "Map 69 funnel components, test traffic and conversion assumptions, then share or export the complete customer journey before anyone builds it.",
      features: ["69 visual components in 10 categories", "Traffic, conversion, cost, pricing, and LTV simulation", "Whiteboard, 14+ templates, sharing, import, and PDF export"],
      workflow: ["Map the complete funnel", "Test the numbers you entered", "Share or export the plan"],
      related: ["clickcampaigns", "pagebuilder", "quizfunnels"]
    },
    {
      slug: "affiliatepages",
      name: "Affiliate Pages",
      route: "/affiliate-pages/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Affiliate Pages",
      tier: "included",
      category: "Websites & Audience",
      status: "available",
      flagship: false,
      theme: "lime",
      eyebrow: "Brand-grounded affiliate pages",
      tagline: "Build an affiliate recommendation page from real product knowledge.",
      description: "Train the product source, choose a page structure, generate through 14 focused section workflows, keep affiliate links attached, and save the assembled page.",
      features: ["Brand Directory with five knowledge-source types", "Fourteen focused section-generation workflows", "Template, section order, compilation, preview, and saved pages"],
      workflow: ["Train the product source", "Build and verify each section", "Compile, test, and publish"],
      related: ["pagebuilder", "blogbaser", "clickcampaigns"]
    },
    {
      slug: "pipeleads-finder",
      name: "LeadFinder",
      route: "/leadfinder/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Sales Suite",
      tier: "included",
      category: "Leads & Clients",
      status: "available",
      flagship: false,
      theme: "navy",
      eyebrow: "Prospecting intelligence",
      tagline: "Find, enrich, and score the prospects your offer was built to serve.",
      description: "Search people, local businesses, companies, domains, or influencers. Enrich selected records, score fit against your business context, and organize the list for human review.",
      features: ["Five prospecting search modes", "Knowledge-based lead scoring and AI actions", "Saved lists, labels, enrichment, agents, and CSV"],
      workflow: ["Define the market", "Enrich and score selected records", "Review the next-action draft"],
      related: ["pipeleads-crm", "calendarbug", "highticketgpt"]
    },
    {
      slug: "pipeleads-outreach-agent",
      name: "Outreach Agent",
      route: "/outreach-agent/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Outreach Agent",
      tier: "included",
      category: "Leads & Clients",
      status: "available",
      flagship: false,
      theme: "coral",
      eyebrow: "AI sales rep for cold email",
      tagline: "An AI sales rep that writes, sends and follows up on your cold email.",
      description: "Writes each lead a short personal email sequence from real findings, sends it from your own mailbox after you approve it, handles the replies, and hands interested people to CRM.",
      features: ["Three short emails per lead, written from real findings about them", "Every email waits for your approval unless you turn on autopilot", "Replies sorted and answered, and interested people handed to CRM"],
      workflow: ["Send leads from Lead Finder", "Approve the emails in the Outbox", "Work the replies and hand off the interested"],
      related: ["pipeleads-finder", "pipeleads-crm", "calendarbug"]
    },
    {
      slug: "pipeleads-crm",
      name: "CRM",
      route: "/crm/",
      publicSite: "https://app.example.com/",
      publicSiteName: "CRM",
      tier: "included",
      category: "Leads & Clients",
      status: "available",
      flagship: false,
      theme: "mint",
      eyebrow: "Pipeline CRM",
      tagline: "Move companies, contacts, activities, and deals through one visual pipeline.",
      description: "A pipeline CRM that follows up for you: workflows on 27 triggers, two-way email and texts, Calendar booking, and an AI agent that prepares changes you approve.",
      features: ["A pipeline board with your own stages, win odds, and stale-deal flags", "Workflows with 27 triggers, waits, email, texts, and Mail steps", "An AI agent that answers questions and prepares changes you approve"],
      workflow: ["Capture the relationship", "Let the workflow follow up", "Approve the next move"],
      related: ["pipeleads-finder", "calendarbug", "projectbaser"]
    },
    {
      slug: "projectbaser",
      name: "Projects",
      route: "/projects/",
      publicSite: "https://app.example.com/pm/boards",
      publicSiteName: "Projects",
      tier: "included",
      category: "AI & Operations",
      status: "available",
      flagship: false,
      theme: "lilac",
      eyebrow: "Delivery boards with an agent",
      tagline: "Turn the work into a board everyone can see.",
      description: "Boards, cards, a calendar, and a dashboard for delivery work, with workflows that start the job when a deal is won and an AI agent that prepares card changes you approve.",
      features: ["Boards and cards with checklists, files, custom fields, and meetings", "Workflows that hand won deals to a board and guard due dates", "An AI agent that answers questions and prepares card changes you approve"],
      workflow: ["Build the project board", "Let the workflow hand off the work", "Review progress on the calendar and dashboard"],
      related: ["pipeleads-crm", "invoicer", "docsigner"]
    },
    {
      slug: "calendarbug",
      name: "Calendar",
      route: "/calendar/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Calendar",
      tier: "included",
      category: "Leads & Clients",
      status: "available",
      flagship: false,
      theme: "coral",
      eyebrow: "Branded scheduling",
      tagline: "Make the calendar sell the meeting.",
      description: "Create meeting types, protect your availability, share branded booking pages, manage appointments, and review scheduling activity.",
      features: ["Purpose-built meeting types and share links", "Branded public booking experience", "Availability, appointment management, and analytics"],
      workflow: ["Define the meeting", "Publish the booking path", "Manage and review appointments"],
      related: ["pipeleads-crm", "invoicer", "projectbaser"]
    },
    {
      slug: "docsigner",
      name: "Documents",
      route: "/documents/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Documents",
      tier: "included",
      category: "AI & Operations",
      status: "available",
      flagship: false,
      theme: "cream",
      eyebrow: "Document and signature workflows",
      tagline: "From ‘we need an agreement’ to ‘everyone signed.’",
      description: "Use AI-assisted discovery or 50+ templates, prepare or upload the document, assign fields and signer order, then send, track, and retain the completion record.",
      features: ["AI Discovery, guided interview, and 50+ templates", "Company autofill, signer fields, and sequential or parallel order", "Mobile signing, tracking, certificate, and audit trail"],
      workflow: ["Prepare or upload the document", "Assign fields and signer order", "Send and retain the record"],
      related: ["projectbaser", "invoicer", "tosdocs"]
    },
    {
      slug: "scalegpts",
      name: "GPTs",
      route: "/gpts/",
      publicSite: "https://app.example.com/",
      publicSiteName: "GPTs",
      tier: "included",
      category: "AI & Operations",
      status: "available",
      flagship: false,
      theme: "navy",
      eyebrow: "Specialized GPT tools",
      tagline: "Give every repeatable job a focused AI tool.",
      description: "Use 40+ official GPTs across 14 categories, modify trusted starting points, or build private AI tools with your own instructions, knowledge, and enabled capabilities.",
      features: ["40+ official GPTs across 14 categories", "Custom and modified GPTs with files, instructions, tools, and starters", "Streaming chat, voice, documents, images, code, web, and community discovery"],
      workflow: ["Choose or build the specialist", "Attach its approved knowledge and tools", "Test, refine, and control sharing"],
      related: ["chatbaser", "brandbaser", "highticketgpt"]
    },
    {
      slug: "highticketgpt",
      name: "High Ticket Offers",
      route: "/high-ticket-offers/",
      publicSite: "https://app.example.com/",
      publicSiteName: "High Ticket Offers",
      tier: "included",
      category: "Campaigns & Strategy",
      status: "available",
      flagship: false,
      theme: "pink",
      eyebrow: "VSL and sales-script workflows",
      tagline: "Build the sales argument with the offer in the room.",
      description: "Build a high-ticket VSL through a guided AI workflow or adapt an existing sales script from your brand intake while preserving its source structure.",
      features: ["Focused VSL Generator and Sales Script workflows", "PDF, DOC, DOCX, TXT, CSV, and JSON context files", "Persistent, organized conversations for iterative copy development"],
      workflow: ["Choose the VSL or script workflow", "Attach the offer and source files", "Develop and verify every claim"],
      related: ["clickcampaigns", "pipeleads-finder", "calendarbug"]
    },
    {
      slug: "tosdocs",
      name: "Terms Docs",
      route: "/terms-docs/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Terms Docs",
      tier: "included",
      category: "AI & Operations",
      status: "available",
      flagship: false,
      theme: "mint",
      eyebrow: "Website documents and cookie banners",
      tagline: "Keep the business details connected to the documents.",
      description: "Create website profiles, generate and edit nine template-driven document types, export six formats, embed documents, and configure cookie banners from 10+ templates.",
      features: ["Nine template-driven document types and rich editing", "HTML, PDF, DOCX, RTF, Markdown, and Plain Text export", "Multiple website profiles, document embeds, and 10+ cookie banner templates"],
      workflow: ["Create the website profile", "Generate, edit, and obtain legal review", "Export, embed, or configure the banner"],
      related: ["docsigner", "projectbaser", "mystore"]
    },
    {
      slug: "scalegg",
      name: "Pay",
      route: "/pay",
      publicSite: "https://app.example.com",
      publicSiteName: "Pay",
      tier: "included",
      category: "Courses & Commerce",
      status: "available",
      flagship: false,
      theme: "lime",
      eyebrow: "Checkout + your own affiliate program",
      tagline: "Sell on your own Stripe or PayPal. Build an army of affiliates.",
      description: "Build products, sales funnels, and checkouts that charge through your own Stripe or PayPal—then give approved affiliates tracked links and promo assets, and pay them from one payout ledger.",
      features: ["Products, sales funnels, checkout, and order bumps on your own Stripe or PayPal", "Affiliate portals, tracking links, promo assets, and commissions", "Vendor and affiliate dashboards with marketplace discovery"],
      workflow: ["Connect Stripe or PayPal and build the sales funnel", "Publish checkout and affiliate tools", "Pay affiliates and review revenue"],
      related: ["courses", "clickcampaigns", "mailbaser"]
    },
    {
      slug: "webinarbaser",
      name: "Webinar",
      route: "/webinar/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Webinar",
      tier: "included",
      category: "Campaigns & Strategy",
      status: "available",
      flagship: false,
      theme: "coral",
      eyebrow: "Automated + simulated-live webinars",
      tagline: "Turn one presentation into a complete webinar campaign.",
      description: "Build registration pages, schedule automated or simulated-live sessions, configure audience moments, send reminders and follow-up, publish replays, and review engagement.",
      features: ["Automated, simulated-live, and replay webinar experiences", "Registration, reminders, polls, offers, and presenter controls", "Watch-time, attendance, engagement, and replay analytics"],
      workflow: ["Build the event path", "Schedule the automated experience", "Follow up and review engagement"],
      related: ["mailbaser", "clickcampaigns", "videoplayer"]
    },
    {
      slug: "ab-lincoln",
      name: "Testing",
      route: "/testing/",
      publicSite: "https://app.example.com/",
      publicSiteName: "Testing",
      tier: "included",
      category: "Campaigns & Strategy",
      status: "available",
      flagship: false,
      theme: "lilac",
      eyebrow: "Practical conversion testing",
      tagline: "Stop guessing which page, link, or idea works better.",
      description: "Compare full pages, individual page elements, tracked links, and traffic routes with lift, confidence, attribution health, and a plain-English recommendation.",
      features: ["Full-page split tests across two or more URLs", "Headline, button, color, font, and image experiments", "Tracked links, rotators, conversion pixels, and plain-English results"],
      workflow: ["Choose the variant and conversion", "Route traffic and record results", "Review the evidence and decide"],
      related: ["pagebuilder", "clickcampaigns", "funnelmapper"]
    }
  ];

  const productMetadata = {
    brandbaser: { appUrl: "https://app.example.com/dashboard", visualSource: "html-ui-composition", aiMechanism: "Source-grounded brand intelligence, ICP, hooks, and visual-direction generation", menuGroup: "campaigns", icon: "brand", menuOrder: 20, navDetail: "Reusable brand and audience intelligence" },
    clickcampaigns: { appUrl: "https://app.example.com/api/login?returnTo=%2Fwelcome", visualSource: "verified-ui-composition", aiMechanism: "Alex coordinates 20+ software specialist roles through editable campaign artifacts", menuGroup: "campaigns", icon: "campaigns", menuOrder: 10, navDetail: "Your AI campaign team" },
    pagebuilder: { appUrl: "https://app.example.com/", visualSource: "html-ui-composition", aiMechanism: "Brand-aware AI drafting inside visual, block, and code editing workflows", menuGroup: "websites", icon: "page", menuOrder: 10, navDetail: "Brand-aware pages and funnels" },
    appbuilder: { appUrl: "https://app.example.com/", visualSource: "copy-only-pending-capture", aiMechanism: "An AI assistant writes the screens, logic, and database tables of a standard Next.js application from a plain-English description", menuGroup: "websites", icon: "appbuilder", menuOrder: 15, navDetail: "Working apps from a description" },
    courses: { appUrl: "https://app.example.com/dashboard", visualSource: "html-ui-composition", aiMechanism: "AI curriculum generation from five supported source types with human review", menuGroup: "commerce", icon: "courses", menuOrder: 10, navDetail: "AI course builder, community, and live learning" },
    imager: { appUrl: "https://app.example.com/dashboard", visualSource: "existing-art-directed-assets", aiMechanism: "Model-aware image generation, editing, reference transfer, presets, and comparison", menuGroup: "media", icon: "image", menuOrder: 20, navDetail: "AI campaign visuals and editing" },
    creatorstudio: { appUrl: "https://app.example.com/", visualSource: "existing-art-directed-assets", aiMechanism: "Seven guided AI production studios for video and visual content formats", menuGroup: "media", icon: "studio", menuOrder: 10, navDetail: "Seven focused AI content studios" },
    mailbaser: { appUrl: "https://app.example.com/login", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Email creation plus rules-based forms, sequences, segmentation, and automation", menuGroup: "campaigns", icon: "mail", menuOrder: 45, navDetail: "Email marketing, forms, and automation" },
    mystore: { appUrl: "https://app.example.com/admin", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Commerce workflow inside the AI-powered suite; no native generative-AI claim approved", menuGroup: "commerce", icon: "store", menuOrder: 20, navDetail: "Storefront, checkout, and orders" },
    invoicer: { appUrl: "https://app.example.com/app", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Billing workflow inside the AI-powered suite; no native generative-AI claim approved", menuGroup: "leads", icon: "invoice", menuOrder: 50, navDetail: "Invoices, payments, and records" },
    blogbaser: { appUrl: "https://app.example.com/", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "AI research, drafting, voice, evergreen/news automation, and Local SEO workflows", menuGroup: "websites", icon: "blog", menuOrder: 20, navDetail: "Automated AI publishing and local SEO" },
    videoplayer: { appUrl: "https://app.example.com/", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Conversion and analytics workflow inside the AI-powered suite; no native generative-AI claim approved", menuGroup: "media", icon: "video", menuOrder: 30, navDetail: "Turn video into a campaign" },
    chatbaser: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Configurable AI agents grounded in approved file and direct-text knowledge", menuGroup: "operations", icon: "chat", menuOrder: 10, navDetail: "Knowledge-grounded AI agents" },
    hdhelpdesk: { appUrl: "https://app.example.com/my-helpdesks", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Support workflow inside the AI-powered suite; newer AI assistance remains held", menuGroup: "operations", icon: "help", menuOrder: 20, navDetail: "Tickets, live chat, and customer portals" },
    quizfunnels: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Branching and outcome logic; newer AI Insight remains held", menuGroup: "campaigns", icon: "quiz", menuOrder: 40, navDetail: "Quizzes that guide the next step" },
    funnelmapper: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Deterministic funnel simulation from user-entered assumptions, not generative AI", menuGroup: "campaigns", icon: "funnel", menuOrder: 30, navDetail: "Map and simulate the customer journey" },
    affiliatepages: { appUrl: "https://app.example.com/scaleplus", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Brand-grounded AI generation across 14 focused affiliate-page section workflows", menuGroup: "commerce", icon: "affiliate", menuOrder: 40, navDetail: "AI affiliate recommendation pages" },
    "pipeleads-finder": { appUrl: "https://app.example.com/lead-search/new-search", visualSource: "verified-ui-composition-pending-capture", socialImage: "/images/social/pipeleads.webp", aiMechanism: "Five search modes plus optional enrichment, knowledge-based scoring, and per-lead AI actions", menuGroup: "leads", icon: "leads", menuOrder: 10, navDetail: "Find, enrich, score, and organize leads" },
    "pipeleads-outreach-agent": { appUrl: "https://app.example.com/", visualSource: "verified-local-capture-sample-workspace", socialImage: "/images/social/pipeleads.webp", aiMechanism: "Writes each lead a three-email sequence on the customer's own AI plan through a desktop helper, checks every email with fixed rules before it can be sent, sorts replies and drafts answers; nothing is sent without approval unless autopilot is on", menuGroup: "leads", icon: "outreach", menuOrder: 15, navDetail: "AI cold email that waits for your approval" },
    "pipeleads-crm": { appUrl: "https://app.example.com/", visualSource: "verified-ui-screenshots", socialImage: "/images/social/pipeleads.webp", aiMechanism: "Sales Suite Agent answers questions over live CRM data, prepares changes a person approves, and drafts switched-off workflows; workflows run on 27 triggers", menuGroup: "leads", icon: "pipeline", menuOrder: 20, navDetail: "Visual sales pipeline and client records" },
    projectbaser: { appUrl: "https://app.example.com/pm/boards", visualSource: "verified-ui-screenshots", aiMechanism: "Sales Suite Agent answers questions about boards and cards, prepares card changes a person approves, and drafts switched-off workflows", menuGroup: "operations", icon: "project", menuOrder: 30, navDetail: "Boards, cards, and delivery workflows" },
    calendarbug: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Scheduling workflow inside the AI-powered suite; no native generative-AI claim approved", menuGroup: "leads", icon: "calendar", menuOrder: 30, navDetail: "Branded scheduling and booking" },
    docsigner: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "AI-assisted document discovery and interviews with user-controlled preparation and signing", menuGroup: "leads", icon: "signer", menuOrder: 40, navDetail: "AI documents and signatures" },
    scalegpts: { appUrl: "https://app.example.com/", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Focused and custom GPT tools with knowledge, capabilities, and persistent conversations", menuGroup: "operations", icon: "gpts", menuOrder: 40, navDetail: "Focused AI tools for repeatable jobs" },
    highticketgpt: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "AI-guided VSL generation and source-preserving sales-script customization", menuGroup: "media", icon: "copy", menuOrder: 40, navDetail: "AI VSL and sales-script workflows" },
    tosdocs: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Template-driven document workflow; no legal-compliance or native generative-AI claim approved", menuGroup: "operations", icon: "legal", menuOrder: 50, navDetail: "Website documents and cookie banners" },
    scalegg: { appUrl: "https://app.example.com", visualSource: "html-ui-composition", aiMechanism: "Commerce and affiliate workflow inside the AI-powered suite; no native generative-AI claim approved", menuGroup: "commerce", icon: "commerce", menuOrder: 30, navDetail: "Checkout, funnels, and your affiliates" },
    webinarbaser: { appUrl: "https://app.example.com/login", visualSource: "html-ui-composition", aiMechanism: "Automated and simulated-live webinar workflow; no true-live or generative-AI claim approved", menuGroup: "media", icon: "webinar", menuOrder: 50, navDetail: "Automated webinar campaigns" },
    "ab-lincoln": { appUrl: "https://app.example.com/login", visualSource: "html-ui-composition", aiMechanism: "Rules and statistics-based testing; not a generative-AI product", menuGroup: "operations", icon: "split", menuOrder: 60, navDetail: "Pages, links, and split tests" }
  };

  const generatedProductPages = new Set(["scalegg", "mailbaser", "webinarbaser", "ab-lincoln"]);
  products.forEach((product) => {
    Object.assign(product, productMetadata[product.slug] || {});
    product.officialSite = product.publicSite || null;
    product.summary = product.description;
    product.pageTemplate = generatedProductPages.has(product.slug)
      ? "generated"
      : (["pipeleads-finder", "pipeleads-crm"].includes(product.slug) ? "shared" : "bespoke");
  });

  const productGroups = [
    { id: "campaigns", tone: "coral", icon: "campaign", title: "Campaigns & strategy", helper: "Plan what to say", order: 10 },
    { id: "websites", tone: "lilac", icon: "websites", title: "Websites & audience", helper: "Publish and follow up", order: 20 },
    { id: "media", tone: "navy", icon: "media", title: "Content & media", helper: "Create and present", order: 30 },
    { id: "commerce", tone: "lime", icon: "learning", title: "Courses & commerce", helper: "Teach, sell and get paid", order: 40 },
    { id: "leads", tone: "peach", icon: "leads", title: "Leads & clients", helper: "Find and serve customers", order: 50 },
    { id: "operations", tone: "mint", icon: "operations", title: "AI & operations", helper: "Keep the work moving", order: 60 }
  ];

  const featurePages = [
    {
      slug: "ideal-client-profile-generator", name: "Ideal Client Profile", route: "/ideal-client-profile/", parentSlug: "clickcampaigns", tier: "included", status: "available", category: "Campaigns & Strategy", menuGroup: "campaigns", icon: "profile", menuOrder: 15, theme: "lilac", visualSource: "verified-ui-composition-pending-authenticated-capture", officialSite: "https://app.example.com/ideal-client-profiles/how-it-works", aiMechanism: "Source-grounded Buyer Intelligence: proposed customer contexts, editable profiles, 32 4P angles, and campaign concepts", navDetail: "Buyer Intelligence inside Campaigns", eyebrow: "Buyer Intelligence inside Campaigns", tagline: "Turn saved brand knowledge into buyer profiles, 4P angles, and campaign ideas.", description: "Start from an approved Campaigns BrandKit, imported BrandBase document, or Brands ICP project. Review the customer-profile hypotheses, edit all 32 Pain–Problem–Path–Prize angles, then expand only the concepts worth testing.", features: ["Four proposed contexts in the direct creation path", "32 saved 4P angles for a completed set", "12 concept formats with editable, expandable artifacts"], workflow: ["Choose the approved source", "Edit the profile and 4P angles", "Expand only the concepts worth testing"]
    },
    {
      slug: "click-ads", name: "Ads", route: "/ads/", parentSlug: "clickcampaigns", tier: "included", status: "available", category: "Campaigns & Strategy", menuGroup: "campaigns", icon: "clickads", menuOrder: 16, theme: "magenta", visualSource: "verified-local-capture-sample-campaign", officialSite: "https://app.example.com/api/login?returnTo=%2Fads", aiMechanism: "An 11-step guided wizard that writes the Ideal Client Profile, Unique Mechanism, No-Fail Offer, lead magnet titles, headlines and ad copy, places each ad on a proven image design, and builds the landing page and optional follow-up emails", navDetail: "Facebook ad campaigns inside Campaigns", eyebrow: "Facebook ads inside Campaigns", tagline: "Turn your brand into a ready-to-run Facebook ad campaign, one step at a time.", description: "Start from your brand kit. Ads walks you through 11 plain-English steps: your product, the one person you speak to, the reason it works, an offer that is easy to say yes to, headlines, ad copy, ad pictures from a gallery of proven designs, the landing page and optional follow-up emails.", features: ["11 guided steps with a green check on each", "A gallery of 263 ready-made image ad designs", "Landing page export and optional follow-up emails"], workflow: ["Bring in your brand kit", "Pick the copy and pictures you like", "Export the page and launch the ads"]
    },
    {
      slug: "forms", name: "Forms", route: "/forms/", parentSlug: "mailbaser", tier: "included", status: "available", category: "Websites & Audience", menuGroup: "websites", icon: "forms", menuOrder: 45, theme: "mint", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Rules-based audience capture inside Mail; not a separate generative-AI product", navDetail: "Forms inside Mail", eyebrow: "Audience capture inside Mail", tagline: "Collect the lead and trigger the right Mail action.", description: "Start from 25 templates or a blank canvas. Publish a hosted or embedded form, then connect each submission to the supported lists, tags, sequences, notifications, and redirects you choose.", features: ["25 starting templates plus blank canvas", "Hosted and embedded form paths", "Opt-in actions and submission reporting"], workflow: ["Design the form", "Choose the opt-in action", "Publish and review submissions"]
    },
    {
      slug: "automations", name: "Automations", route: "/automations/", parentSlug: "mailbaser", tier: "included", status: "available", category: "Campaigns & Strategy", menuGroup: "campaigns", icon: "automation", menuOrder: 47, theme: "lilac", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Visual trigger, condition, delay, and action workflows inside Mail; not a separate generative-AI product", navDetail: "Automations inside Mail", eyebrow: "Visual workflows inside Mail", tagline: "Make the next audience action happen for a clear reason.", description: "Build visible Mail workflows from supported triggers, conditions, delays, and actions. Activate the path only after you can explain exactly why each contact moves.", features: ["Supported trigger and action nodes", "Conditions, delays, and branching", "Run history and workflow control"], workflow: ["Choose the trigger", "Build and validate the path", "Activate and inspect each run"]
    },
    {
      slug: "dynamic-sequencing-follow-up", name: "Sequences", route: "/sequences/", parentSlug: "mailbaser", tier: "included", status: "available", category: "Campaigns & Strategy", menuGroup: "campaigns", icon: "sequence", menuOrder: 50, theme: "cream", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Behavior-aware sequence rules and follow-up timing inside Mail", navDetail: "Sequences inside Mail", eyebrow: "Behavior-aware sequences inside Mail", tagline: "Follow up from what the contact did—not just the date.", description: "Build reusable email sequences, set the delays, and use supported list, tag, form, and condition rules to control the next message or audience action.", features: ["Reusable multi-step email sequences", "Timing and supported behavior rules", "Connected contact, tag, and automation state"], workflow: ["Build the email and delay steps", "Set entry and branch rules", "Activate and review execution"]
    },
    {
      slug: "localsparkseo", name: "Local SEO", route: "/local-seo/", parentSlug: "blogbaser", tier: "included", status: "available", category: "Websites & Audience", menuGroup: "websites", icon: "local", menuOrder: 25, theme: "peach", visualSource: "verified-ui-composition-pending-capture", officialSite: "https://app.example.com/", aiMechanism: "AI local keyword clustering, local page drafting, and AI quality scoring inside Blog", navDetail: "Local search pages inside Blog", eyebrow: "Local search pages inside Blog", tagline: "Turn one business profile into a full set of reviewed local pages.", description: "Set up the business once. Local SEO researches local keyword clusters, drafts a page for each one you approve, scores every draft for thin or duplicate content, and schedules the pages you trust.", features: ["Five-step business setup and AI keyword clusters", "Complete local pages with FAQs, local signals, and schema", "Quality scoring, a 30% publishing gate, and drip scheduling"], workflow: ["Describe the business and service area", "Approve the keyword clusters worth a page", "Score, preview, and schedule each page"]
    },
    {
      slug: "proof-widget", name: "Proof Widget", route: "/proof-widget/", parentSlug: "scalegg", tier: "included", status: "available", category: "Courses & Commerce", menuGroup: "commerce", icon: "proof", menuOrder: 35, theme: "coral", visualSource: "verified-ui-composition-pending-privacy-review", aiMechanism: "Rules-based recent-sale display using completed sales; not a generative-AI product", navDetail: "Real-sale proof inside Pay", eyebrow: "Recent-sale proof inside Pay", tagline: "Show real completed-sale activity without fake notifications.", description: "Turn eligible Pay sales records into a privacy-safe site notification with an anonymized first name and last initial. Real data only, and no publishing before privacy and legal approval.", features: ["Completed-sale activity only", "First-name and last-initial anonymization", "Site widget controls subject to privacy review"], workflow: ["Connect eligible completed sales", "Choose the anonymized display", "Publish only after required review"]
    }
  ];

  const pricingCheckoutUrl = "/pricing/";

  const allProductSlugs = [
    "clickcampaigns", "pagebuilder", "mystore", "courses", "scalegg",
    "mailbaser", "blogbaser", "videoplayer", "webinarbaser", "creatorstudio",
    "imager", "brandbaser", "scalegpts", "highticketgpt", "tosdocs",
    "quizfunnels", "funnelmapper", "affiliatepages", "ab-lincoln",
    "pipeleads-finder", "pipeleads-outreach-agent", "pipeleads-crm", "calendarbug", "invoicer", "docsigner",
    "chatbaser", "hdhelpdesk", "projectbaser", "appbuilder"
  ];

  const plans = [
    {
      id: "platform",
      name: "The CRM Platform",
      monthly: 99,
      annual: null,
      creditsMonthly: null,
      billingNote: "Billed monthly",
      description: "Every app, Agent Native, and Superpowers, included in one plan.",
      platformItems: [
        "Every app in The CRM Platform",
        "Agent-native apps and the Superpowers plugin",
        "Included in your plan"
      ],
      inherits: null,
      products: allProductSlugs,
      cta: "Get The CRM Platform",
      ctaDestination: "/pricing/",
      featured: true,
      visibility: "public"
    }
  ];

  const offers = {
    pricing: {
      id: "pricing",
      route: "/pricing/",
      visibility: "public",
      indexable: true,
      access: "public",
      cta: pricingCheckoutUrl
    }
  };

  const catalogFacts = {
    lastVerified: "2026-11-18",
    availableNow: 30,
    listedTotal: 30,
    exactCountSentence: "All 30 The CRM Platform apps are available now."
  };

  const routes = {
    public: ["/", "/products/", "/solutions/", "/premium-templates/", "/pricing/", "/integrations-and-automations/", "/features/smart-forms/", "/team-and-workspaces/", "/plugins/", "/plugins/developers/", "/agent-native/", "/platform-services/", "/compare/", "/about/", "/articles/", "/articles/winning-with-ai-business-operating-system/", "/articles/ai-tool-sprawl-connected-marketing-workflow/", "/articles/winning-with-ai-modern-marketing-team/", "/articles/90-day-ai-adoption-roadmap-small-business/", "/brand-kit/"],
    productChooser: { route: "/sales-suite/", purpose: "Choose between LeadFinder, Outreach Agent and CRM", indexable: true },
    private: [],
    previews: [],
    legacy: [],
    redirects: [
      { from: "/pay/", to: "/pay", status: 301 },
      { from: "/future-of-marketing/", to: "/campaigns/", status: 301 },
      { from: "/customize-your-order/", to: "/pricing/", status: 301 },
      { from: "/checkout-go/", to: "/pricing/", status: 301 },
      { from: "/checkout-go-new/", to: "/pricing/", status: 301 },
      { from: "/affiliate/", to: "https://app.example.com/affiliate/dashboard", status: 301 },
      { from: "/affiliates/", to: "https://app.example.com/affiliate/dashboard", status: 301 },
      { from: "/affiliate/link", to: "https://app.example.com/affiliate/links", status: 301 },
      { from: "/affiliate/link/", to: "https://app.example.com/affiliate/links", status: 301 }
    ],
    pendingDecision: []
  };

  // Public navigation follows the dashboard app sections and intent groups.
  // Repeated app memberships are intentional; account-only legacy entries stay in the dashboard.
  const navigation = {
    "appSections": [
      {
        "id": "core",
        "title": "Core Applications",
        "tone": "coral",
        "icon": "campaign",
        "headline": "Your everyday essentials.",
        "description": "Plan the campaign, make the sale, and keep the business moving.",
        "slugs": [
          "scalegg",
          "mailbaser",
          "pagebuilder",
          "courses",
          "clickcampaigns",
          "click-ads",
          "mystore",
          "blogbaser",
          "videoplayer",
          "webinarbaser"
        ]
      },
      {
        "id": "sales-marketing",
        "title": "Sales & Marketing",
        "tone": "peach",
        "icon": "funnel",
        "headline": "Turn attention into action.",
        "description": "Build the offer, grow your audience, and give every customer a next step.",
        "slugs": [
          "scalegg",
          "pagebuilder",
          "mailbaser",
          "courses",
          "mystore",
          "webinarbaser",
          "click-ads",
          "ab-lincoln",
          "quizfunnels",
          "funnelmapper",
          "invoicer"
        ]
      },
      {
        "id": "crm-client-services",
        "title": "CRM & Client Services",
        "tone": "mint",
        "icon": "leads",
        "headline": "From first hello to happy client.",
        "description": "Find the right people, keep the conversation moving, and deliver the work.",
        "slugs": [
          "pipeleads-finder",
          "pipeleads-outreach-agent",
          "pipeleads-crm",
          "projectbaser",
          "calendarbug",
          "invoicer",
          "docsigner"
        ]
      },
      {
        "id": "websites-blogs",
        "title": "Websites & Blogs",
        "tone": "coral",
        "icon": "websites",
        "headline": "Give your ideas a home.",
        "description": "Create your website, publish useful content, and help the right people find it.",
        "slugs": [
          "clickcampaigns",
          "pagebuilder",
          "blogbaser",
          "localsparkseo",
          "affiliatepages"
        ]
      },
      {
        "id": "content-creative",
        "title": "Content & Creative",
        "tone": "lilac",
        "icon": "media",
        "headline": "Make something worth seeing.",
        "description": "Create campaigns, apps, articles, images, and video with a clear direction.",
        "slugs": [
          "clickcampaigns",
          "click-ads",
          "appbuilder",
          "blogbaser",
          "localsparkseo",
          "imager",
          "creatorstudio"
        ]
      },
      {
        "id": "ai-branding",
        "title": "AI Tools & Branding",
        "tone": "navy",
        "icon": "studio",
        "headline": "Bring your brand to every job.",
        "description": "Give your AI the context, voice, and tools to make the work yours.",
        "slugs": [
          "clickcampaigns",
          "appbuilder",
          "brandbaser",
          "pipeleads-finder",
          "pipeleads-outreach-agent",
          "scalegpts",
          "highticketgpt",
          "tosdocs"
        ]
      },
      {
        "id": "help-desk-ops",
        "title": "Help Desk & Ops",
        "tone": "mint",
        "icon": "operations",
        "headline": "Take care of what comes next.",
        "description": "Answer questions, support customers, and keep the team moving together.",
        "slugs": [
          "chatbaser",
          "hdhelpdesk",
          "projectbaser"
        ]
      }
    ],
    "taskSections": [
      {
        "id": "marketing",
        "title": "Marketing",
        "tone": "coral",
        "icon": "campaign",
        "headline": "What are you working on?",
        "description": "Start with the job. Find the app that helps you finish it.",
        "items": [
          {
            "id": "mailbaser",
            "name": "Mail",
            "appSlug": "mailbaser",
            "area": "Email Marketing"
          },
          {
            "id": "mailbaser-autoresponder",
            "name": "Autoresponder & Broadcasts",
            "appSlug": "mailbaser",
            "area": "Email Marketing",
            "route": "/mail/"
          },
          {
            "id": "mailbaser-sequences",
            "name": "Email Sequence Builder",
            "appSlug": "mailbaser",
            "area": "Email Marketing",
            "route": "/sequences/"
          },
          {
            "id": "mailbaser-automations",
            "name": "Rich Email Automations",
            "appSlug": "mailbaser",
            "area": "Email Marketing",
            "route": "/automations/"
          },
          {
            "id": "mailbaser-segments",
            "name": "Audience Segments",
            "appSlug": "mailbaser",
            "area": "Email Marketing"
          },
          {
            "id": "automated-webinars",
            "name": "Run Automated Webinars",
            "appSlug": "webinarbaser",
            "area": "Webinars"
          },
          {
            "id": "ab-testing",
            "name": "A/B Test Pages & Offers",
            "appSlug": "ab-lincoln",
            "area": "A/B Testing"
          },
          {
            "id": "full-campaign",
            "name": "Create a Full Campaign",
            "appSlug": "clickcampaigns",
            "area": "Campaigns"
          },
          {
            "id": "facebook-ads",
            "name": "Build a Facebook Ad Campaign",
            "appSlug": "click-ads",
            "area": "Ads & Social"
          },
          {
            "id": "paid-ads",
            "name": "Launch Paid Ads",
            "appSlug": "click-ads",
            "area": "Ads & Social"
          },
          {
            "id": "ad-copy",
            "name": "Write Ads & Hooks",
            "appSlug": "clickcampaigns",
            "area": "Campaigns"
          },
          {
            "id": "email-copy",
            "name": "Email Sequences & Copy",
            "appSlug": "clickcampaigns",
            "area": "Campaigns"
          },
          {
            "id": "webinars-slides",
            "name": "Webinars & Slides",
            "appSlug": "clickcampaigns",
            "area": "Campaigns"
          },
          {
            "id": "vsl-scripts",
            "name": "VSL & Sales Scripts",
            "appSlug": "clickcampaigns",
            "area": "Campaigns"
          },
          {
            "id": "build-funnels",
            "name": "Build a Funnel",
            "appSlug": "clickcampaigns",
            "area": "Funnels"
          },
          {
            "id": "landing-pages",
            "name": "Landing Pages",
            "appSlug": "clickcampaigns",
            "area": "Landing Pages"
          },
          {
            "id": "social-content",
            "name": "Social & Community Content",
            "appSlug": "clickcampaigns",
            "area": "Ads & Social"
          },
          {
            "id": "pr-influencer",
            "name": "PR & Influencer Campaigns",
            "appSlug": "clickcampaigns",
            "area": "Ads & Social"
          },
          {
            "id": "quiz-funnels",
            "name": "Quiz Lead Funnels",
            "appSlug": "quizfunnels",
            "area": "Lead Capture"
          },
          {
            "id": "lead-magnet",
            "name": "Create a Lead Magnet",
            "appSlug": "clickcampaigns",
            "area": "Lead Capture"
          },
          {
            "id": "journey-maps",
            "name": "Map Customer Journeys",
            "appSlug": "funnelmapper",
            "area": "Planning"
          },
          {
            "id": "tracking-pixels",
            "name": "Set Up Tracking & Pixels",
            "appSlug": "clickcampaigns",
            "area": "Planning"
          }
        ]
      },
      {
        "id": "commerce",
        "title": "Sell & Get Paid",
        "tone": "lime",
        "icon": "commerce",
        "headline": "Turn your offer into income.",
        "description": "Choose the selling, course, affiliate, or billing job in front of you.",
        "items": [
          {
            "id": "sell-digital",
            "name": "Sell Digital Products",
            "appSlug": "scalegg",
            "area": "Sell Digital Products"
          },
          {
            "id": "sell-with-affiliates",
            "name": "Sell with Affiliates",
            "appSlug": "scalegg",
            "area": "Sell Digital Products"
          },
          {
            "id": "launch-store",
            "name": "Launch a Store",
            "appSlug": "mystore",
            "area": "Store"
          },
          {
            "id": "order-bumps",
            "name": "Order Bumps & Discounts",
            "appSlug": "mystore",
            "area": "Store"
          },
          {
            "id": "scalegg-recruit",
            "name": "Recruit an Affiliate Army",
            "appSlug": "scalegg",
            "area": "Affiliates"
          },
          {
            "id": "scalegg-earn",
            "name": "Earn as an Affiliate",
            "appSlug": "scalegg",
            "area": "Affiliates"
          },
          {
            "id": "host-courses",
            "name": "Host Courses",
            "appSlug": "courses",
            "area": "Courses & Community"
          },
          {
            "id": "community",
            "name": "Build a Community",
            "appSlug": "courses",
            "area": "Courses & Community"
          },
          {
            "id": "invoicing",
            "name": "Invoices & Payments",
            "appSlug": "invoicer",
            "area": "Billing"
          },
          {
            "id": "recurring-billing",
            "name": "Recurring Billing",
            "appSlug": "invoicer",
            "area": "Billing"
          }
        ]
      },
      {
        "id": "websites",
        "title": "Websites & Blogs",
        "tone": "coral",
        "icon": "websites",
        "headline": "Build your home on the web.",
        "description": "Create the pages, publish the content, and grow your presence.",
        "items": [
          {
            "id": "brand-website",
            "name": "Build a Brand Website",
            "appSlug": "clickcampaigns",
            "area": "Website"
          },
          {
            "id": "manage-pages",
            "name": "Iterate & Manage Your Site",
            "appSlug": "pagebuilder",
            "area": "Website"
          },
          {
            "id": "import-pages",
            "name": "Import & Clone Pages",
            "appSlug": "pagebuilder",
            "area": "Website"
          },
          {
            "id": "website-funnels",
            "name": "Build a Funnel",
            "appSlug": "clickcampaigns",
            "area": "Funnels"
          },
          {
            "id": "website-landing-pages",
            "name": "Landing Pages",
            "appSlug": "clickcampaigns",
            "area": "Landing Pages"
          },
          {
            "id": "auto-blogging",
            "name": "Auto-Blogging",
            "appSlug": "blogbaser",
            "area": "Blogging"
          },
          {
            "id": "knowledge-base",
            "name": "Knowledge Base",
            "appSlug": "blogbaser",
            "area": "Blogging"
          },
          {
            "id": "local-spark",
            "name": "Local SEO",
            "appSlug": "blogbaser",
            "area": "SEO",
            "route": "/local-seo/"
          },
          {
            "id": "affiliate-reviews",
            "name": "AI Affiliate Review Blogs",
            "appSlug": "blogbaser",
            "area": "Affiliate Pages"
          },
          {
            "id": "affiliate-sites",
            "name": "Affiliate Sites for WordPress",
            "appSlug": "affiliatepages",
            "area": "Affiliate Pages"
          }
        ]
      },
      {
        "id": "creative",
        "title": "Content & Creative",
        "tone": "lilac",
        "icon": "media",
        "headline": "Bring your ideas to life.",
        "description": "Make the images, video, and creative your next campaign needs.",
        "items": [
          {
            "id": "ai-images",
            "name": "Generate AI Images",
            "appSlug": "imager",
            "area": "Images"
          },
          {
            "id": "headshots",
            "name": "Studio & YouTube Headshots",
            "appSlug": "imager",
            "area": "Images"
          },
          {
            "id": "mockups",
            "name": "Product Mockups",
            "appSlug": "imager",
            "area": "Images"
          },
          {
            "id": "diagrams",
            "name": "Process & Mind Maps",
            "appSlug": "creatorstudio",
            "area": "Images"
          },
          {
            "id": "storyboard-studio",
            "name": "Storyboard Studio",
            "appSlug": "creatorstudio",
            "area": "Video"
          },
          {
            "id": "ugc-ads",
            "name": "UGC Video Ads",
            "appSlug": "creatorstudio",
            "area": "Video"
          },
          {
            "id": "video-hosting",
            "name": "Branded Video Hosting",
            "appSlug": "videoplayer",
            "area": "Video"
          },
          {
            "id": "yt-thumbnails",
            "name": "YouTube Thumbnail Creator",
            "appSlug": "imager",
            "area": "Thumbnails"
          },
          {
            "id": "thumbnails-from-video",
            "name": "Thumbnails from Any Video",
            "appSlug": "creatorstudio",
            "area": "Thumbnails"
          }
        ]
      },
      {
        "id": "sales",
        "title": "Sales & CRM",
        "tone": "peach",
        "icon": "leads",
        "headline": "Move the conversation forward.",
        "description": "Find prospects, manage deals, book meetings, and get the paperwork signed.",
        "items": [
          {
            "id": "find-prospects",
            "name": "Find Ideal Prospects",
            "appSlug": "pipeleads-finder",
            "area": "Prospecting"
          },
          {
            "id": "ai-outreach",
            "name": "AI Outreach & Follow-Ups",
            "appSlug": "pipeleads-outreach-agent",
            "area": "Outreach"
          },
          {
            "id": "pipelines",
            "name": "Sales Pipelines",
            "appSlug": "pipeleads-crm",
            "area": "Pipeline"
          },
          {
            "id": "deal-analytics",
            "name": "Deal Tracking & Analytics",
            "appSlug": "pipeleads-crm",
            "area": "Pipeline"
          },
          {
            "id": "booking-links",
            "name": "Booking Links",
            "appSlug": "calendarbug",
            "area": "Scheduling"
          },
          {
            "id": "no-shows",
            "name": "Reduce No-Shows",
            "appSlug": "calendarbug",
            "area": "Scheduling"
          },
          {
            "id": "esignatures",
            "name": "Contracts & E-Signatures",
            "appSlug": "docsigner",
            "area": "Documents"
          }
        ]
      },
      {
        "id": "support",
        "title": "Your Help Desk",
        "tone": "mint",
        "icon": "help",
        "headline": "Be there for your customers.",
        "description": "Help people find answers and give your support team a clear next step.",
        "items": [
          {
            "id": "site-chatbot",
            "name": "AI Chatbot for Your Site",
            "appSlug": "chatbaser",
            "area": "AI Chatbots"
          },
          {
            "id": "help-centers",
            "name": "Help Centers",
            "appSlug": "chatbaser",
            "area": "AI Chatbots"
          },
          {
            "id": "ticketing",
            "name": "Smart Ticketing",
            "appSlug": "hdhelpdesk",
            "area": "Help Desk"
          },
          {
            "id": "ai-answers",
            "name": "AI Pre-Answered Tickets",
            "appSlug": "hdhelpdesk",
            "area": "Help Desk"
          }
        ]
      },
      {
        "id": "ai-tools",
        "title": "Brand & AI Tools",
        "tone": "navy",
        "icon": "studio",
        "headline": "Make the work sound like you.",
        "description": "Build brand context, use AI assistants, and organize the work.",
        "items": [
          {
            "id": "brand-dna",
            "name": "Define Your Brand DNA",
            "appSlug": "brandbaser",
            "area": "Brand DNA"
          },
          {
            "id": "icp",
            "name": "Ideal Client Profiles",
            "appSlug": "brandbaser",
            "area": "Brand DNA"
          },
          {
            "id": "design-kit",
            "name": "Brand Design Kit & DESIGN.md",
            "appSlug": "brandbaser",
            "area": "Brand DNA"
          },
          {
            "id": "custom-assistants",
            "name": "Custom AI Assistants",
            "appSlug": "scalegpts",
            "area": "AI Assistants"
          },
          {
            "id": "high-ticket-copy",
            "name": "High-Ticket Sales Copy",
            "appSlug": "highticketgpt",
            "area": "Sales Copy"
          },
          {
            "id": "webinar-scripts",
            "name": "Webinar & Email Scripts",
            "appSlug": "highticketgpt",
            "area": "Sales Copy"
          },
          {
            "id": "legal-docs",
            "name": "Terms & Privacy Policies",
            "appSlug": "tosdocs",
            "area": "Legal"
          },
          {
            "id": "build-apps",
            "name": "Build an App with AI",
            "appSlug": "appbuilder",
            "area": "Productivity"
          },
          {
            "id": "projects",
            "name": "Project Management",
            "appSlug": "projectbaser",
            "area": "Productivity"
          }
        ]
      }
    ]
  };

  return { products, productGroups, featurePages, plans, offers, routes, catalogFacts, navigation };
});
