const apps = [
  // ── The CRM Platform AI-Powered Suite ──
  {
    id: "clickcampaigns",
    name: "Campaigns",
    tagline: "Launch full marketing campaigns in 60 seconds with AI.",
    category: "scaleplus",
    icon: "zap",
    bullets: [
      "Generate ads, emails, and social posts instantly",
      "AI trained on high-converting campaigns",
      "Multi-channel campaigns in one click",
      "Sounds like you, not a robot"
    ],
    features: ["AI campaign generation", "Ad copy creation", "Email sequence builder", "Targeting optimization", "Multi-channel campaigns", "Performance analytics"],
    status: "active"
  },
  {
    id: "pagebuilder",
    name: "Pages",
    tagline: "The drag-and-drop builder for high-converting landing pages.",
    description: "Pages is the first brand-aware AI page builder. It uses your actual brand guidelines to design and launch perfect sites in minutes by blending visual styling with AI chat.",
    category: "scaleplus",
    icon: "layout",
    bullets: ["Launch faster", "Higher conversions", "No developer needed"],
    features: ["Brand-aware AI design", "Visual styling + AI chat", "Brand guideline integration", "Instant site generation", "Responsive layouts", "Custom components"],
    status: "active"
  },
  {
    id: "blogbaser",
    name: "Blog",
    tagline: "Launch a SEO-optimized blog in minutes.",
    description: "Blog is an AI-powered blogging platform that helps you create, optimize, and publish beautiful, SEO-ready content faster than ever before.",
    category: "scaleplus",
    icon: "edit-3",
    bullets: ["Rank higher", "More organic traffic", "Easy to use"],
    features: ["AI content generation", "SEO optimization", "Beautiful templates", "Publishing workflow", "Content scheduling", "Analytics dashboard"],
    status: "active"
  },
  {
    id: "creatorstudio",
    name: "Studio",
    tagline: "Your all-in-one hub for content creation and management.",
    description: "Studio is an AI-powered content engine for generating viral UGC ads and high-CTR YouTube thumbnails — fast, easy, and studio-free.",
    category: "scaleplus",
    icon: "film",
    bullets: ["Save time", "Consistent posting", "Better organization"],
    features: ["UGC ad generation", "YouTube thumbnail creator", "AI-powered editing", "Template library", "Brand consistency", "Batch creation"],
    status: "active"
  },
  {
    id: "imager",
    name: "Images",
    tagline: "The AI image generator for YouTubers and creators who need professional visuals FAST.",
    description: "Images is an AI-powered image and video generator that creates stunning visual art from simple text descriptions, perfect for marketing materials, social media, and creative projects.",
    category: "scaleplus",
    icon: "image",
    bullets: ["Create thumbnails in MINUTES", "Save thousands on designers", "Professional quality instantly", "Grow content output faster"],
    features: ["Text-to-image generation", "Text-to-video", "Style customization", "High-resolution output", "Batch generation", "Commercial licensing"],
    status: "active"
  },
  {
    id: "brandbaser",
    name: "Brands",
    tagline: "The AI brand strategist that ensures your marketing always sounds like YOU.",
    description: "Brands is an AI-powered brand content generator that ensures consistent, professional marketing materials across all your channels.",
    category: "scaleplus",
    icon: "award",
    bullets: ["Consistent messaging", "Protect brand identity", "Grow content production", "Unified team access"],
    features: ["Brand consistency engine", "Multi-channel content", "Template generation", "Style guide enforcement", "Asset management", "Team collaboration"],
    status: "active"
  },
  {
    id: "chatbaser",
    name: "ChatAgent",
    tagline: "The Enterprise-Grade AI Support Agent That Already Knows Your Business.",
    description: "ChatAgent is an AI chatbot platform that trains on your business content to provide 24/7 customer support and automated lead capture.",
    category: "scaleplus",
    icon: "message-circle",
    bullets: ["80% reduction in support tickets", "Never miss a lead at 2 AM", "Instant, accurate answers", "Consistent brand voice"],
    features: ["Custom AI training", "24/7 customer support", "Lead capture automation", "Multi-language support", "Website integration", "Conversation analytics"],
    status: "active"
  },
  {
    id: "courses",
    name: "Courses",
    tagline: "The zero-risk platform that lets you launch, sell, and grow online courses — with no fees holding you back.",
    description: "Courses is a course and community platform that lets you create unlimited courses with no upfront costs — you only pay a 5% fee on sales.",
    category: "scaleplus",
    icon: "book-open",
    bullets: ["Own your audience", "Zero transaction fees", "Beautiful course player", "Mobile-optimized learning"],
    features: ["Unlimited courses", "Community features", "No upfront costs", "5% sales fee only", "Student management", "Certificate generation"],
    status: "active"
  },
  {
    id: "docsigner",
    name: "Documents",
    tagline: "Sign Documents Smarter With AI.",
    description: "Documents transforms contracts into signed agreements in minutes with AI-powered document generation, 100+ templates, multi-party e-signatures, and enterprise-grade security.",
    category: "scaleplus",
    icon: "edit",
    bullets: ["Close deals faster", "Paperless workflow", "Secure & compliant", "Smart document insights"],
    features: ["AI document generation", "100+ templates", "Multi-party e-signatures", "Enterprise security", "Audit trail", "Template customization"],
    status: "active"
  },
  {
    id: "videoplayer",
    name: "Video",
    tagline: "Hosting and analytics for your marketing videos.",
    description: "Video is a professional video marketing platform that delivers distraction-free, branded video experiences designed to keep viewers engaged and on your site.",
    category: "scaleplus",
    icon: "play",
    bullets: ["Better viewer experience", "Higher engagement", "Detailed insights"],
    features: ["Branded video player", "No distractions", "Engagement analytics", "Custom CTAs", "Chapter markers", "Embed anywhere"],
    status: "active"
  },
  {
    id: "quizfunnels",
    name: "Quiz",
    tagline: "The quiz builder that turns boring lead capture forms into interactive experiences that actually CONVERT.",
    description: "Quiz is a lead generation platform that uses interactive quizzes to capture, qualify, and segment leads for higher conversion rates.",
    category: "scaleplus",
    icon: "help-circle",
    bullets: ["3-5X higher opt-in rates", "Automatic lead segmentation", "Pre-qualified prospects", "Higher engagement"],
    features: ["Interactive quiz builder", "Lead qualification", "Segmentation", "Custom scoring", "Integration ready", "Analytics dashboard"],
    status: "active"
  },
  {
    id: "funnelmapper",
    name: "Funnel Mapping",
    tagline: "Turn Complex Funnels Into Visual Success.",
    description: "Funnel Mapping is a visual funnel planning tool that lets marketers design, analyze, and optimize customer journeys with an intuitive drag-and-drop interface.",
    category: "scaleplus",
    icon: "git-branch",
    bullets: ["Plan with clarity", "Identify bottlenecks", "Share vision with team", "Optimize for profit"],
    features: ["Visual funnel builder", "Customer journey mapping", "Conversion analytics", "Drag-and-drop editor", "Team collaboration", "Template library"],
    status: "active"
  },
  {
    id: "hdhelpdesk",
    name: "HelpDesk",
    tagline: "Create Custom Support That Actually Works.",
    description: "HelpDesk is a full-featured customer support platform with smart ticketing, live chat, knowledge base, and analytics to deliver exceptional support.",
    category: "scaleplus",
    icon: "headphones",
    bullets: ["Faster response times", "Happier customers", "Organized support", "Data-driven insights"],
    features: ["Smart ticketing system", "Live chat", "Knowledge base", "Customer analytics", "SLA management", "Multi-channel support"],
    status: "active"
  },
  {
    id: "scalegpts",
    name: "GPTs",
    tagline: "The AI assistant marketplace for digital marketers. Pre-trained on proven frameworks for email, ads, SEO, and more.",
    description: "GPTs is a platform for building custom AI assistants that automate business processes, support teams, and enhance productivity.",
    category: "scaleplus",
    icon: "cpu",
    bullets: ["10x marketing output", "Consistent brand voice", "Proven frameworks", "Save $180k/year on hiring"],
    features: ["Custom AI assistants", "Business automation", "Team support", "Knowledge training", "API integration", "Multi-model support"],
    status: "active"
  },
  {
    id: "highticketgpt",
    name: "High Ticket Offers",
    tagline: "The AI copywriter for high-ticket offers that writes VSLs and sales scripts that actually convert.",
    description: "High Ticket Offers is a sales copywriting platform built specifically for high-ticket offers, coaching programs, and premium services.",
    category: "scaleplus",
    icon: "dollar-sign",
    bullets: ["Save $15k+ on copywriters", "Launch in days not weeks", "Consistent sales messaging", "Higher close rates"],
    features: ["High-ticket copy generation", "Sales page builder", "Coaching offer templates", "VSL scripts", "Email sequences", "Conversion optimization"],
    status: "active"
  },
  {
    id: "pipeleads-finder",
    name: "LeadFinder",
    tagline: "The lead generation tool that fills your pipeline with REAL prospects.",
    description: "LeadFinder is a lead generation engine that finds your ideal prospects and automates outreach with AI-powered sequences.",
    category: "scaleplus",
    icon: "search",
    bullets: ["Find leads in seconds", "No more bounced emails", "Target exact decision makers", "Enterprise data at small biz prices"],
    features: ["AI prospect discovery", "Outreach automation", "Email sequences", "Lead scoring", "Contact enrichment", "CRM integration"],
    status: "active"
  },
  {
    id: "calendarbug",
    name: "Calendar",
    tagline: "Book Meetings Without The Back-And-Forth.",
    description: "Calendar is an online scheduling platform that simplifies booking meetings, calls, and appointments with automated reminders and calendar sync.",
    category: "scaleplus",
    icon: "calendar",
    bullets: ["Eliminate email tag", "Reduce no-shows", "Fill your schedule", "Professional booking experience"],
    features: ["Online scheduling", "Calendar sync", "Automated reminders", "Team scheduling", "Custom booking pages", "Time zone detection"],
    status: "active"
  },
  {
    id: "pipeleads-crm",
    name: "CRM",
    tagline: "Your sales command center for managing leads, deals, and client relationships without the bloat.",
    description: "CRM is a sales pipeline management platform with lead tracking, deal management, and automation to close more deals faster.",
    category: "scaleplus",
    icon: "trending-up",
    bullets: ["See your entire pipeline", "Never forget a follow-up", "Track every conversation", "Grow predictably"],
    features: ["Pipeline management", "Lead tracking", "Deal management", "Sales automation", "Contact management", "Reporting & analytics"],
    status: "active"
  },
  {
    id: "invoicer",
    name: "Invoices",
    tagline: "Automate your billing, payments, and follow-ups — so you get paid faster without the hassle.",
    description: "Invoices is a billing and payment automation platform designed for freelancers, agencies, and small businesses to get paid faster.",
    category: "scaleplus",
    icon: "file-text",
    bullets: ["Look professional", "Reduce late payments", "Save time on admin", "Financial clarity"],
    features: ["Invoice generation", "Payment automation", "Recurring billing", "Expense tracking", "Client portal", "Financial reports"],
    status: "active"
  },
  {
    id: "projectbaser",
    name: "Projects",
    tagline: "Simple project management for remote teams.",
    description: "Projects is a project management app with Kanban, table, gallery, and calendar views designed for marketing and development teams.",
    category: "scaleplus",
    icon: "trello",
    bullets: ["Hit deadlines", "Clearer communication", "Less chaos"],
    features: ["Kanban boards", "Table view", "Gallery view", "Calendar view", "Team collaboration", "Task automation"],
    status: "active"
  },
  {
    id: "affiliatepages",
    name: "Affiliate Pages",
    tagline: "The website builder built specifically for affiliate marketers — AI-powered, SEO-optimized, and ready to profit fast.",
    description: "Affiliate Pages is a website builder specifically designed for affiliate marketers with pre-designed blocks and AI-powered content generation.",
    category: "scaleplus",
    icon: "link",
    bullets: ["Launch campaigns faster", "Increase commission rates", "Build your email list", "Professional design instantly"],
    features: ["Affiliate-focused builder", "Pre-designed blocks", "AI content generation", "Conversion optimization", "Link management", "Performance tracking"],
    status: "active"
  },
  {
    id: "tosdocs",
    name: "Terms Docs",
    tagline: "Generate Professional Legal Documents.",
    description: "Terms Docs provides professional, legally-reviewed templates for terms of service, privacy policies, and cookie policies for your websites.",
    category: "scaleplus",
    icon: "shield",
    bullets: ["Legal protection", "Compliance made easy", "Save on legal fees", "Peace of mind"],
    features: ["Legal document templates", "Privacy policy generator", "Terms of service", "Cookie policy", "GDPR compliance", "Regular updates"],
    status: "active"
  },
  {
    id: "localsparkseo",
    name: "Local SEO",
    tagline: "Generate Google-safe local business pages with AI in minutes.",
    description: "Local SEO generates Google-safe local business pages with AI. Complete a 5-step wizard to create 30–80 optimized pages with keyword research and content generation.",
    category: "scaleplus",
    icon: "map-pin",
    bullets: ["30-80 optimized pages", "Google-safe content", "AI keyword research", "5-step wizard"],
    features: ["AI page generation", "Local keyword research", "Google-safe content", "Multi-location support", "Schema markup", "SEO optimization"],
    status: "active"
  },
  {
    id: "mystore",
    name: "Store",
    tagline: "Launch your ecommerce store instantly.",
    description: "Store is the lightweight e-commerce platform built for creators. Launch a beautiful, conversion-focused store in minutes — not weeks. No complexity, no bloat, just everything you need to sell online with Stripe payments and a simple 3% platform fee.",
    category: "scaleplus",
    icon: "shopping-bag",
    bullets: ["Start selling fast", "Stripe-powered checkout", "Professional storefronts"],
    features: ["Creator-focused storefront", "Stripe payments", "Product variants & inventory", "Print-on-demand", "Conversion optimized", "Beautiful templates"],
    status: "active"
  }
];

// Icon SVG paths
const iconSVGs = {
  "layout": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
  "shopping-cart": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  "mail": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,7 12,13 2,7"/></svg>`,
  "users": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  "play-circle": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="10,8 16,12 10,16"/></svg>`,
  "file-text": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  "video": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23,7 16,12 23,17"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
  "package": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27,6.96 12,12.01 20.73,6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
  "zap": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/></svg>`,
  "edit-3": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
  "film": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/><line x1="17" y1="17" x2="22" y2="17"/></svg>`,
  "image": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/></svg>`,
  "award": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88"/></svg>`,
  "message-circle": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  "book-open": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  "edit": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  "play": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5,3 19,12 5,21"/></svg>`,
  "help-circle": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg>`,
  "git-branch": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>`,
  "headphones": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
  "cpu": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  "dollar-sign": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  "search": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  "calendar": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  "trending-up": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,6 13.5,15.5 8.5,10.5 1,18"/><polyline points="17,6 23,6 23,12"/></svg>`,
  "trello": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="3" height="9"/><rect x="14" y="7" width="3" height="5"/></svg>`,
  "link": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  "shield": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  "shopping-bag": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  "map-pin": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  "rocket": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
  "settings": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  "bar-chart": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>`,
  "grid": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`
};

function getIconSVG(iconName) {
  return iconSVGs[iconName] || iconSVGs["layout"];
}

// ── App accent colors (brand kit) ──
const appAccents = {
  "clickcampaigns": "#6c63ff",
  "pagebuilder": "#0ea5e9",
  "blogbaser": "#f97316",
  "creatorstudio": "#ec4899",
  "imager": "#a855f7",
  "brandbaser": "#6c63ff",
  "chatbaser": "#14b8a6",
  "courses": "#f59e0b",
  "docsigner": "#3b82f6",
  "videoplayer": "#8b5cf6",
  "quizfunnels": "#ec4899",
  "funnelmapper": "#6366f1",
  "hdhelpdesk": "#22c55e",
  "scalegpts": "#06b6d4",
  "highticketgpt": "#eab308",
  "pipeleads-finder": "#3b82f6",
  "calendarbug": "#f97316",
  "pipeleads-crm": "#22c55e",
  "invoicer": "#14b8a6",
  "projectbaser": "#8b5cf6",
  "affiliatepages": "#f59e0b",
  "tosdocs": "#64748b",
  "localsparkseo": "#f97316",
  "mystore": "#ec4899"
};

// Returns a branded icon element with accent-colored icon in tinted container
function getAppIcon(appId) {
  const app = apps.find(a => a.id === appId);
  if (!app) return '';
  const color = appAccents[appId] || '#6c63ff';
  const svg = getIconSVG(app.icon);
  return `<span class="app-logo-icon" style="background:${color}14;border:1px solid ${color}33;color:${color}">${svg}</span>`;
}
