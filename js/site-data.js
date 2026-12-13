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
      eyebrow: "Start with your business",
      tagline: "Respond to 27 questions one time and every campaign draws on the same brand facts.",
      description: "Your voice, offers, audience, and look become a single reusable reference, and you check it before any campaign relies on it.",
      features: ["Brand knowledgebase built from 27 questions", "Positioning and ideal client profiles", "Brand kits that connected workflows can reuse"],
      workflow: ["Work through the 27 questions", "Check the brand and buyer findings", "Carry forward only what you sign off on"],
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
      eyebrow: "Map out the campaign",
      tagline: "Hand a single brief to an AI campaign team that holds the entire launch together.",
      description: "Built into Campaigns, Alex is the AI Campaign Marketing Strategist, directing 20+ software specialist roles in a single editable campaign workspace that keeps versions.",
      features: ["An AI Campaign Manager and 20+ specialist roles", "Campaign Wizard and chat-style CoWork", "Campaign artifacts you can edit, with version history"],
      workflow: ["Tell Alex what the campaign should achieve", "Sign off on the plan and who does what", "Check each artifact before it goes out"],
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
      eyebrow: "Put the offer online",
      tagline: "Let AI build a website that knows your brand, and the files are yours to keep.",
      description: "Pick an art-directed design system, add your brand and offer, refine it through chat, visual controls, or code, and export the finished files.",
      features: ["75 design systems included", "108 blocks in 18 categories", "Edit visually, by chat, or in code"],
      workflow: ["Pick a full design system", "Build with your brand context loaded", "Check mobile, SEO, and each file"],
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
      eyebrow: "Create the application",
      tagline: "Say what app you want and receive a working one, complete with sign-in and a database.",
      description: "Explain an app in everyday language and an AI assistant produces a functioning web application. Sign-in, a dedicated database, email, file uploads, and payments come already set up.",
      features: ["Every new app starts with sign-in and a database", "What you preview is the live app itself", "Publish with one button, hosting included"],
      workflow: ["Explain the app in everyday words", "Try the live app while it is being built", "Launch it at its own web address"],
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
      eyebrow: "Deliver the results",
      tagline: "AI turns your source material into a course you can edit.",
      description: "The Courses AI builder arranges your approved source material into a curriculum. You edit every level, then teach with courses, community, quizzes, certificates, and live sessions.",
      features: ["Curriculum structure drafted with AI", "Courses, community, and live sessions together", "Quizzes, certificates, and progress tracking"],
      workflow: ["Pick from five source paths", "Revise the generated curriculum", "Teach it, then improve it"],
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
      eyebrow: "Make the visuals",
      tagline: "Generate, edit, compare, and finalize campaign images in a single AI workspace.",
      description: "Ten dedicated tools cover generating, editing, comparing, packaging, mocking up, and upscaling campaign images, so you never redo the job across different apps.",
      features: ["10 built-in visual tools", "34 styles with 64 presets", "Mockups, upscaling, and handoff options"],
      workflow: ["Begin from a prompt or a reference", "Compare results and refine them", "Sign off and package the image"],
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
      eyebrow: "Cover every format",
      tagline: "Make seven kinds of campaign-ready media without starting from scratch each time.",
      description: "Seven dedicated studios, with one shared gallery, produce AI video, UGC ads, storyboards, YouTube thumbnails, infographics, mind maps, and process maps.",
      features: ["Seven studios, each built for one job", "AI video workflows that know the model", "Assets pass between Studio and Images"],
      workflow: ["Pick the specific media task", "Work in the studio made for it", "Check the output and save it"],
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
      eyebrow: "Complete email marketing",
      tagline: "Write the email, send it, and automate whatever follows.",
      description: "One email-marketing workspace holds your broadcasts, forms, audience segments, sequences, and visual automations.",
      features: ["Broadcasts, templates, plus a drag-and-drop email builder", "Contacts, lists, tags, and audience segments that update live", "Sequences, automations, forms, and reporting"],
      workflow: ["Sort out the audience", "Create the message and set the rules", "Check it, send it, and track results"],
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
      eyebrow: "Launch the store",
      tagline: "Launch the storefront and manage the business that sits behind it.",
      description: "Go live with a designed storefront, set up your catalog, accept payments you have configured, handle orders, win back abandoned carts, and link the fulfillment providers on offer.",
      features: ["17 themes and six storefront templates", "Products, promotions, checkout, and order handling", "Analytics, cart recovery, and fulfillment workflows"],
      workflow: ["Style the storefront", "Load products and payment options", "Handle orders and fulfillment"],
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
      eyebrow: "Invoicing and payment handling",
      tagline: "Issue the invoice, collect the money, and match up the records.",
      description: "Draft and deliver invoices, take the online payments you have set up, reuse saved customer and item records, follow transactions, and arrange recurring billing.",
      features: ["Workflows for customers, items, invoices, PDFs, and email", "Records of online payments and transactions", "Templates for recurring invoices"],
      workflow: ["Prepare and send the invoice", "Show the client how to pay", "Follow the transaction record"],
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
      eyebrow: "Set up the publication",
      tagline: "Convert genuine source material into a publishing system powered by AI.",
      description: "Research, write, schedule, and publish using reusable Voice DNA, Affiliate Writer, evergreen and news automation, and the full Local SEO module.",
      features: ["Research campaigns plus reusable Voice DNA", "Affiliate workflows and automated editorial ones", "Local SEO within Blog"],
      workflow: ["Supply the source material", "Select the editorial workflow", "Check, schedule, and publish"],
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
      eyebrow: "Make a video the campaign",
      tagline: "Your video supplies the content, and the player turns it into the campaign.",
      description: "Put a YouTube video inside your own branded player, then layer on timed calls to action, lead capture, embeds, playback controls, and viewing analytics.",
      features: ["Responsive YouTube player with your branding", "Timed conversion and lead-capture overlays", "Views, plays, completions, and time watched"],
      workflow: ["Bring in the YouTube video", "Style the player and set the timeline", "Go live and study viewer data"],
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
      eyebrow: "AI agents grounded in your knowledge",
      tagline: "Create an AI agent that replies using only knowledge you have approved.",
      description: "Assign an AI agent a single job, approved files or text, precise instructions, and a clear identity. Try it out in the playground, then sharpen it using chat logs and analytics.",
      features: ["Agent purpose, instructions, personality, and look", "Knowledge managed through files and typed text", "Playground, saved conversations, logs, analytics, and export"],
      workflow: ["Set up the agent and ground it in knowledge", "Try a realistic conversation", "Find weak answers and improve them"],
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
      eyebrow: "Tickets and live support",
      tagline: "Give every support request a named owner and a defined next step.",
      description: "Operate branded helpdesks that include ticket assignment, real-time chat, customer portals, team roles, canned responses, audit trails, and performance analytics.",
      features: ["Ticket lifecycle, priority, assignment, tags, notes, and an audit trail", "Live chat in real time and customer portals with your branding", "Team roles, canned responses, 15 themes, and support reporting"],
      workflow: ["Log the request and assign it", "Answer with the whole picture", "Close it out and look at performance"],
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
      eyebrow: "Segmentation through interaction",
      tagline: "Pose the question that decides what happens next.",
      description: "Create branching quizzes and surveys using 12 question types, three outcome systems, customized result pages, lead capture, embeds, webhooks, and funnel analytics.",
      features: ["12 question types with conditional paths", "Outcomes based on points, categories, or rules", "Result pages, lead capture, embeds, webhooks, and reporting"],
      workflow: ["Write the questions and set the branches", "Shape each result path", "Go live and check funnel data"],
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
      eyebrow: "Funnel design on a canvas",
      tagline: "Preview the campaign before spending money to build it.",
      description: "Lay out 69 funnel components, try your traffic and conversion assumptions, and share or export the whole customer journey before anyone starts building.",
      features: ["69 visual components across 10 categories", "Simulate traffic, conversion, cost, pricing, and LTV", "A whiteboard, 14+ templates, sharing, import, and PDF export"],
      workflow: ["Chart the full funnel", "Try out the numbers you entered", "Send or export the plan"],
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
      eyebrow: "Affiliate pages rooted in your brand",
      tagline: "Produce an affiliate recommendation page based on genuine product knowledge.",
      description: "Teach the tool the product source, select a page structure, generate it through 14 section workflows, keep your affiliate links in place, and save the finished page.",
      features: ["Brand Directory supporting five kinds of knowledge source", "Fourteen section-generation workflows, each with one focus", "Templates, section ordering, compiling, previews, and saved pages"],
      workflow: ["Teach it the product source", "Create and check each section", "Compile, test, and go live"],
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
      eyebrow: "Prospecting insight",
      tagline: "Locate, enrich, and rate the prospects your offer is meant for.",
      description: "Look up people, local businesses, companies, domains, or influencers. Enrich the records you pick, rate how well they fit your business context, and arrange the list for a person to review.",
      features: ["Five ways to search for prospects", "Lead scoring from your knowledge, plus AI actions", "Saved lists, labels, enrichment, agents, and CSV files"],
      workflow: ["Pin down the market", "Enrich and rate the records you chose", "Look over the next-action draft"],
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
      eyebrow: "An AI sales rep for cold email",
      tagline: "An AI sales rep that drafts your cold email, sends it, and chases the replies.",
      description: "It composes a short, personal email sequence for each lead from real findings, sends it from your own mailbox once you approve, deals with the replies, and passes interested people to CRM.",
      features: ["Three short emails for every lead, based on real findings about that person", "Each email waits for your approval unless autopilot is switched on", "Replies are sorted and answered, and interested people go to CRM"],
      workflow: ["Pass leads over from Lead Finder", "Sign off on the emails in the Outbox", "Handle the replies and pass on interested people"],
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
      eyebrow: "CRM built around a pipeline",
      tagline: "Carry companies, contacts, activities, and deals along a single visual pipeline.",
      description: "A pipeline CRM that does the follow-up: workflows driven by 27 triggers, two-way email and texts, Calendar booking, and an AI agent that drafts changes for your approval.",
      features: ["A pipeline board with stages you define, win odds, and flags for stale deals", "Workflows built on 27 triggers, with waits, email, texts, and Mail steps", "An AI agent that answers questions and drafts changes for you to approve"],
      workflow: ["Record the relationship", "Leave the follow-up to the workflow", "Sign off on the next step"],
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
      eyebrow: "Delivery boards plus an agent",
      tagline: "Put the work on a board the whole team can see.",
      description: "Boards, cards, a calendar, and a dashboard for delivery work. Workflows kick off the job when a deal is won, and an AI agent drafts card changes for you to approve.",
      features: ["Boards and cards that hold checklists, files, custom fields, and meetings", "Workflows that send won deals to a board and watch due dates", "An AI agent that answers questions and drafts card changes for your approval"],
      workflow: ["Set up the project board", "Have the workflow pass along the work", "Follow progress on the calendar and dashboard"],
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
      eyebrow: "Scheduling with your brand",
      tagline: "Let the calendar do the selling for the meeting.",
      description: "Set up meeting types, guard your availability, share booking pages with your branding, handle appointments, and look back at scheduling activity.",
      features: ["Meeting types made for the job, with share links", "Public booking experience with your branding", "Availability, appointment handling, and reporting"],
      workflow: ["Set up the meeting", "Put the booking path live", "Handle and look over appointments"],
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
      eyebrow: "Workflows for documents and signatures",
      tagline: "From ‘we need an agreement’ to ‘all parties signed.’",
      description: "Begin with AI-assisted discovery or one of 50+ templates, prepare or upload the document, set fields and signer order, then send it, follow its progress, and keep the completion record.",
      features: ["AI Discovery, a guided interview, and 50+ templates", "Company autofill, signer fields, and signing in sequence or in parallel", "Signing on mobile, tracking, a certificate, and an audit trail"],
      workflow: ["Prepare the document or upload it", "Set the fields and signer order", "Send it and keep the record"],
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
      eyebrow: "Specialist GPT tools",
      tagline: "Match each recurring job with its own AI tool.",
      description: "Choose from 40+ official GPTs in 14 categories, adapt trusted starting points, or create private AI tools with your own instructions, knowledge, and the capabilities you switch on.",
      features: ["40+ official GPTs in 14 categories", "Custom and adapted GPTs with files, instructions, tools, and starters", "Chat that streams, voice, documents, images, code, web access, and community discovery"],
      workflow: ["Pick or create the specialist", "Connect its approved knowledge and tools", "Test it, refine it, and control who can share"],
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
      eyebrow: "Workflows for VSLs and sales scripts",
      tagline: "Make the sales case with the offer right in front of you.",
      description: "Create a high-ticket VSL through a guided AI workflow, or reshape an existing sales script using your brand intake while keeping its original structure.",
      features: ["VSL Generator and Sales Script workflows, each with one focus", "Context files in PDF, DOC, DOCX, TXT, CSV, and JSON", "Saved, organized conversations for developing copy over several passes"],
      workflow: ["Select the VSL or script workflow", "Add the offer and source files", "Write it and check every claim"],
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
      eyebrow: "Site documents and cookie banners",
      tagline: "Tie your business details to your documents.",
      description: "Set up website profiles, generate and edit nine template-based document types, export in six formats, embed documents, and configure cookie banners from 10+ templates.",
      features: ["Nine template-based document types with rich editing", "Export to HTML, PDF, DOCX, RTF, Markdown, and Plain Text", "Several website profiles, document embeds, and 10+ cookie banner templates"],
      workflow: ["Set up the website profile", "Generate, edit, and get legal review", "Export, embed, or set up the banner"],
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
      eyebrow: "Checkout plus your own affiliate program",
      tagline: "Take payments through your own Stripe or PayPal and recruit a large affiliate team.",
      description: "Set up products, sales funnels, and checkouts that charge through your own Stripe or PayPal. Approved affiliates then get tracked links and promo assets, and you pay them from one payout ledger.",
      features: ["Products, sales funnels, checkout, and order bumps running on your own Stripe or PayPal", "Portals for affiliates, tracking links, promo assets, and commission payouts", "Dashboards for vendors and affiliates, plus marketplace discovery"],
      workflow: ["Link Stripe or PayPal and create the sales funnel", "Put checkout and affiliate tools live", "Pay your affiliates and check revenue"],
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
      eyebrow: "Automated and simulated-live webinars",
      tagline: "Make a full webinar campaign out of one presentation.",
      description: "Create registration pages, schedule automated or simulated-live sessions, set up audience moments, send reminders and follow-ups, post replays, and look at engagement.",
      features: ["Automated, simulated-live, and replay webinar formats", "Sign-up, reminders, polls, offers, and controls for the presenter", "Analytics on watch time, attendance, engagement, and replays"],
      workflow: ["Create the event path", "Set the schedule for the automated session", "Follow up and look at engagement"],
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
      eyebrow: "Hands-on conversion testing",
      tagline: "No more guessing which page, link, or idea performs best.",
      description: "Compare entire pages, single page elements, tracked links, and traffic routes using lift, confidence, attribution health, and a recommendation in plain English.",
      features: ["Split tests of whole pages across two or more URLs", "Experiments on headlines, buttons, colors, fonts, and images", "Tracked links, rotators, conversion pixels, and results in plain English"],
      workflow: ["Select the variant and the conversion", "Send traffic and log the results", "Weigh the evidence and choose"],
      related: ["pagebuilder", "clickcampaigns", "funnelmapper"]
    }
  ];

  const productMetadata = {
    brandbaser: { appUrl: "https://app.example.com/dashboard", visualSource: "html-ui-composition", aiMechanism: "Source-grounded brand intelligence, ICP, hooks, and visual-direction generation", menuGroup: "campaigns", icon: "brand", menuOrder: 20, navDetail: "Brand and audience insight you can reuse" },
    clickcampaigns: { appUrl: "https://app.example.com/api/login?returnTo=%2Fwelcome", visualSource: "verified-ui-composition", aiMechanism: "Alex coordinates 20+ software specialist roles through editable campaign artifacts", menuGroup: "campaigns", icon: "campaigns", menuOrder: 10, navDetail: "An AI team for your campaigns" },
    pagebuilder: { appUrl: "https://app.example.com/", visualSource: "html-ui-composition", aiMechanism: "Brand-aware AI drafting inside visual, block, and code editing workflows", menuGroup: "websites", icon: "page", menuOrder: 10, navDetail: "Pages and funnels that know your brand" },
    appbuilder: { appUrl: "https://app.example.com/", visualSource: "copy-only-pending-capture", aiMechanism: "An AI assistant writes the screens, logic, and database tables of a standard Next.js application from a plain-English description", menuGroup: "websites", icon: "appbuilder", menuOrder: 15, navDetail: "Apps built from a description" },
    courses: { appUrl: "https://app.example.com/dashboard", visualSource: "html-ui-composition", aiMechanism: "AI curriculum generation from five supported source types with human review", menuGroup: "commerce", icon: "courses", menuOrder: 10, navDetail: "AI course builder, community, live learning" },
    imager: { appUrl: "https://app.example.com/dashboard", visualSource: "existing-art-directed-assets", aiMechanism: "Model-aware image generation, editing, reference transfer, presets, and comparison", menuGroup: "media", icon: "image", menuOrder: 20, navDetail: "AI visuals and editing for campaigns" },
    creatorstudio: { appUrl: "https://app.example.com/", visualSource: "existing-art-directed-assets", aiMechanism: "Seven guided AI production studios for video and visual content formats", menuGroup: "media", icon: "studio", menuOrder: 10, navDetail: "Seven AI studios for content" },
    mailbaser: { appUrl: "https://app.example.com/login", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Email creation plus rules-based forms, sequences, segmentation, and automation", menuGroup: "campaigns", icon: "mail", menuOrder: 45, navDetail: "Email, forms, and automation" },
    mystore: { appUrl: "https://app.example.com/admin", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Commerce workflow inside the AI-powered suite; no native generative-AI claim approved", menuGroup: "commerce", icon: "store", menuOrder: 20, navDetail: "Storefront, checkout, orders" },
    invoicer: { appUrl: "https://app.example.com/app", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Billing workflow inside the AI-powered suite; no native generative-AI claim approved", menuGroup: "leads", icon: "invoice", menuOrder: 50, navDetail: "Invoices, payments, records" },
    blogbaser: { appUrl: "https://app.example.com/", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "AI research, drafting, voice, evergreen/news automation, and Local SEO workflows", menuGroup: "websites", icon: "blog", menuOrder: 20, navDetail: "AI publishing on autopilot, plus local SEO" },
    videoplayer: { appUrl: "https://app.example.com/", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Conversion and analytics workflow inside the AI-powered suite; no native generative-AI claim approved", menuGroup: "media", icon: "video", menuOrder: 30, navDetail: "Make a video the campaign" },
    chatbaser: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Configurable AI agents grounded in approved file and direct-text knowledge", menuGroup: "operations", icon: "chat", menuOrder: 10, navDetail: "AI agents grounded in your knowledge" },
    hdhelpdesk: { appUrl: "https://app.example.com/my-helpdesks", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Support workflow inside the AI-powered suite; newer AI assistance remains held", menuGroup: "operations", icon: "help", menuOrder: 20, navDetail: "Tickets, live chat, customer portals" },
    quizfunnels: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Branching and outcome logic; newer AI Insight remains held", menuGroup: "campaigns", icon: "quiz", menuOrder: 40, navDetail: "Quizzes that point to the next step" },
    funnelmapper: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Deterministic funnel simulation from user-entered assumptions, not generative AI", menuGroup: "campaigns", icon: "funnel", menuOrder: 30, navDetail: "Chart and simulate the customer journey" },
    affiliatepages: { appUrl: "https://app.example.com/scaleplus", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Brand-grounded AI generation across 14 focused affiliate-page section workflows", menuGroup: "commerce", icon: "affiliate", menuOrder: 40, navDetail: "AI pages that recommend affiliate products" },
    "pipeleads-finder": { appUrl: "https://app.example.com/lead-search/new-search", visualSource: "verified-ui-composition-pending-capture", socialImage: "/images/social/pipeleads.webp", aiMechanism: "Five search modes plus optional enrichment, knowledge-based scoring, and per-lead AI actions", menuGroup: "leads", icon: "leads", menuOrder: 10, navDetail: "Find, enrich, score, and sort leads" },
    "pipeleads-outreach-agent": { appUrl: "https://app.example.com/", visualSource: "verified-local-capture-sample-workspace", socialImage: "/images/social/pipeleads.webp", aiMechanism: "Writes each lead a three-email sequence on the customer's own AI plan through a desktop helper, checks every email with fixed rules before it can be sent, sorts replies and drafts answers; nothing is sent without approval unless autopilot is on", menuGroup: "leads", icon: "outreach", menuOrder: 15, navDetail: "AI cold email held for your approval" },
    "pipeleads-crm": { appUrl: "https://app.example.com/", visualSource: "verified-ui-screenshots", socialImage: "/images/social/pipeleads.webp", aiMechanism: "Sales Suite Agent answers questions over live CRM data, prepares changes a person approves, and drafts switched-off workflows; workflows run on 27 triggers", menuGroup: "leads", icon: "pipeline", menuOrder: 20, navDetail: "A visual sales pipeline with client records" },
    projectbaser: { appUrl: "https://app.example.com/pm/boards", visualSource: "verified-ui-screenshots", aiMechanism: "Sales Suite Agent answers questions about boards and cards, prepares card changes a person approves, and drafts switched-off workflows", menuGroup: "operations", icon: "project", menuOrder: 30, navDetail: "Boards, cards, and workflows for delivery" },
    calendarbug: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Scheduling workflow inside the AI-powered suite; no native generative-AI claim approved", menuGroup: "leads", icon: "calendar", menuOrder: 30, navDetail: "Scheduling and booking with your brand" },
    docsigner: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "AI-assisted document discovery and interviews with user-controlled preparation and signing", menuGroup: "leads", icon: "signer", menuOrder: 40, navDetail: "AI-drafted documents and signatures" },
    scalegpts: { appUrl: "https://app.example.com/", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Focused and custom GPT tools with knowledge, capabilities, and persistent conversations", menuGroup: "operations", icon: "gpts", menuOrder: 40, navDetail: "AI tools for recurring jobs" },
    highticketgpt: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "AI-guided VSL generation and source-preserving sales-script customization", menuGroup: "media", icon: "copy", menuOrder: 40, navDetail: "AI workflows for VSLs and sales scripts" },
    tosdocs: { appUrl: "https://app.example.com/dashboard", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Template-driven document workflow; no legal-compliance or native generative-AI claim approved", menuGroup: "operations", icon: "legal", menuOrder: 50, navDetail: "Site documents and cookie banners" },
    scalegg: { appUrl: "https://app.example.com", visualSource: "html-ui-composition", aiMechanism: "Commerce and affiliate workflow inside the AI-powered suite; no native generative-AI claim approved", menuGroup: "commerce", icon: "commerce", menuOrder: 30, navDetail: "Checkout, funnels, and affiliates" },
    webinarbaser: { appUrl: "https://app.example.com/login", visualSource: "html-ui-composition", aiMechanism: "Automated and simulated-live webinar workflow; no true-live or generative-AI claim approved", menuGroup: "media", icon: "webinar", menuOrder: 50, navDetail: "Webinar campaigns on autopilot" },
    "ab-lincoln": { appUrl: "https://app.example.com/login", visualSource: "html-ui-composition", aiMechanism: "Rules and statistics-based testing; not a generative-AI product", menuGroup: "operations", icon: "split", menuOrder: 60, navDetail: "Page, link, and split tests" }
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
    { id: "campaigns", tone: "coral", icon: "campaign", title: "Campaigns & strategy", helper: "Decide the message", order: 10 },
    { id: "websites", tone: "lilac", icon: "websites", title: "Websites & audience", helper: "Go live and follow up", order: 20 },
    { id: "media", tone: "navy", icon: "media", title: "Content & media", helper: "Make it and show it", order: 30 },
    { id: "commerce", tone: "lime", icon: "learning", title: "Courses & commerce", helper: "Teach, sell, collect payment", order: 40 },
    { id: "leads", tone: "peach", icon: "leads", title: "Leads & clients", helper: "Reach and serve customers", order: 50 },
    { id: "operations", tone: "mint", icon: "operations", title: "AI & operations", helper: "Keep things running", order: 60 }
  ];

  const featurePages = [
    {
      slug: "ideal-client-profile-generator", name: "Ideal Client Profile", route: "/ideal-client-profile/", parentSlug: "clickcampaigns", tier: "included", status: "available", category: "Campaigns & Strategy", menuGroup: "campaigns", icon: "profile", menuOrder: 15, theme: "lilac", visualSource: "verified-ui-composition-pending-authenticated-capture", officialSite: "https://app.example.com/ideal-client-profiles/how-it-works", aiMechanism: "Source-grounded Buyer Intelligence: proposed customer contexts, editable profiles, 32 4P angles, and campaign concepts", navDetail: "Buyer Intelligence within Campaigns", eyebrow: "Buyer Intelligence within Campaigns", tagline: "Convert stored brand knowledge into buyer profiles, 4P angles, and campaign ideas.", description: "Begin with an approved Campaigns BrandKit, an imported BrandBase document, or a Brands ICP project. Look over the customer-profile hypotheses, revise all 32 Pain–Problem–Path–Prize angles, and develop only the concepts that merit a test.", features: ["Four suggested contexts on the direct creation path", "32 stored 4P angles in a finished set", "12 concept formats, with artifacts you can edit and expand"], workflow: ["Pick the approved source", "Revise the profile and 4P angles", "Develop just the concepts worth a test"]
    },
    {
      slug: "click-ads", name: "Ads", route: "/ads/", parentSlug: "clickcampaigns", tier: "included", status: "available", category: "Campaigns & Strategy", menuGroup: "campaigns", icon: "clickads", menuOrder: 16, theme: "magenta", visualSource: "verified-local-capture-sample-campaign", officialSite: "https://app.example.com/api/login?returnTo=%2Fads", aiMechanism: "An 11-step guided wizard that writes the Ideal Client Profile, Unique Mechanism, No-Fail Offer, lead magnet titles, headlines and ad copy, places each ad on a proven image design, and builds the landing page and optional follow-up emails", navDetail: "Facebook ad campaigns within Campaigns", eyebrow: "Facebook ads within Campaigns", tagline: "Step by step, shape your brand into a Facebook ad campaign that is ready to run.", description: "Your brand kit is the starting point. Ads guides you through 11 plain-English steps: your product, the single person you address, why it works, an offer that is easy to accept, headlines, ad copy, ad images from a gallery of proven designs, the landing page, and optional follow-up emails.", features: ["11 guided steps, each marked with a green check", "263 ready-made image ad designs in a gallery", "Landing page export with optional follow-up emails"], workflow: ["Load your brand kit", "Choose the copy and images you prefer", "Export the page and start the ads"]
    },
    {
      slug: "mail-reply", name: "Mail Reply", route: "/mail-reply/", parentSlug: "mailbaser", tier: "included", status: "available", category: "Campaigns & Strategy", menuGroup: "campaigns", icon: "reply", menuOrder: 46, theme: "mint", visualSource: "html-ui-composition", officialSite: "https://app.example.com/", aiMechanism: "Rules-based Instagram and Facebook comment-to-DM, Story reply, follow-gate, tracked link button, and 1-click Smart Form automation inside Mail", navDetail: "Instagram & Facebook comment-to-DM automation", eyebrow: "Social DM automation inside Mail", tagline: "Turn Instagram & Facebook comments into instant DMs and Mail leads.", description: "Automate Instagram comment-to-DM, Story replies, and Facebook Page comment-to-Messenger flows with follow-gates, up to two tracked link buttons, rotating public replies, 1-click Mail Smart Forms, Live DM Inbox, and Bring-Your-Own Meta App or Zernio API—with zero per-contact ManyChat fees.", features: ["Instagram comment-to-DM, Story replies & Facebook Messenger automation", "Follow-gates, 2 tracked link buttons with CTR & rotating public replies", "1-click Mail Smart Forms, Live DM Inbox & BYO Meta App or Zernio"], workflow: ["Connect Meta App or Zernio", "Set keywords, follow-gate & DM", "Track clicks, leads & inbox"]
    },
    {
      slug: "forms", name: "Forms", route: "/forms/", parentSlug: "mailbaser", tier: "included", status: "available", category: "Websites & Audience", menuGroup: "websites", icon: "forms", menuOrder: 45, theme: "mint", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Rules-based audience capture inside Mail; not a separate generative-AI product", navDetail: "Forms within Mail", eyebrow: "Audience capture within Mail", tagline: "Capture the lead and set off the right Mail action.", description: "Pick from 25 templates or begin with a blank canvas. Publish a hosted or embedded form, then link every submission to the supported lists, tags, sequences, notifications, and redirects of your choice.", features: ["25 starter templates and a blank canvas", "Hosted forms and embedded forms", "Opt-in actions and reports on submissions"], workflow: ["Style the form", "Select the opt-in action", "Go live and read submissions"]
    },
    {
      slug: "automations", name: "Automations", route: "/automations/", parentSlug: "mailbaser", tier: "included", status: "available", category: "Campaigns & Strategy", menuGroup: "campaigns", icon: "automation", menuOrder: 47, theme: "lilac", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Visual trigger, condition, delay, and action workflows inside Mail; not a separate generative-AI product", navDetail: "Automations within Mail", eyebrow: "Visual workflows within Mail", tagline: "Have each audience action follow from a reason you can state.", description: "Assemble Mail workflows you can see, using supported triggers, conditions, delays, and actions. Switch the path on only once you can say precisely why each contact advances.", features: ["Nodes for supported triggers and actions", "Conditions, delays, and branches", "Run history and control over the workflow"], workflow: ["Select the trigger", "Create and validate the path", "Switch on and examine each run"]
    },
    {
      slug: "dynamic-sequencing-follow-up", name: "Sequences", route: "/sequences/", parentSlug: "mailbaser", tier: "included", status: "available", category: "Campaigns & Strategy", menuGroup: "campaigns", icon: "sequence", menuOrder: 50, theme: "cream", visualSource: "verified-ui-composition-pending-capture", aiMechanism: "Behavior-aware sequence rules and follow-up timing inside Mail", navDetail: "Sequences within Mail", eyebrow: "Behavior-aware sequences within Mail", tagline: "Base the follow-up on what the contact did, not only on the calendar.", description: "Create email sequences you can reuse, set the delays, and apply supported list, tag, form, and condition rules to decide the next message or audience action.", features: ["Multi-step email sequences you can reuse", "Timing plus supported behavior rules", "Linked contact, tag, and automation status"], workflow: ["Create the email and delay steps", "Define entry and branch rules", "Switch on and review how it runs"]
    },
    {
      slug: "localsparkseo", name: "Local SEO", route: "/local-seo/", parentSlug: "blogbaser", tier: "included", status: "available", category: "Websites & Audience", menuGroup: "websites", icon: "local", menuOrder: 25, theme: "peach", visualSource: "verified-ui-composition-pending-capture", officialSite: "https://app.example.com/", aiMechanism: "AI local keyword clustering, local page drafting, and AI quality scoring inside Blog", navDetail: "Local search pages within Blog", eyebrow: "Local search pages within Blog", tagline: "One business profile becomes a complete set of local pages you have reviewed.", description: "Enter the business details one time. Local SEO researches local keyword clusters, writes a page for each cluster you approve, checks every draft for thin or duplicate content, and schedules the pages you trust.", features: ["Five-step business setup with AI keyword clusters", "Full local pages with FAQs, local signals, and schema", "Quality scores, a 30% publishing gate, and drip scheduling"], workflow: ["Outline the business and its service area", "Approve the keyword clusters that deserve a page", "Score each page, preview it, and schedule it"]
    },
    {
      slug: "proof-widget", name: "Proof Widget", route: "/proof-widget/", parentSlug: "scalegg", tier: "included", status: "available", category: "Courses & Commerce", menuGroup: "commerce", icon: "proof", menuOrder: 35, theme: "coral", visualSource: "verified-ui-composition-pending-privacy-review", aiMechanism: "Rules-based recent-sale display using completed sales; not a generative-AI product", navDetail: "Real-sale proof within Pay", eyebrow: "Recent-sale proof within Pay", tagline: "Display genuine completed-sale activity with no fabricated notifications.", description: "Eligible Pay sales records become a privacy-safe notification on your site, showing an anonymized first name and last initial. Only real data is used, and nothing goes live before privacy and legal sign-off.", features: ["Completed sales only", "Anonymized by first name and last initial", "Site widget settings that depend on privacy review"], workflow: ["Link eligible completed sales", "Select the anonymized display", "Go live only after the required review"]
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
      billingNote: "Charged monthly",
      description: "One plan covers every app, Agent Native, and Superpowers.",
      platformItems: [
        "All apps in The CRM Platform",
        "Agent-native apps plus the Superpowers plugin",
        "Part of your plan"
      ],
      inherits: null,
      products: allProductSlugs,
      cta: "Choose The CRM Platform",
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
    exactCountSentence: "Every one of the 30 The CRM Platform apps is available today."
  };

  const routes = {
    public: ["/", "/products/", "/solutions/", "/premium-templates/", "/pricing/", "/integrations-and-automations/", "/features/smart-forms/", "/video-studio/", "/video-editor/", "/ai-editor/", "/screencast-producer/", "/tube-hero/", "/team-and-workspaces/", "/plugins/", "/plugins/developers/", "/agent-native/", "/platform-services/", "/compare/", "/about/", "/articles/", "/articles/winning-with-ai-business-operating-system/", "/articles/ai-tool-sprawl-connected-marketing-workflow/", "/articles/winning-with-ai-modern-marketing-team/", "/articles/90-day-ai-adoption-roadmap-small-business/", "/brand-kit/"],
    productChooser: { route: "/sales-suite/", purpose: "Decide among LeadFinder, Outreach Agent and CRM", indexable: true },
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
        "headline": "The tools you use daily.",
        "description": "Map the campaign, close the sale, and keep the business running.",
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
        "headline": "Convert interest into action.",
        "description": "Shape the offer, grow your audience, and point every customer to a next step.",
        "slugs": [
          "scalegg",
          "pagebuilder",
          "mailbaser",
          "mail-reply",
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
        "headline": "From the first hello to a satisfied client.",
        "description": "Locate the right people, keep conversations going, and do the work.",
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
        "headline": "Give your ideas a place to live.",
        "description": "Make your website, publish helpful content, and let the right people discover it.",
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
        "headline": "Create something worth a look.",
        "description": "Produce campaigns, apps, articles, images, and video with a clear sense of direction.",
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
        "headline": "Carry your brand into every task.",
        "description": "Supply your AI with the context, voice, and tools to make the work your own.",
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
        "headline": "Handle whatever comes next.",
        "description": "Reply to questions, support customers, and keep the team working in step.",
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
        "headline": "What are you tackling?",
        "description": "Begin with the task, then find the app that gets it done.",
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
            "id": "mail-reply",
            "name": "Instagram & Facebook Comment-to-DM",
            "appSlug": "mail-reply",
            "area": "Social DM Automation",
            "route": "/mail-reply/"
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
        "headline": "Make your offer pay.",
        "description": "Pick the selling, course, affiliate, or billing task at hand.",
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
        "headline": "Make your home on the web.",
        "description": "Make the pages, post the content, and build your presence.",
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
        "headline": "Make your ideas real.",
        "description": "Produce the images, video, and creative that your next campaign calls for.",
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
        "headline": "Keep the conversation advancing.",
        "description": "Find prospects, handle deals, book meetings, and collect signatures on the paperwork.",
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
        "headline": "Stand by your customers.",
        "description": "Help people get answers and give your support team a clear next step.",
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
        "headline": "Have the work sound like you.",
        "description": "Set up brand context, put AI assistants to work, and keep the work organized.",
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
