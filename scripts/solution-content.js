"use strict";

const groups = [
  {
    id: "experts",
    name: "Experts who teach",
    helper: "Package what you know",
    tone: "coral",
    icon: "learning",
    solutions: ["experts", "infopreneurs", "personal-development", "ai-educators"]
  },
  {
    id: "commerce",
    name: "Commerce",
    helper: "Turn attention into revenue",
    tone: "lime",
    icon: "websites",
    solutions: ["ecommerce", "affiliate-marketers", "business-opportunity", "passion-projects"]
  },
  {
    id: "creators",
    name: "Creators",
    helper: "Own more of the audience",
    tone: "lilac",
    icon: "media",
    solutions: ["youtubers", "influencers", "digital-marketers"]
  },
  {
    id: "organizations",
    name: "Organizations",
    helper: "Give the team one system",
    tone: "peach",
    icon: "operations",
    solutions: ["agencies", "b2b", "saas"]
  },
  {
    id: "niches",
    name: "Popular niches",
    helper: "Start with familiar language",
    tone: "mint",
    icon: "campaign",
    solutions: ["health-wellness", "real-estate", "finance", "relationships"]
  }
];

const solutions = [
  {
    slug: "experts",
    name: "Coaches, speakers & authors",
    navLabel: "Coaches · Speakers · Authors",
    group: "experts",
    tone: "coral",
    eyebrow: "For experts who teach",
    headline: "Build, sell, and deliver your expert offer—without doing six marketing jobs yourself.",
    description: "Plan the campaign, explain the offer, publish the page, book the call, and deliver the program from one shared business brief.",
    pains: [
      ["The expertise is clear. The campaign is not.", "You know what clients need, but turning that knowledge into a launch keeps becoming a second profession."],
      ["Every handoff starts with another explanation.", "The copywriter, page builder, designer, and course platform each need a fresh version of the same brief."],
      ["Booking and delivery live in different worlds.", "The promise made before the call can disappear by the time the client enters the program."],
      ["Admin keeps winning the calendar.", "The work that builds authority gets pushed behind scheduling, documents, follow-up, and fulfillment."]
    ],
    apps: [["clickcampaigns", "Plan the campaign"], ["highticketgpt", "Shape the premium offer"], ["pagebuilder", "Publish the argument"], ["calendarbug", "Book the conversation"], ["courses", "Deliver the program"], ["videoplayer", "Turn video into action"]],
    outcomes: [["A campaign with a spine", "Message, offer, pages, and follow-up begin from one approved direction."], ["A clearer path to yes", "Prospects can understand the value before they ever reach your calendar."], ["Delivery that matches the promise", "The learning experience carries the same intent as the campaign that sold it."]],
    closing: "Put your expertise back at the center of the business."
  },
  {
    slug: "infopreneurs",
    name: "Infopreneurs",
    navLabel: "Infopreneurs",
    group: "experts",
    tone: "lilac",
    eyebrow: "For infopreneurs",
    headline: "Turn your knowledge into a product people can find, buy, and use.",
    description: "Organize your ideas once. Use them to build the campaign, sales page, product, publication, and learning experience without starting over in every tool.",
    pains: [
      ["The knowledge is trapped in files.", "Years of notes, recordings, and frameworks never become a product people can navigate."],
      ["Every offer starts from a blank page.", "The next course, book, or membership repeats research and positioning you already finished."],
      ["Publishing and selling drift apart.", "Content grows one direction while the offer and follow-up tell a different story."],
      ["The catalog becomes harder to explain.", "More products can create more confusion when there is no campaign system tying them together."]
    ],
    apps: [["brandbaser", "Preserve the source truth"], ["clickcampaigns", "Build the campaign"], ["pagebuilder", "Publish the offer"], ["courses", "Structure the learning"], ["blogbaser", "Grow the publication"], ["mystore", "Sell the catalog"]],
    outcomes: [["Knowledge becomes reusable", "Approved ideas can shape more than one page, product, or campaign."], ["The catalog tells one story", "Offers connect to a clear audience and a deliberate next step."], ["Publishing compounds", "Content can strengthen the campaign instead of competing with it."]],
    closing: "Give the knowledge a system built to carry it."
  },
  {
    slug: "personal-development",
    name: "Personal development",
    navLabel: "Personal Development",
    group: "experts",
    tone: "navy",
    eyebrow: "For personal-development businesses",
    headline: "Sell the transformation. Then deliver an experience that lives up to it.",
    description: "Connect the campaign, enrollment page, booking flow, lessons, videos, and live support around the result your customer came to achieve.",
    pains: [
      ["Transformation is difficult to show on a feature list.", "The buyer needs to see the journey, not another pile of modules."],
      ["Trust breaks at the seams.", "A warm message can lead into a cold page, a generic checkout, and a disconnected member area."],
      ["The community outgrows the curriculum.", "Conversations, resources, and live teaching scatter faster than the program can absorb them."],
      ["The founder becomes the reminder system.", "Progress depends on manually nudging every person through the next step."]
    ],
    apps: [["clickcampaigns", "Frame the transformation"], ["pagebuilder", "Show the journey"], ["courses", "Deliver the program"], ["calendarbug", "Schedule live support"], ["videoplayer", "Guide the next action"], ["creatorstudio", "Create teaching formats"]],
    outcomes: [["A promise people understand", "The campaign explains the before, the path, and the prize without flattening the work."], ["A more coherent experience", "Every step reinforces the transformation the customer chose."], ["More ways to keep momentum", "Live, visual, and structured learning can support different moments in the journey."]],
    closing: "Build the experience around the change—not the software."
  },
  {
    slug: "ai-educators",
    name: "AI educators",
    navLabel: "AI Educators",
    group: "experts",
    tone: "mint",
    eyebrow: "For AI educators",
    headline: "Turn this week’s AI update into a complete lesson and campaign—before next week.",
    description: "Plan the release campaign, update the lesson, create the visuals, publish the page, and turn one verified demonstration into every format your students need.",
    pains: [
      ["The curriculum ages in public.", "A release can make last month’s screenshots and workflows feel ancient."],
      ["Teaching steals time from staying current.", "Research, testing, recording, editing, and publishing compete for the same hours."],
      ["Every update creates six production jobs.", "One useful discovery needs a lesson, page, email, video, thumbnail, and social explanation."],
      ["Students need systems, not headlines.", "Trend coverage creates attention; repeatable workflows create real learning."]
    ],
    apps: [["clickcampaigns", "Plan the release campaign"], ["courses", "Update the curriculum"], ["creatorstudio", "Multiply the formats"], ["imager", "Create current visuals"], ["pagebuilder", "Publish quickly"], ["blogbaser", "Build the knowledge library"]],
    outcomes: [["Faster response to change", "A release can become a coordinated teaching campaign instead of scattered posts."], ["One insight, several formats", "The lesson can move into the channels where students already learn."], ["A living knowledge business", "The publication and curriculum can evolve without restarting the whole platform."]],
    closing: "Keep the teaching current without making the business disposable."
  },
  {
    slug: "ecommerce",
    name: "E-commerce sellers",
    navLabel: "E-commerce",
    group: "commerce",
    tone: "lime",
    eyebrow: "For e-commerce sellers",
    headline: "Turn one product into a complete campaign that carries the click all the way to checkout.",
    description: "Choose the product angle, create the ads and visuals, publish the landing page, merchandise the store, and keep demand growing after launch day.",
    pains: [
      ["The product page carries too much weight.", "One template is expected to educate, persuade, compare, answer objections, and close."],
      ["Creative production never really stops.", "Every product, angle, season, and channel asks for another set of assets."],
      ["The campaign and storefront tell different stories.", "The ad earns the click, then the destination forgets the promise."],
      ["The catalog grows faster than the strategy.", "More SKUs create more pages and more campaigns without a clearer reason to buy."]
    ],
    apps: [["clickcampaigns", "Build the launch plan"], ["mystore", "Run the storefront"], ["pagebuilder", "Publish campaign pages"], ["imager", "Produce product creative"], ["creatorstudio", "Create channel formats"], ["blogbaser", "Grow product-led content"]],
    outcomes: [["Campaign and catalog alignment", "The click and destination can continue the same product story."], ["A repeatable creative rhythm", "New angles can move through a defined production path."], ["More than one route to purchase", "Landing pages, content, and the storefront can serve different buyer intent."]],
    closing: "Give every product a campaign—not just a listing."
  },
  {
    slug: "affiliate-marketers",
    name: "Affiliate marketers",
    navLabel: "Affiliate Marketers",
    group: "commerce",
    tone: "coral",
    eyebrow: "For affiliate marketers",
    headline: "Build affiliate pages that earn the click before they show the link.",
    description: "Research the angle, create an original recommendation, publish useful comparisons, make the visuals, map the offer path, and grow a content library you own.",
    pains: [
      ["Thin pages look interchangeable.", "When every recommendation repeats the vendor page, there is no reason to trust yours."],
      ["Promotions expire. Good research should not.", "The useful work disappears when it is trapped inside a short campaign."],
      ["Links become the operating system.", "Offers, bonuses, pages, and paths are difficult to see as one customer journey."],
      ["Creative arrives after the opportunity.", "By the time the page and assets are ready, the promotion has already moved on."]
    ],
    apps: [["clickcampaigns", "Find the campaign angle"], ["affiliatepages", "Build the recommendation"], ["blogbaser", "Grow the content library"], ["imager", "Create promotional visuals"], ["pagebuilder", "Publish the site"], ["funnelmapper", "Map the path"]],
    outcomes: [["Recommendations with a point of view", "The page can teach, compare, and explain before presenting the link."], ["Campaign work that compounds", "Research can become a lasting library instead of a one-week promotion."], ["A visible customer journey", "You can see how content, pages, and offers connect."]],
    closing: "Build an asset people trust before the click."
  },
  {
    slug: "business-opportunity",
    name: "Business opportunities",
    navLabel: "Business Opportunity",
    group: "commerce",
    tone: "peach",
    eyebrow: "For business-opportunity marketers",
    headline: "Give every partner one clear, approved campaign they can explain without making things up.",
    description: "Turn the offer into a clear story, map each enrollment path, publish the pages and videos, train the network, and keep partners on approved materials.",
    pains: [
      ["The offer is explained differently by everyone.", "Partners improvise when the core story and approved assets are hard to find."],
      ["Excitement outruns clarity.", "A fast launch can produce more claims than understanding."],
      ["The partner path is invisible.", "Recruitment, education, follow-up, and customer conversion blur into one funnel."],
      ["Campaign materials fragment immediately.", "Decks, pages, videos, and scripts spread across inboxes and outdated folders."]
    ],
    apps: [["clickcampaigns", "Build the approved campaign"], ["funnelmapper", "Map enrollment paths"], ["pagebuilder", "Publish the explanation"], ["videoplayer", "Guide the presentation"], ["courses", "Educate the network"], ["docsigner", "Handle agreements"]],
    outcomes: [["One campaign story", "The opportunity can be explained from a shared strategic source."], ["A visible partner journey", "Recruitment and customer paths can be designed deliberately."], ["Assets people can reuse", "Partners have clearer material to work from and fewer reasons to improvise."]],
    closing: "Make the opportunity easier to explain—and harder to distort."
  },
  {
    slug: "passion-projects",
    name: "Passion-project creators",
    navLabel: "Passion Projects",
    group: "commerce",
    tone: "lilac",
    eyebrow: "For passion-project creators",
    headline: "Turn the idea you keep postponing into a real offer people can buy and join.",
    description: "Find the audience, shape the offer, build the launch, publish the site, sell the product, and deliver the course without becoming a software expert first.",
    pains: [
      ["The idea has lived in your head for years.", "Every attempt to launch turns into a technology research project."],
      ["You are doing every specialist job yourself.", "Strategy, copy, design, pages, video, and delivery compete with the work you wanted to share."],
      ["The first launch feels too permanent.", "Perfectionism grows when every decision looks difficult to revise later."],
      ["The business starts with subscriptions.", "The carrying cost arrives before the confidence, audience, or operating rhythm."]
    ],
    apps: [["brandbaser", "Clarify the idea and audience"], ["clickcampaigns", "Build the launch"], ["pagebuilder", "Publish the invitation"], ["courses", "Deliver what you know"], ["mystore", "Sell the first offer"], ["creatorstudio", "Create campaign formats"]],
    outcomes: [["A first version with direction", "The project can become concrete without pretending every decision is final."], ["Less reinvention", "Brand, audience, and campaign thinking can travel into the next tool."], ["A business that grows around the idea", "Start with the needed apps and add more when the next job becomes real."]],
    closing: "The project does not need more waiting. It needs a first campaign."
  },
  {
    slug: "youtubers",
    name: "YouTubers",
    navLabel: "YouTubers",
    group: "creators",
    tone: "coral",
    eyebrow: "For YouTubers",
    headline: "Turn every strong video into a campaign, customer path, and business you own.",
    description: "Plan the campaign, create thumbnails and supporting formats, give viewers a clear next step, and lead them to products and courses outside the recommendation feed.",
    pains: [
      ["The audience belongs to the feed.", "A strong channel can still leave you unable to reach viewers directly."],
      ["Every upload becomes a production sprint.", "Thumbnail, title, clips, description, lead magnet, and follow-up all start separately."],
      ["Great videos end without a next step.", "Attention peaks, then disappears into another recommended video."],
      ["Monetization lives in disconnected tools.", "Courses, products, pages, and gated video each create another customer experience."]
    ],
    apps: [["clickcampaigns", "Build the campaign around the video"], ["creatorstudio", "Create supporting formats"], ["imager", "Develop thumbnail directions"], ["videoplayer", "Add the next action"], ["courses", "Deliver premium learning"], ["mystore", "Sell products and downloads"]],
    outcomes: [["More value from each idea", "One video can support a coordinated campaign and several useful formats."], ["A clearer viewer journey", "The content can lead somewhere you designed."], ["More of the audience relationship", "Products and learning can live outside the recommendation feed."]],
    closing: "Let the channel create the audience. Let the platform build the business around it."
  },
  {
    slug: "influencers",
    name: "Influencers",
    navLabel: "Influencers",
    group: "creators",
    tone: "pink",
    eyebrow: "For influencers",
    headline: "Turn rented reach into campaigns, pages, products, and customers you can reach again.",
    description: "Plan the campaign, create the content, publish a branded destination, and sell products or courses that keep working after the next post disappears.",
    pains: [
      ["Reach changes without warning.", "The same audience can feel close one week and unreachable the next."],
      ["Every partnership resets the workflow.", "Briefs, visuals, approvals, links, and reporting arrive in a new combination each time."],
      ["The brand lives inside rented profiles.", "There is no complete place where the audience can understand the offer and the person behind it."],
      ["Audience attention does not automatically become a business.", "Views and engagement still need a product, path, and customer experience."]
    ],
    apps: [["clickcampaigns", "Plan brand and product campaigns"], ["creatorstudio", "Produce platform formats"], ["imager", "Create campaign visuals"], ["pagebuilder", "Build an owned home"], ["mystore", "Sell products"], ["courses", "Package premium knowledge"]],
    outcomes: [["Campaigns beyond one post", "The idea can continue through a page, product, and customer path."], ["A clearer creative system", "Assets and formats can start from one campaign direction."], ["An owned brand experience", "The audience has somewhere to go that you control."]],
    closing: "Own the destination—not only the attention."
  },
  {
    slug: "digital-marketers",
    name: "Digital marketers",
    navLabel: "Digital Marketers",
    group: "creators",
    tone: "navy",
    eyebrow: "For digital marketers",
    headline: "Run the whole campaign from one brief—not twenty disconnected AI chats.",
    description: "Coordinate strategy, funnels, pages, copy, visuals, video, and publishing around one campaign goal on one platform.",
    pains: [
      ["Every specialist sees one slice.", "Copy, media, funnel, email, and design optimize their piece without seeing the campaign."],
      ["The brief changes as it travels.", "By the fifth handoff, the asset no longer answers the objective that started the work."],
      ["AI creates more drafts than decisions.", "Blank chat boxes increase output while leaving prioritization and ownership with you."],
      ["The stack becomes institutional memory.", "Nobody removes a tool because nobody remembers what might break."]
    ],
    apps: [["clickcampaigns", "Operate the campaign"], ["funnelmapper", "Map the customer journey"], ["pagebuilder", "Publish the experience"], ["creatorstudio", "Produce channel formats"], ["imager", "Build campaign visuals"], ["blogbaser", "Grow the content system"]],
    outcomes: [["A campaign-level view", "Strategy and production can stay connected across deliverables."], ["Fewer blank-box restarts", "Shared context gives each app a stronger starting point."], ["One platform with explicit jobs", "Every job runs in one place, with an app built to finish it."]],
    closing: "Give the campaign an operating system—not another prompt window."
  },
  {
    slug: "agencies",
    name: "Agencies",
    navLabel: "Agencies",
    group: "organizations",
    tone: "mint",
    eyebrow: "For agencies",
    headline: "Give every client campaign the same strong system without making the work generic.",
    description: "Capture client context once, then carry it into campaign planning, production, pages, project delivery, support, and billing without rebuilding the process for every account.",
    pains: [
      ["Every client starts from zero.", "The team rebuilds the brief, folder structure, stack, and communication pattern for each account."],
      ["Client context lives with one person.", "When the strategist is unavailable, production loses the decisions behind the work."],
      ["Delivery is harder to see than activity.", "More tasks and messages do not automatically create more campaign progress."],
      ["Operations grow faster than margin.", "Projects, support, documents, and billing multiply behind every creative engagement."]
    ],
    apps: [["brandbaser", "Preserve client context"], ["clickcampaigns", "Run campaign production"], ["pagebuilder", "Publish client experiences"], ["projectbaser", "Coordinate delivery"], ["hdhelpdesk", "Own support requests"], ["invoicer", "Manage billing records"]],
    outcomes: [["A repeatable client start", "New work can begin from a known operating pattern."], ["Context that survives handoffs", "Strategy can remain visible when work moves across the team."], ["Creative and operations in view", "Campaign output and client delivery stop feeling like separate businesses."]],
    closing: "Standardize the process without making the work generic."
  },
  {
    slug: "b2b",
    name: "B2B teams",
    navLabel: "B2B",
    group: "organizations",
    tone: "peach",
    eyebrow: "For B2B teams",
    headline: "Carry one B2B buying argument from target account to signed agreement.",
    description: "Connect prospect research, campaign strategy, focused pages, booking, pipeline work, and agreements across the long B2B buying cycle.",
    pains: [
      ["The buying committee never sees the same story.", "Different roles enter through different pages, calls, and documents."],
      ["Marketing stops at the handoff.", "The campaign earns interest, then sales rebuilds the context inside the CRM."],
      ["Long cycles hide momentum.", "A quiet week can mean thoughtful evaluation or a completely lost opportunity."],
      ["Every account asks for custom material.", "Personalization becomes a production bottleneck without a reusable campaign system."]
    ],
    apps: [["clickcampaigns", "Build the account campaign"], ["pipeleads-finder", "Research prospects"], ["pagebuilder", "Publish focused pages"], ["calendarbug", "Book the next conversation"], ["pipeleads-crm", "Move the opportunity"], ["docsigner", "Send agreements"]],
    outcomes: [["A shared buying argument", "Marketing and sales can work from the same campaign story."], ["A more visible opportunity path", "Research, conversations, and deal movement connect to the campaign."], ["Personalization with structure", "Account-specific work can start from reusable context instead of a blank page."]],
    closing: "Keep the campaign alive after the lead becomes an account."
  },
  {
    slug: "saas",
    name: "SaaS & software",
    navLabel: "SaaS & Software",
    group: "organizations",
    tone: "lilac",
    eyebrow: "For SaaS and software teams",
    headline: "Turn every meaningful product release into a campaign customers understand and use.",
    description: "Build the launch campaign, product page, educational content, demo, knowledge-grounded AI assistant, and support path around the software you already ship.",
    pains: [
      ["The product changes faster than the website.", "Marketing pages describe a version the team no longer sells."],
      ["Features arrive without a campaign.", "A release note is expected to create demand on its own."],
      ["The demo carries the entire sales story.", "Prospects reach a call before they understand the problem, mechanism, or fit."],
      ["Customer questions repeat at scale.", "The same setup and use-case gaps move from sales to onboarding to support."]
    ],
    apps: [["clickcampaigns", "Plan launches and releases"], ["pagebuilder", "Publish product stories"], ["blogbaser", "Build educational demand"], ["videoplayer", "Guide product demos"], ["chatbaser", "Ground product assistance"], ["hdhelpdesk", "Run customer support"]],
    outcomes: [["Releases with a reason to care", "Product changes can become complete campaigns instead of isolated announcements."], ["A stronger pre-demo experience", "The site and content can do more of the explanation before sales."], ["A connected learning loop", "Repeated questions can inform content, assistance, and support."]],
    closing: "Market the product with the same intention used to build it."
  },
  {
    slug: "health-wellness",
    name: "Health & wellness",
    navLabel: "Health & Wellness",
    group: "niches",
    tone: "lime",
    eyebrow: "For health and wellness businesses",
    headline: "Guide each customer from a private concern to the right next step.",
    description: "Build a responsible campaign, guided starting point, clear page, booking flow, learning experience, and video path without making medical or outcome claims.",
    pains: [
      ["The buyer arrives with a personal problem.", "Generic funnels can make a sensitive decision feel transactional."],
      ["The right starting point differs by person.", "One page cannot responsibly diagnose every need or readiness level."],
      ["Education and appointment setting split apart.", "Customers book before they understand the approach—or learn without ever taking the next step."],
      ["Progress needs more than content access.", "People need structure, reminders, and a clear next action."]
    ],
    apps: [["clickcampaigns", "Frame the customer journey"], ["quizfunnels", "Guide the starting point"], ["pagebuilder", "Publish the experience"], ["calendarbug", "Schedule the next step"], ["courses", "Deliver structured learning"], ["videoplayer", "Guide action from video"]],
    outcomes: [["A more relevant first step", "The journey can respond to what the customer is actually trying to solve."], ["Trust across the experience", "Campaign, page, booking, and delivery can speak with one voice."], ["Clearer momentum", "Every piece of content can point toward a deliberate next action."]],
    closing: "Build the experience around progress, clarity, and trust."
  },
  {
    slug: "real-estate",
    name: "Real estate",
    navLabel: "Real Estate",
    group: "niches",
    tone: "coral",
    eyebrow: "For real-estate professionals",
    headline: "Turn local attention into a relationship before the customer is ready to move.",
    description: "Plan local campaigns, research prospects, publish focused pages, book conversations, organize follow-up, and grow neighborhood search content across a long decision cycle.",
    pains: [
      ["Most leads are early, not ready.", "The relationship is won long before the listing appointment or showing request."],
      ["Local knowledge is difficult to scale.", "The same neighborhood questions are answered one conversation at a time."],
      ["Lead sources hide the full journey.", "Portal, referral, search, social, and open-house contacts enter with different context."],
      ["Follow-up becomes generic under volume.", "The most personal business in the market starts sending the least personal messages."]
    ],
    apps: [["clickcampaigns", "Plan local campaigns"], ["pipeleads-finder", "Research the market"], ["pagebuilder", "Publish focused pages"], ["calendarbug", "Book conversations"], ["pipeleads-crm", "Move relationships forward"], ["localsparkseo", "Build local search pages"]],
    outcomes: [["A longer relationship runway", "Content and campaigns can serve people before they are transaction-ready."], ["Local expertise that compounds", "Neighborhood knowledge can become a searchable business asset."], ["Context in the pipeline", "The source and reason for interest can stay connected to follow-up."]],
    closing: "Be useful before the market asks the customer to choose."
  },
  {
    slug: "finance",
    name: "Finance",
    navLabel: "Finance",
    group: "niches",
    tone: "navy",
    eyebrow: "For finance educators and advisors",
    headline: "Teach the financial decision clearly before you ask for the appointment.",
    description: "Build the education campaign, page, video, booking flow, learning experience, and website documents while your licensed, legal, and compliance teams keep control of every claim.",
    pains: [
      ["Trust takes longer than a landing page.", "People need to understand the approach before they are ready to discuss the decision."],
      ["Complex ideas become generic promises.", "Nuance disappears when every campaign is forced into the same financial headline."],
      ["Education and conversion pull apart.", "The most useful content often has no deliberate path into a conversation or program."],
      ["Website details fall behind.", "Programs, disclosures, and customer-facing documents change on different schedules."]
    ],
    apps: [["clickcampaigns", "Build the education campaign"], ["pagebuilder", "Publish the explanation"], ["videoplayer", "Guide the demonstration"], ["calendarbug", "Book conversations"], ["courses", "Deliver financial education"], ["tosdocs", "Manage website documents"]],
    outcomes: [["Education before persuasion", "The campaign can help the audience understand the problem and approach."], ["A clearer route to conversation", "Useful content can lead to an appropriate next step."], ["A more coherent public experience", "Pages, learning, video, and website documents can stay easier to manage."]],
    closing: "Build the trust journey with the care the decision deserves."
  },
  {
    slug: "relationships",
    name: "Relationship educators",
    navLabel: "Relationships",
    group: "niches",
    tone: "pink",
    eyebrow: "For relationship educators and coaches",
    headline: "Give a deeply personal decision a private, useful first step.",
    description: "Connect trust-first campaign language, guided self-selection, thoughtful pages, booking, courses, and video without asking for sensitive details too soon.",
    pains: [
      ["The problem is emotional before it is logical.", "Generic conversion language can make the customer feel processed instead of understood."],
      ["Two people may enter at different stages.", "One partner may be ready while the other is still deciding whether the problem is real."],
      ["Public content has private consequences.", "The journey needs useful education without forcing personal disclosure too early."],
      ["The next step can feel too large.", "Going from a social post directly to a call or full program creates unnecessary friction."]
    ],
    apps: [["clickcampaigns", "Shape the trust journey"], ["quizfunnels", "Guide a private starting point"], ["pagebuilder", "Publish thoughtful pages"], ["calendarbug", "Offer the next conversation"], ["courses", "Deliver structured support"], ["videoplayer", "Create guided next steps"]],
    outcomes: [["A gentler first action", "The customer can begin with education and self-selection."], ["Language that respects the decision", "The campaign can stay direct without becoming impersonal."], ["A connected path to support", "Content, pages, booking, and delivery can reinforce the same journey."]],
    closing: "Make the first step feel safe enough to take."
  }
];

/*
 * Page-level conversion arguments live here—not in the renderer—so every
 * audience page can keep the shared layout without inheriting shared filler.
 */
const solutionArguments = {
  experts: {
    heroSupport: "Run your contacts, campaigns, booking, and delivery from one agent-native platform.",
    problemHeading: "You became the expert. Then marketing took over your calendar.",
    problemIntro: "The offer may be strong, but the campaign, page, booking path, delivery, and follow-up still demand five different jobs from one person.",
    stackHeading: "Build the campaign, book the buyer, and deliver the program.",
    stackIntro: "These six apps cover the work between a clear expert offer and a customer who can buy, book, and begin.",
    flowHeading: "From expertise to enrollment in three moves.",
    flowIntro: "Keep the promise, sales argument, and delivery experience pointed at the same transformation.",
    flow: [["Package the argument", "Campaigns and High Ticket Offers turn the expertise into a campaign and premium offer."], ["Publish the path", "Pages and Calendar explain the value and book the right conversation."], ["Deliver the result", "Courses and Video turn the promise into structured learning and clear next actions."]],
    crmHeading: "Your CRM, campaigns, and delivery in one place.",
    crmCopy: "CRM holds the contacts and pipeline. The CRM Platform runs the campaign, the booking path, and the program, with agents doing the work you hand them.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Other expert businesses use a different sales motion.",
    faqs: [["Can I run my contacts on The CRM Platform?", "Yes. CRM holds your contacts and pipeline, and the campaign, pages, course, and booking run in the same platform."], ["Is this only for high-ticket coaching?", "No. The same stack can support books, speaking, memberships, courses, and advisory offers; the offer and path change."]],
    closingCopy: "Choose the first job stealing time from your expertise, then open the app built to handle it."
  },
  infopreneurs: {
    heroSupport: "Turn approved knowledge into campaigns, pages, products, and publishing, with your records and sales in the same platform.",
    problemHeading: "Your knowledge is valuable. The files are not the product.",
    problemIntro: "Notes, recordings, frameworks, and old campaigns cannot compound until they become a clear offer, a published argument, and an experience people can buy and use.",
    stackHeading: "Turn source knowledge into a campaign, product, and publication.",
    stackIntro: "This stack preserves what you know, builds the selling story, publishes the offer, and delivers the finished product.",
    flowHeading: "Reuse the knowledge instead of rewriting it in every tool.",
    flowIntro: "One approved source can guide the campaign, page, curriculum, publication, and catalog.",
    flow: [["Capture the source truth", "Brands organizes the audience, offer, voice, and knowledge the next apps need."], ["Build and publish the offer", "Campaigns and Pages turn that source into a campaign and sales experience."], ["Deliver and compound", "Courses, Blog, and Store turn the knowledge into learning, content, and products."]],
    crmHeading: "Your knowledge, sales, and customers in one place.",
    crmCopy: "The CRM Platform runs knowledge, campaigns, pages, publishing, and delivery. CRM handles records and sales.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other knowledge-business models.",
    faqs: [["Can I reuse existing material?", "Yes. The goal is to organize approved source knowledge and reuse it across new campaigns and products—not force another blank start."], ["Do I need every app on day one?", "No. Start with the product, campaign, or publishing job that is currently blocking revenue."]],
    closingCopy: "Pick the knowledge asset closest to revenue and give it a complete path to market."
  },
  "personal-development": {
    heroSupport: "Run the campaign, the delivery, and the customer relationship from one agent-native platform.",
    problemHeading: "The transformation breaks when the customer experience feels stitched together.",
    problemIntro: "A powerful message can lose trust when it leads to a generic page, disconnected booking flow, scattered videos, and a member area that forgets the promise.",
    stackHeading: "Sell and support the transformation as one experience.",
    stackIntro: "These apps connect the campaign, page, program, live support, video guidance, and creative formats around the change the customer wants.",
    flowHeading: "Show the path before asking the buyer to take it.",
    flowIntro: "The customer should see the before, the method, and the next step without translating six different systems.",
    flow: [["Frame the transformation", "Campaigns turns the before, path, and desired result into one campaign direction."], ["Publish the journey", "Pages and Calendar explain the program and offer the right live step."], ["Support the work", "Courses, Video, and Studio deliver structured and visual reinforcement."]],
    crmHeading: "One platform for the whole transformation.",
    crmCopy: "The CRM Platform runs the campaign, the customer experience, the course, and the follow-up in one place, so the journey never breaks between tools.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "See other expert-led business paths.",
    faqs: [["Will The CRM Platform replace my community?", "It can. Courses includes curriculum, community, and live experiences, with campaign, page, video, and booking tools in the same platform."], ["Can I start with one program?", "Yes. Build the first complete path around the offer you already intend to sell."]],
    closingCopy: "Make every step reinforce the transformation the customer came to achieve."
  },
  "ai-educators": {
    heroSupport: "Run campaigns, email, CRM, and production in one platform that moves as fast as the tools you cover.",
    problemHeading: "AI changes faster than a traditional content calendar can move.",
    problemIntro: "A single release can force new research, screenshots, lessons, pages, videos, thumbnails, and emails before the last update has finished publishing.",
    stackHeading: "Turn one verified AI update into a complete teaching campaign.",
    stackIntro: "Plan the release story, update the curriculum, create the visual formats, publish the page, and grow a searchable knowledge library.",
    flowHeading: "Research once. Teach it in every useful format.",
    flowIntro: "The workflow begins with a tested change and ends with a campaign, lesson, page, visual, and article your audience can use.",
    flow: [["Verify the change", "Start with the tested model, tool, or workflow and decide what the audience needs to understand."], ["Build the teaching campaign", "Campaigns, Courses, Studio, and Images shape the lesson and supporting formats."], ["Publish the update", "Pages and Blog give the material a current destination and searchable shelf life."]],
    crmHeading: "Your teaching business runs on one platform.",
    crmCopy: "The CRM Platform handles the campaign, creative, curriculum, page, publication, email, and CRM in one place.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other expert and creator workflows.",
    faqs: [["Does AI write the curriculum without review?", "No. Use AI-assisted workflows to organize and draft, then verify every technical claim, example, and screenshot before publishing."], ["Does The CRM Platform include email?", "Yes. Mail runs email, sequences, and automations in the same platform as your campaigns and courses."]],
    closingCopy: "Turn the next verified change into teaching before the market moves on."
  },
  ecommerce: {
    heroSupport: "Run the store, the campaign, the creative, and the customer follow-up from one agent-native platform.",
    problemHeading: "The ad makes a promise. The product page forgets it.",
    problemIntro: "Campaign strategy, creative, landing pages, storefront merchandising, and follow-up content often pull in different directions while one template carries the entire sale.",
    stackHeading: "Give each product a campaign, creative system, and buying path.",
    stackIntro: "These apps connect the launch angle to the storefront, page, visual assets, channel formats, and content that keeps demand alive.",
    flowHeading: "Move from product truth to purchase without losing the angle.",
    flowIntro: "Keep the promise consistent from the first campaign decision through the page and storefront.",
    flow: [["Choose the buying angle", "Campaigns defines the product argument and the campaign that carries it."], ["Build the destination and creative", "Pages, Images, and Studio create the page and channel-ready assets."], ["Sell and compound", "Store handles the catalog path while Blog grows product-led search content."]],
    crmHeading: "Your store, customers, and campaigns in one place.",
    crmCopy: "Store runs the storefront and CRM runs the customer relationship. Campaign, creative, landing pages, and content live in the same platform.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other commerce and promotion models.",
    faqs: [["Can I run my store on The CRM Platform?", "Yes. Store runs the storefront, and campaign, creative, pages, and content live in the same platform."], ["Is the creative automatically approved?", "No. Every product claim, visual, offer, and campaign asset remains yours to review."]],
    closingCopy: "Pick one product and build the complete campaign around the reason to buy it."
  },
  "affiliate-marketers": {
    heroSupport: "Own your audience, research, pages, visuals, and mapping in one platform that makes each recommendation worth trusting.",
    problemHeading: "Copied vendor pages do not earn trust.",
    problemIntro: "Thin reviews, rushed promotion assets, scattered links, and short launch windows turn useful research into disposable campaign work.",
    stackHeading: "Build a recommendation—not another bridge page.",
    stackIntro: "Research the angle, assemble the product evidence, publish the recommendation, create the visuals, and connect the offer path.",
    flowHeading: "Teach first. Recommend second. Track the path.",
    flowIntro: "The campaign should make the buyer more informed before the affiliate link appears.",
    flow: [["Find the argument", "Campaigns identifies the audience, problem, angle, and content the recommendation must answer."], ["Build the recommendation", "Affiliate Pages, Blog, Images, and Pages assemble the evidence, page, content, and visuals."], ["Map the offer path", "Funnel Mapping makes the route from content to recommendation and vendor destination visible."]],
    crmHeading: "Your audience and your recommendations in one place.",
    crmCopy: "The CRM Platform runs research, campaign strategy, recommendation pages, visuals, content, email, and CRM follow-up from one platform.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other commerce and offer models.",
    faqs: [["Does Affiliate Pages scrape or copy vendor sales pages?", "No. It helps you build original, product-led recommendation content from approved source material and your own point of view."], ["Does The CRM Platform manage the affiliate program?", "The Affiliate Pages workflow is for the promoter's recommendation site. Vendor and affiliate-program tooling belongs to the separate Pay selling platform roadmap."]],
    closingCopy: "Make the next recommendation useful enough to earn the click."
  },
  "business-opportunity": {
    heroSupport: "Run one approved campaign, page, education, and asset system for your whole field team.",
    problemHeading: "If every partner explains the offer differently, you do not have one campaign.",
    problemIntro: "Recruitment, education, customer conversion, partner materials, video, and agreements can fragment before the opportunity is even understood.",
    stackHeading: "Build one approved story partners can explain and reuse.",
    stackIntro: "These apps coordinate the campaign, enrollment paths, pages, presentation, education, and agreement workflow.",
    flowHeading: "Turn the opportunity into a visible enrollment system.",
    flowIntro: "The core explanation should survive every partner handoff and every customer path.",
    flow: [["Approve the story", "Campaigns establishes the campaign argument and the approved language partners should use."], ["Map and publish the paths", "Funnel Mapping, Pages, and Video make enrollment and customer journeys visible."], ["Educate and document", "Courses and Documents support partner education and agreement handling."]],
    crmHeading: "One approved system for the whole field team.",
    crmCopy: "The CRM Platform supplies the campaign, pages, education, and assets, with CRM and email in the same platform.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other commerce-driven audiences.",
    faqs: [["Does this guarantee partner compliance?", "No. You remain responsible for claims, disclosures, approvals, training, and legal review."], ["Do partners get permission to rewrite the materials?", "That is your operating decision. The recommended system gives them approved assets and a clearer source story to reduce improvisation."]],
    closingCopy: "Approve the explanation once, then build every partner path around it."
  },
  "passion-projects": {
    heroSupport: "Start with the campaign, page, store, or course that gets the idea moving. Add a CRM only when a real customer relationship needs one.",
    problemHeading: "Your idea does not need another year of software research.",
    problemIntro: "Strategy, copy, pages, design, checkout, course delivery, and promotion can turn one meaningful project into seven unfamiliar professions.",
    stackHeading: "Turn the idea into a campaign people can join and buy.",
    stackIntro: "Clarify the audience, build the launch, publish the invitation, deliver the program, sell the offer, and create the campaign formats.",
    flowHeading: "Go from idea to first customer without building a software company.",
    flowIntro: "Start with a clear person and offer, then use one focused app for each next job.",
    flow: [["Make the idea specific", "Brands and Campaigns clarify the audience, offer, and launch argument."], ["Publish and sell", "Pages and Store create the invitation and buying path."], ["Deliver and promote", "Courses and Studio turn the knowledge into an experience and campaign formats."]],
    crmHeading: "Start without a CRM. Add Sales Suite when you need one.",
    crmCopy: "Begin with the campaign, page, store, or course. CRM is ready when the customer relationship needs it.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "See other creator and commerce starting points.",
    faqs: [["Do I need all six apps to launch?", "No. The stack shows the complete path. Start with the specific job blocking the first sale or delivery."], ["What if the first offer changes?", "That is expected. Keep the source context editable and improve the campaign from real feedback."]],
    closingCopy: "Choose the smallest complete version and put the first campaign in motion."
  },
  youtubers: {
    heroSupport: "Run your subscribers, campaigns, media, products, and courses from one platform built around the next strong video.",
    problemHeading: "The video earns attention. The algorithm decides what happens next.",
    problemIntro: "Without an owned page, offer, product, course, or follow-up path, a strong upload can end at another recommended video.",
    stackHeading: "Turn each strong video into a campaign and owned customer path.",
    stackIntro: "Plan the campaign, create supporting formats and thumbnails, guide the next action, and give products and learning somewhere to live.",
    flowHeading: "Use one video idea more than once.",
    flowIntro: "Build the campaign around the idea before breaking it into the formats, destination, and offer.",
    flow: [["Build the campaign spine", "Campaigns defines the audience, angle, offer, and next action around the video."], ["Create the formats", "Studio and Images turn the direction into supporting assets and thumbnail options."], ["Own the destination", "Video, Courses, and Store guide viewers into learning and products you control."]],
    crmHeading: "Your subscribers, products, and courses in one place.",
    crmCopy: "The CRM Platform handles the campaign, creative, video action, course, product, email, and CRM layers in one platform.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other audience-led business models.",
    faqs: [["Does this replace YouTube?", "No. YouTube can remain the discovery channel; The CRM Platform builds the campaign and owned destination around it."], ["Are thumbnails generated without review?", "No. Use the tools to explore directions, then approve every visual and claim before publishing."]],
    closingCopy: "Give the next video an owned destination before you publish it."
  },
  influencers: {
    heroSupport: "Run contacts, follow-up, campaigns, creative, pages, and products from one platform that turns a post into an owned asset.",
    problemHeading: "Reach is rented. Your customer path should not be.",
    problemIntro: "Platform changes, short partnership windows, scattered assets, and disconnected product tools leave the business exposed to the next feed decision.",
    stackHeading: "Turn influence into an owned campaign, page, and product path.",
    stackIntro: "Plan the campaign, create channel formats and visuals, publish an owned home, then sell products or premium learning.",
    flowHeading: "Move the audience from the feed into an experience you control.",
    flowIntro: "The post creates attention; the campaign and destination turn it into a durable customer relationship.",
    flow: [["Choose the campaign", "Campaigns turns the partnership or product into a clear audience argument."], ["Create the assets and destination", "Studio, Images, and Pages build the formats and owned page."], ["Sell beyond the post", "Store and Courses give products and premium knowledge a permanent home."]],
    crmHeading: "Your contacts and your products in one place.",
    crmCopy: "The CRM Platform runs campaign, creative, pages, products, learning, email, and CRM follow-up in one platform.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other creator business paths.",
    faqs: [["Do I have to leave the social platform?", "No. Keep publishing where the audience already is; build a destination and product path you control."], ["Can I use this for sponsorship campaigns?", "Yes, when the brand brief, claims, approvals, and assets are reviewed by the people responsible for the partnership."]],
    closingCopy: "Use the next post to build an asset that lasts beyond the feed."
  },
  "digital-marketers": {
    heroSupport: "Run the CRM, funnels, automations, campaigns, and production from one agent-native platform.",
    problemHeading: "More AI drafts do not create one coordinated campaign.",
    problemIntro: "Strategy, funnel, copy, page, media, and search teams can each produce good work while the campaign objective disappears between handoffs.",
    stackHeading: "Give the campaign one operating spine from strategy to distribution.",
    stackIntro: "These apps connect campaign direction, funnel mapping, pages, channel formats, visual production, and publishing.",
    flowHeading: "Brief once. Produce the campaign across channels.",
    flowIntro: "Keep the objective and approved context visible as the work moves from strategy into assets.",
    flow: [["Run the campaign argument", "Campaigns organizes the audience, offer, angles, and production work."], ["Map and publish the experience", "Funnel Mapping and Pages make the customer route and pages visible."], ["Produce and compound", "Studio, Images, and Blog create channel formats, visuals, and search content."]],
    crmHeading: "CRM, funnels, and automations in one platform.",
    crmCopy: "CRM runs contacts and pipelines. Mail runs email and automations. Pages and Campaigns run the pages and campaigns. Agents can run all of it for you.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare creator and organization workflows.",
    faqs: [["Is The CRM Platform a CRM replacement?", "Yes. CRM runs contacts and pipelines, and Mail runs email and automations in the same platform."], ["Does AI make the campaign decisions?", "No. AI helps structure and produce work from context; your team approves strategy, claims, assets, and launch decisions."]],
    closingCopy: "Put the next campaign in one system before adding another prompt window."
  },
  agencies: {
    heroSupport: "Run every client’s campaigns, delivery, support, and billing from one repeatable platform.",
    problemHeading: "Every custom client process quietly taxes agency margin.",
    problemIntro: "When client truth lives with one strategist and each account rebuilds the brief, tools, folders, delivery, support, and billing pattern, operations grow faster than revenue.",
    stackHeading: "Standardize the client campaign without making the work generic.",
    stackIntro: "Preserve client context, run campaign production, publish the experience, coordinate delivery, handle support, and manage invoices.",
    flowHeading: "Give every account the same strong operating start.",
    flowIntro: "The process repeats; the client strategy and creative direction remain specific.",
    flow: [["Capture client truth", "Brands preserves the brand, audience, offer, voice, and source decisions."], ["Run and publish the campaign", "Campaigns and Pages connect production to the approved client argument."], ["Operate the account", "Projects, HelpDesk, and Invoices support delivery, requests, and billing records."]],
    crmHeading: "Every client on one platform.",
    crmCopy: "The CRM Platform supplies client context, campaigns, pages, CRM, projects, support, and billing in one place, with a separate workspace for each client.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other organization operating models.",
    faqs: [["Does every client need a separate stack?", "Use the same operating pattern while keeping each client's source context, claims, assets, and approvals separate."], ["Does HelpDesk make autonomous AI support decisions?", "No approved public claim says that. Treat support as a human-owned workflow until a verified AI mechanism is documented."]],
    closingCopy: "Standardize the next client start before another custom process becomes permanent."
  },
  b2b: {
    heroSupport: "Run research, campaigns, pages, booking, documents, and pipeline from one agent-native platform.",
    problemHeading: "Marketing earns the lead. Sales rebuilds the story from scratch.",
    problemIntro: "Buying committees enter through different pages, assets, calls, and documents while long deal cycles make context and momentum difficult to see.",
    stackHeading: "Connect account research, campaign, page, booking, pipeline, and agreement.",
    stackIntro: "These apps carry one buying argument from the target account through the next conversation and signed document.",
    flowHeading: "Move from target account to signed next step.",
    flowIntro: "Keep the campaign reason, account context, and sales action connected across a longer decision cycle.",
    flow: [["Find and frame the account", "LeadFinder researches prospects while Campaigns builds the account campaign."], ["Publish and book", "Pages and Calendar create the focused destination and next conversation."], ["Move and document the deal", "CRM is intended to organize the opportunity while Documents handles agreements; CRM operations remain under re-verification."]],
    crmHeading: "Your pipeline and your campaigns in one place.",
    crmCopy: "The CRM Platform runs account research, campaigns, pages, booking, and documents. CRM runs the pipeline, so the follow-up runs itself.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other organization sales motions.",
    faqs: [["Are LeadFinder and CRM the same product?", "No. LeadFinder discovers and organizes prospects. CRM is the separate intended pipeline workspace."], ["Does The CRM Platform include a CRM?", "Yes. CRM runs the pipeline, and LeadFinder finds and organizes the prospects that feed it."]],
    closingCopy: "Give the next account one campaign story from research through agreement."
  },
  saas: {
    heroSupport: "Run the campaign, education, demo, assistance, and support around every release from one agent-native platform.",
    problemHeading: "The product changed. The website still sells the old version.",
    problemIntro: "Feature releases, product pages, demos, education, assistance, and support can drift apart until the customer learns the product through repeated confusion.",
    stackHeading: "Turn each meaningful release into a campaign customers understand.",
    stackIntro: "Plan the release, publish the product story, build educational demand, guide the demo, and support repeated questions.",
    flowHeading: "Move from shipped feature to informed customer.",
    flowIntro: "The release needs a reason to care, an explanation, a demonstration, and a support path.",
    flow: [["Build the release argument", "Campaigns turns the product change into a clear audience, problem, mechanism, and campaign."], ["Publish and demonstrate", "Pages, Blog, and Video explain the value before and during the demo."], ["Assist and support", "ChatAgent uses approved knowledge for AI assistance while HelpDesk owns the human support workflow."]],
    crmHeading: "Your product stays yours. Your go-to-market runs here.",
    crmCopy: "The CRM Platform handles campaign, content, pages, demos, assistance, and support in one platform, while your product data stays in your product.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other organization growth paths.",
    faqs: [["Does ChatAgent answer from the open web?", "Its approved posture is knowledge-grounded assistance. Define and review the source knowledge before relying on answers."], ["Is HelpDesk an autonomous AI help desk?", "No approved public claim establishes that. Keep human ownership explicit."]],
    closingCopy: "Give the next release a campaign before the changelog is expected to create demand."
  },
  "health-wellness": {
    heroSupport: "Keep sensitive records in the practice systems built to protect them. Run your public education and marketing on The CRM Platform.",
    problemHeading: "A sensitive decision deserves more than a generic funnel.",
    problemIntro: "The buyer may need education, self-selection, scheduling, and structured support before a responsible next step becomes clear.",
    stackHeading: "Build a clear path from concern to the right next action.",
    stackIntro: "These apps support audience-aware campaigns, guided starting points, pages, scheduling, learning, and video.",
    flowHeading: "Educate first. Guide the starting point. Support progress.",
    flowIntro: "Keep the journey useful without making diagnostic, treatment, or outcome claims the software cannot support.",
    flow: [["Frame the responsible campaign", "Campaigns organizes the audience, problem, approach, and approved claim boundaries."], ["Guide and schedule", "Quiz, Pages, and Calendar create a self-selection and booking path."], ["Deliver structured support", "Courses and Video provide learning and clear next actions."]],
    crmHeading: "Marketing runs here. Protected records stay protected.",
    crmCopy: "Use The CRM Platform for marketing and education. Records, scheduling, consent, and regulated information belong in the systems responsible for them.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other trust-heavy audience paths.",
    faqs: [["Does Quiz diagnose a customer?", "No approved claim allows diagnosis. Use it for guided self-selection and educational routing, with professional and legal review."], ["Does The CRM Platform replace my practice software?", "No. Keep regulated records and operational systems where they belong."]],
    closingCopy: "Build the first step around clarity, consent, and a responsible next action."
  },
  "real-estate": {
    heroSupport: "Run local campaigns, content, scheduling, research, and your pipeline from one agent-native platform.",
    problemHeading: "The relationship starts months before the customer is ready to move.",
    problemIntro: "Portal leads, referrals, search traffic, social contacts, and open-house visitors enter with different context while generic follow-up treats them all the same.",
    stackHeading: "Turn local attention into a visible relationship path.",
    stackIntro: "Plan local campaigns, research the market, publish focused pages, book conversations, organize opportunities, and grow local search content.",
    flowHeading: "Be useful before the listing or showing becomes urgent.",
    flowIntro: "The workflow connects local expertise to an appropriate next conversation over a longer decision cycle.",
    flow: [["Build the local campaign", "Campaigns and LeadFinder define the market and research relevant prospects."], ["Publish and book", "Pages and Calendar turn local questions into focused pages and conversations."], ["Nurture the relationship", "Local SEO in Blog builds neighborhood search pages while CRM is intended to organize deal context; CRM operations remain under re-verification."]],
    crmHeading: "Your pipeline and your local marketing in one place.",
    crmCopy: "The CRM Platform runs campaigns, research, pages, scheduling, and local content. CRM keeps every deal, reply, and follow-up in one place. Transaction records stay in your transaction system.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other long-consideration customer journeys.",
    faqs: [["Does LeadFinder replace a real-estate CRM?", "No. LeadFinder searches and organizes prospect records. CRM runs the sales pipeline."], ["Can The CRM Platform help with local SEO?", "Yes. Local SEO, built into Blog, plans, drafts, and scores local pages for your service area. Review every market claim and location detail before publishing."]],
    closingCopy: "Publish the next useful local answer before the customer is ready to choose."
  },
  finance: {
    heroSupport: "Run public education, campaigns, pages, video, and scheduling on The CRM Platform. Regulated records stay in your approved compliance systems.",
    problemHeading: "Financial trust takes more than a conversion headline.",
    problemIntro: "Complex ideas, long consideration, disclosures, scheduling, education, and website documents all shape whether the buyer understands the next step.",
    stackHeading: "Build an education-first path into the financial conversation.",
    stackIntro: "Plan the campaign, publish the explanation, guide the video, book the conversation, deliver education, and manage website documents.",
    flowHeading: "Explain the approach before asking for the appointment.",
    flowIntro: "Keep education, campaign language, scheduling, and public documents aligned with professional and regulatory obligations.",
    flow: [["Build the education campaign", "Campaigns structures the audience problem, approach, and approved claims."], ["Publish and book", "Pages, Video, and Calendar explain the next step and offer a conversation."], ["Teach and document", "Courses delivers education while Terms Docs manages website document workflows."]],
    crmHeading: "Marketing runs here. Regulated records stay compliant.",
    crmCopy: "The CRM Platform runs public marketing and education. Recordkeeping for financial data belongs in the approved CRM and compliance systems responsible for it.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other trust-heavy customer paths.",
    faqs: [["Does The CRM Platform provide financial advice or compliance approval?", "No. Your licensed professionals, legal counsel, and compliance process remain responsible for every claim, disclosure, and recommendation."], ["Where do regulated records belong?", "In your approved CRM and compliance systems. Run public marketing and education on The CRM Platform."]],
    closingCopy: "Make the next financial campaign clearer before making it louder."
  },
  relationships: {
    heroSupport: "Make the public education and first step feel private, useful, and clear on The CRM Platform. Sensitive client records stay in the system built to protect them.",
    problemHeading: "A deeply personal decision should not feel like a generic lead form.",
    problemIntro: "The audience may need privacy, education, self-selection, and a smaller first step before a call or full program feels appropriate.",
    stackHeading: "Create a trust-first path from private concern to useful support.",
    stackIntro: "These apps connect audience-aware campaign language, a guided starting point, thoughtful pages, scheduling, learning, and video.",
    flowHeading: "Make the first action small enough to take.",
    flowIntro: "The journey can educate and guide without forcing personal disclosure before the customer is ready.",
    flow: [["Frame the trust journey", "Campaigns organizes the audience problem, approved language, and appropriate next step."], ["Offer a private starting point", "Quiz and Pages support education and self-selection before a conversation."], ["Schedule and support", "Calendar, Courses, and Video connect the customer to live and structured help."]],
    crmHeading: "Your public work runs here. Client records stay private.",
    crmCopy: "Use The CRM Platform for the public campaign and learning experience. Sensitive client records belong in the practice system responsible for them.",
    planHeading: "Every app in this stack is included in your plan.",
    planCopy: "One plan at $99/month includes every app, Agent Native, and Superpowers. Start with the job that costs you the most time and open the rest as you grow.",
    relatedHeading: "Compare other trust-heavy audience journeys.",
    faqs: [["Does the quiz diagnose the relationship?", "No. Use it for educational self-selection and routing, not diagnosis or guaranteed outcomes."], ["Do customers have to share private details immediately?", "No. Design the first step to provide useful context before asking for sensitive information."]],
    closingCopy: "Build a first step that feels private, useful, and clear enough to take."
  }
};

for (const solution of solutions) {
  const argument = solutionArguments[solution.slug];
  if (!argument) throw new Error(`Missing conversion argument for solution: ${solution.slug}`);
  Object.assign(solution, argument);
}

module.exports = { groups, solutions };
