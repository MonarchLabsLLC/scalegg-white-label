"use strict";

const groups = [
  {
    id: "experts",
    name: "Experts who teach",
    helper: "Turn what you know into a product",
    tone: "coral",
    icon: "learning",
    solutions: ["experts", "infopreneurs", "personal-development", "ai-educators"]
  },
  {
    id: "commerce",
    name: "Commerce",
    helper: "Convert attention into sales",
    tone: "lime",
    icon: "websites",
    solutions: ["ecommerce", "affiliate-marketers", "business-opportunity", "passion-projects"]
  },
  {
    id: "creators",
    name: "Creators",
    helper: "Keep more of your audience",
    tone: "lilac",
    icon: "media",
    solutions: ["youtubers", "influencers", "digital-marketers"]
  },
  {
    id: "organizations",
    name: "Organizations",
    helper: "One system for the whole team",
    tone: "peach",
    icon: "operations",
    solutions: ["agencies", "b2b", "saas"]
  },
  {
    id: "niches",
    name: "Popular niches",
    helper: "Begin in language your market knows",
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
    eyebrow: "Built for expert-led businesses",
    headline: "Sell and deliver your expert offer without taking on six marketing roles.",
    description: "Work from one shared business brief to plan the campaign, explain the offer, publish the page, book the call, and run the program.",
    pains: [
      ["You know the subject. The campaign is the hard part.", "You understand what your clients need, yet turning that into a launch becomes a second career."],
      ["Each new helper needs the brief again.", "Your copywriter, page builder, designer, and course platform all get a separate retelling of the same idea."],
      ["Sales calls and delivery sit apart.", "What you promised before the call can be lost by the time the client starts the program."],
      ["Admin crowds out the real work.", "Scheduling, paperwork, follow-up, and fulfillment keep pushing aside the work that builds your reputation."]
    ],
    apps: [["clickcampaigns", "Map out the campaign"], ["highticketgpt", "Design the premium offer"], ["pagebuilder", "Put the pitch online"], ["calendarbug", "Schedule the call"], ["courses", "Run the program"], ["videoplayer", "Make video drive action"]],
    outcomes: [["A campaign with a clear core", "Message, offer, pages, and follow-up all start from a single approved direction."], ["A shorter road to yes", "Prospects see the value before they ever open your calendar."], ["Delivery that honors the sale", "The learning experience keeps the intent of the campaign that brought the client in."]],
    closing: "Return your expertise to the center of the business."
  },
  {
    slug: "infopreneurs",
    name: "Infopreneurs",
    navLabel: "Infopreneurs",
    group: "experts",
    tone: "lilac",
    eyebrow: "Built for infopreneurs",
    headline: "Shape your knowledge into a product people can discover, purchase, and put to use.",
    description: "Set out your ideas once, then reuse them for the campaign, sales page, product, publication, and learning experience instead of restarting in each tool.",
    pains: [
      ["Your knowledge sits in files.", "Years of notes, recordings, and frameworks never turn into something a customer can work through."],
      ["Each offer begins with an empty page.", "Your next course, book, or membership redoes the research and positioning you already completed."],
      ["Publishing and selling pull apart.", "Your content heads one way while the offer and follow-up tell another story."],
      ["A growing catalog gets harder to explain.", "Adding products adds confusion when no campaign system holds them together."]
    ],
    apps: [["brandbaser", "Keep your source material straight"], ["clickcampaigns", "Assemble the campaign"], ["pagebuilder", "Put the offer online"], ["courses", "Organize the lessons"], ["blogbaser", "Build up your publication"], ["mystore", "Sell your catalog"]],
    outcomes: [["Knowledge you can reuse", "Approved ideas can feed several pages, products, or campaigns."], ["A catalog with one story", "Each offer ties to a defined audience and a chosen next step."], ["Publishing that builds on itself", "Your content supports the campaign rather than competing with it."]],
    closing: "Put your knowledge on a system designed to carry it."
  },
  {
    slug: "personal-development",
    name: "Personal development",
    navLabel: "Personal Development",
    group: "experts",
    tone: "navy",
    eyebrow: "Built for personal-development businesses",
    headline: "Sell the change, then deliver an experience worthy of the promise.",
    description: "Tie together the campaign, enrollment page, booking flow, lessons, videos, and live support around the result your customer wants to reach.",
    pains: [
      ["A feature list cannot show a transformation.", "Buyers want to see the journey, not one more stack of modules."],
      ["Trust slips between steps.", "A warm message can land on a cold page, a stock checkout, and a member area that feels unrelated."],
      ["The community moves faster than the curriculum.", "Discussions, resources, and live sessions spread out faster than the program can take them in."],
      ["You end up as the reminder system.", "Progress relies on you nudging each person toward the next step by hand."]
    ],
    apps: [["clickcampaigns", "Define the transformation"], ["pagebuilder", "Lay out the journey"], ["courses", "Run the program"], ["calendarbug", "Book live support"], ["videoplayer", "Point to the next action"], ["creatorstudio", "Produce teaching formats"]],
    outcomes: [["A promise buyers can grasp", "The campaign lays out the starting point, the path, and the reward while respecting the depth of the work."], ["An experience that hangs together", "Every step backs up the change the customer signed up for."], ["More ways to sustain momentum", "Live, visual, and structured learning each help at a different point in the journey."]],
    closing: "Design the experience around the change, not around the software."
  },
  {
    slug: "ai-educators",
    name: "AI educators",
    navLabel: "AI Educators",
    group: "experts",
    tone: "mint",
    eyebrow: "Built for AI educators",
    headline: "Convert this week’s AI news into a full lesson and campaign before the next release lands.",
    description: "Plan the release campaign, refresh the lesson, make the visuals, publish the page, and expand one verified demo into every format your students use.",
    pains: [
      ["Your course goes stale where everyone can see.", "One release can make last month’s screenshots and workflows look dated."],
      ["Teaching leaves little time to keep up.", "Research, testing, recording, editing, and publishing all draw on the same hours."],
      ["Every update spawns six production tasks.", "A single useful finding calls for a lesson, a page, an email, a video, a thumbnail, and a social post."],
      ["Students need repeatable systems, not headlines.", "News coverage brings attention; workflows people can repeat bring learning."]
    ],
    apps: [["clickcampaigns", "Plan the release campaign"], ["courses", "Refresh the curriculum"], ["creatorstudio", "Spread across formats"], ["imager", "Make up-to-date visuals"], ["pagebuilder", "Get pages live fast"], ["blogbaser", "Grow a library of knowledge"]],
    outcomes: [["A quicker reaction to change", "A release turns into one coordinated teaching campaign rather than scattered posts."], ["One finding, many formats", "The lesson can reach students in the channels where they already learn."], ["A knowledge business that stays current", "Your publication and curriculum can evolve without a full rebuild."]],
    closing: "Keep your lessons fresh without treating the business as disposable."
  },
  {
    slug: "ecommerce",
    name: "E-commerce sellers",
    navLabel: "E-commerce",
    group: "commerce",
    tone: "lime",
    eyebrow: "Built for e-commerce sellers",
    headline: "Build a full campaign around one product and carry each click through to checkout.",
    description: "Pick the product angle, produce the ads and visuals, publish the landing page, merchandise the store, and keep demand building after launch.",
    pains: [
      ["Your product page is overloaded.", "A single template has to teach, persuade, compare, handle objections, and close the sale."],
      ["Creative work is never finished.", "Each product, angle, season, and channel needs its own set of assets."],
      ["The ad and the store say different things.", "The ad wins the click, and then the destination drops the promise."],
      ["Your catalog outpaces your strategy.", "More SKUs mean more pages and campaigns, without a sharper reason to buy."]
    ],
    apps: [["clickcampaigns", "Draft the launch plan"], ["mystore", "Operate the storefront"], ["pagebuilder", "Publish campaign pages"], ["imager", "Create product visuals"], ["creatorstudio", "Make channel formats"], ["blogbaser", "Build content around products"]],
    outcomes: [["Campaign and catalog in step", "The click and the landing spot continue the same product story."], ["A steady creative routine", "New angles follow a defined path to production."], ["Several ways to buy", "Landing pages, content, and the storefront can each meet a different kind of buyer intent."]],
    closing: "Give each product a campaign, not just a listing."
  },
  {
    slug: "affiliate-marketers",
    name: "Affiliate marketers",
    navLabel: "Affiliate Marketers",
    group: "commerce",
    tone: "coral",
    eyebrow: "Built for affiliate marketers",
    headline: "Create affiliate pages that win the click before the link appears.",
    description: "Research the angle, write an original recommendation, publish helpful comparisons, produce the visuals, chart the offer path, and build a content library you own.",
    pains: [
      ["Shallow pages all look the same.", "If every recommendation echoes the vendor page, readers have no reason to trust yours."],
      ["Promotions end. Solid research should last.", "Useful work vanishes when it is stuck inside a brief campaign."],
      ["Links end up running the show.", "Offers, bonuses, pages, and paths are hard to see as a single customer journey."],
      ["Assets show up after the window closes.", "By the time your page and creative are ready, the promotion has moved on."]
    ],
    apps: [["clickcampaigns", "Discover the campaign angle"], ["affiliatepages", "Write the recommendation"], ["blogbaser", "Build the content library"], ["imager", "Make promotional visuals"], ["pagebuilder", "Put the site online"], ["funnelmapper", "Chart the path"]],
    outcomes: [["Recommendations with a viewpoint", "Your page can teach, compare, and explain before it shows the link."], ["Campaign work that adds up", "Your research becomes a lasting library rather than a one-week promotion."], ["A customer journey you can see", "You can watch how content, pages, and offers fit together."]],
    closing: "Create an asset your readers trust before they click."
  },
  {
    slug: "business-opportunity",
    name: "Business opportunities",
    navLabel: "Business Opportunity",
    group: "commerce",
    tone: "peach",
    eyebrow: "Built for business-opportunity marketers",
    headline: "Hand each partner a single approved campaign they can explain without inventing details.",
    description: "Shape the offer into a clear story, chart every enrollment path, publish the pages and videos, train your network, and keep partners working from approved materials.",
    pains: [
      ["Everyone describes the offer in a new way.", "Partners make it up when the core story and approved assets are hard to locate."],
      ["Enthusiasm races ahead of clarity.", "A fast launch can yield more claims than understanding."],
      ["Partners cannot see their own path.", "Recruiting, training, follow-up, and customer conversion run together into one blurry funnel."],
      ["Campaign materials scatter right away.", "Decks, pages, videos, and scripts spread across inboxes and stale folders."]
    ],
    apps: [["clickcampaigns", "Create the approved campaign"], ["funnelmapper", "Chart enrollment paths"], ["pagebuilder", "Put the explanation online"], ["videoplayer", "Lead the presentation"], ["courses", "Train the network"], ["docsigner", "Manage agreements"]],
    outcomes: [["A single campaign story", "The opportunity is explained from one shared strategic source."], ["A partner journey you can see", "Recruiting and customer paths are planned on purpose."], ["Materials partners can reuse", "Partners get clearer assets and less reason to improvise."]],
    closing: "Make the opportunity simpler to explain and harder to twist."
  },
  {
    slug: "passion-projects",
    name: "Passion-project creators",
    navLabel: "Passion Projects",
    group: "commerce",
    tone: "lilac",
    eyebrow: "Built for passion-project creators",
    headline: "Take the idea you keep putting off and make it an offer people can buy and join.",
    description: "Locate the audience, define the offer, plan the launch, publish the site, sell the product, and run the course, all before you have to become a software expert.",
    pains: [
      ["The idea has sat in your head for years.", "Every try at launching turns into a research project about technology."],
      ["You are covering every specialist role.", "Strategy, copy, design, pages, video, and delivery crowd out the thing you wanted to share."],
      ["A first launch feels too final.", "Perfectionism builds when each decision seems hard to undo."],
      ["The business begins with subscriptions.", "The ongoing cost shows up before the confidence, audience, or routine does."]
    ],
    apps: [["brandbaser", "Sharpen the idea and audience"], ["clickcampaigns", "Plan the launch"], ["pagebuilder", "Publish the invitation"], ["courses", "Teach what you know"], ["mystore", "Sell the first offer"], ["creatorstudio", "Make campaign formats"]],
    outcomes: [["A first version with a direction", "The project takes shape without pretending each choice is permanent."], ["Less starting over", "Brand, audience, and campaign thinking carry into the next tool."], ["A business that grows with the idea", "Begin with the apps you need now and add more when the next job arrives."]],
    closing: "The project needs a first campaign, not more waiting."
  },
  {
    slug: "youtubers",
    name: "YouTubers",
    navLabel: "YouTubers",
    group: "creators",
    tone: "coral",
    eyebrow: "Built for YouTubers",
    headline: "Make each strong video the start of a campaign, a customer path, and a business you own.",
    description: "Plan the campaign, make thumbnails and companion formats, give viewers an obvious next step, and send them to products and courses beyond the recommendation feed.",
    pains: [
      ["The feed owns your audience.", "Even a strong channel may leave you unable to contact viewers directly."],
      ["Each upload turns into a sprint.", "The thumbnail, title, clips, description, lead magnet, and follow-up each begin from scratch."],
      ["Great videos finish with no next step.", "Interest peaks and then drifts off to another recommended video."],
      ["Your income tools do not connect.", "Courses, products, pages, and gated video each deliver a different customer experience."]
    ],
    apps: [["clickcampaigns", "Plan the campaign around the video"], ["creatorstudio", "Produce companion formats"], ["imager", "Explore thumbnail ideas"], ["videoplayer", "Add a call to action"], ["courses", "Offer premium lessons"], ["mystore", "Sell products and downloads"]],
    outcomes: [["More from every idea", "One video can drive a coordinated campaign and several helpful formats."], ["A viewer journey with a clear route", "Your content leads somewhere you chose."], ["A bigger share of the relationship", "Products and lessons can live away from the recommendation feed."]],
    closing: "Let the channel bring in the audience, and let the platform build the business around it."
  },
  {
    slug: "influencers",
    name: "Influencers",
    navLabel: "Influencers",
    group: "creators",
    tone: "pink",
    eyebrow: "Built for influencers",
    headline: "Convert borrowed reach into campaigns, pages, products, and customers you can contact again.",
    description: "Plan the campaign, produce the content, publish a branded destination, and sell products or courses that keep earning after the next post fades.",
    pains: [
      ["Reach shifts with no notice.", "The same audience can feel close one week and out of reach the next."],
      ["Each sponsorship restarts the process.", "Briefs, visuals, approvals, links, and reporting come together differently every time."],
      ["Your brand sits on borrowed profiles.", "There is no single place where people can learn about your offer and the person behind it."],
      ["Attention does not become a business on its own.", "Views and engagement still need a product, a path, and a customer experience."]
    ],
    apps: [["clickcampaigns", "Plan brand and product campaigns"], ["creatorstudio", "Produce platform formats"], ["imager", "Make campaign visuals"], ["pagebuilder", "Create a home you own"], ["mystore", "Sell products"], ["courses", "Package premium knowledge"]],
    outcomes: [["Campaigns that outlast a post", "An idea carries on through a page, a product, and a customer path."], ["A tidier creative process", "Assets and formats grow from one campaign direction."], ["A brand experience you own", "Your audience has a place to go that you control."]],
    closing: "Own the destination, not just the attention."
  },
  {
    slug: "digital-marketers",
    name: "Digital marketers",
    navLabel: "Digital Marketers",
    group: "creators",
    tone: "navy",
    eyebrow: "Built for digital marketers",
    headline: "Run an entire campaign from a single brief instead of twenty separate AI chats.",
    description: "Line up strategy, funnels, pages, copy, visuals, video, and publishing behind one campaign goal on one platform.",
    pains: [
      ["Each specialist sees a single piece.", "Copy, media, funnel, email, and design each tune their own part without seeing the whole campaign."],
      ["The brief drifts as it moves along.", "By the fifth handoff, the deliverable no longer answers the goal that began the work."],
      ["AI produces drafts, not decisions.", "Empty chat boxes raise output while priorities and accountability stay with you."],
      ["Your stack turns into folklore.", "No one retires a tool because no one remembers what it might break."]
    ],
    apps: [["clickcampaigns", "Run the campaign"], ["funnelmapper", "Chart the customer journey"], ["pagebuilder", "Publish the experience"], ["creatorstudio", "Produce channel formats"], ["imager", "Create campaign visuals"], ["blogbaser", "Build the content engine"]],
    outcomes: [["A view at campaign level", "Strategy and production remain linked across every deliverable."], ["Fewer restarts from a blank box", "Shared context gives each app a better place to begin."], ["One platform, clearly defined jobs", "Each job happens in one place, in an app made to finish it."]],
    closing: "Give the campaign an operating system instead of another prompt window."
  },
  {
    slug: "agencies",
    name: "Agencies",
    navLabel: "Agencies",
    group: "organizations",
    tone: "mint",
    eyebrow: "Built for agencies",
    headline: "Apply one strong system to every client campaign while keeping the work distinctive.",
    description: "Record client context once, then use it for campaign planning, production, pages, project delivery, support, and billing, with no process rebuild for each account.",
    pains: [
      ["Every client begins at zero.", "Your team rebuilds the brief, folder layout, tools, and communication habits for each account."],
      ["Client knowledge sits with one person.", "If the strategist is out, production loses the reasoning behind the work."],
      ["Progress is harder to see than activity.", "More tasks and messages do not automatically mean more campaign progress."],
      ["Operations outgrow your margin.", "Projects, support, documents, and billing pile up behind each creative engagement."]
    ],
    apps: [["brandbaser", "Keep client context"], ["clickcampaigns", "Handle campaign production"], ["pagebuilder", "Publish client experiences"], ["projectbaser", "Manage delivery"], ["hdhelpdesk", "Handle support requests"], ["invoicer", "Track billing records"]],
    outcomes: [["A consistent way to start clients", "New work begins from an operating pattern you already know."], ["Context that survives handoffs", "Strategy stays visible as work moves between team members."], ["Creative and operations together", "Campaign output and client delivery no longer feel like two businesses."]],
    closing: "Make the process uniform without making the work generic."
  },
  {
    slug: "b2b",
    name: "B2B teams",
    navLabel: "B2B",
    group: "organizations",
    tone: "peach",
    eyebrow: "Built for B2B teams",
    headline: "Keep one buying argument intact from the target account to the signed agreement.",
    description: "Link prospect research, campaign strategy, focused pages, booking, pipeline work, and agreements through the long B2B buying cycle.",
    pains: [
      ["The buying committee never hears one story.", "Each role arrives through different pages, calls, and documents."],
      ["Marketing hands off and stops.", "The campaign wins interest, and then sales has to rebuild the context in the CRM."],
      ["Long cycles hide whether you are gaining ground.", "A quiet week might mean careful review or a lost deal."],
      ["Every account wants tailored material.", "Without a reusable campaign system, personalization becomes a production bottleneck."]
    ],
    apps: [["clickcampaigns", "Create the account campaign"], ["pipeleads-finder", "Research prospects"], ["pagebuilder", "Publish focused pages"], ["calendarbug", "Schedule the next meeting"], ["pipeleads-crm", "Advance the opportunity"], ["docsigner", "Send agreements"]],
    outcomes: [["A buying argument everyone shares", "Marketing and sales draw on the same campaign story."], ["An opportunity path you can see", "Research, conversations, and deal movement stay tied to the campaign."], ["Personalization with a framework", "Account-specific work begins from reusable context rather than a blank page."]],
    closing: "Keep the campaign going once the lead becomes an account."
  },
  {
    slug: "saas",
    name: "SaaS & software",
    navLabel: "SaaS & Software",
    group: "organizations",
    tone: "lilac",
    eyebrow: "Built for SaaS and software teams",
    headline: "Make each notable product release a campaign your customers understand and adopt.",
    description: "Plan the launch campaign, product page, educational content, demo, knowledge-grounded AI assistant, and support path for the software you already ship.",
    pains: [
      ["Your product moves faster than your website.", "Marketing pages describe a version your team no longer sells."],
      ["Features ship without a campaign.", "A release note is asked to generate demand on its own."],
      ["The demo has to tell the whole sales story.", "Prospects get on a call before they grasp the problem, the mechanism, or the fit."],
      ["The same customer questions come up again and again.", "Gaps in setup and use cases travel from sales to onboarding to support."]
    ],
    apps: [["clickcampaigns", "Plan launches and releases"], ["pagebuilder", "Publish product stories"], ["blogbaser", "Create demand through education"], ["videoplayer", "Lead product demos"], ["chatbaser", "Ground product help in your knowledge"], ["hdhelpdesk", "Handle customer support"]],
    outcomes: [["Releases people have a reason to notice", "Product changes become full campaigns, not stand-alone announcements."], ["A stronger experience before the demo", "Your site and content do more of the explaining ahead of sales."], ["A learning loop that connects", "Recurring questions feed your content, assistance, and support."]],
    closing: "Market the product with the same care that went into building it."
  },
  {
    slug: "health-wellness",
    name: "Health & wellness",
    navLabel: "Health & Wellness",
    group: "niches",
    tone: "lime",
    eyebrow: "Built for health and wellness businesses",
    headline: "Lead each customer from a private worry to the right next step.",
    description: "Set up a responsible campaign, a guided starting point, a clear page, a booking flow, a learning experience, and a video path, with no medical or outcome claims.",
    pains: [
      ["Buyers come with a personal problem.", "Stock funnels can make a sensitive decision feel like a transaction."],
      ["The right place to start varies by person.", "A single page cannot responsibly assess every need or level of readiness."],
      ["Learning and appointments drift apart.", "Customers book before they grasp the approach, or learn and never take a step."],
      ["Progress takes more than access to content.", "People need structure, reminders, and a clear next action."]
    ],
    apps: [["clickcampaigns", "Outline the customer journey"], ["quizfunnels", "Guide the starting point"], ["pagebuilder", "Publish the experience"], ["calendarbug", "Book the next step"], ["courses", "Offer structured learning"], ["videoplayer", "Turn video into action"]],
    outcomes: [["A more relevant first step", "The journey adapts to what the customer is really trying to solve."], ["Trust from start to finish", "Campaign, page, booking, and delivery can all speak in one voice."], ["Clearer momentum", "Each piece of content points to a chosen next action."]],
    closing: "Shape the experience around progress, clarity, and trust."
  },
  {
    slug: "real-estate",
    name: "Real estate",
    navLabel: "Real Estate",
    group: "niches",
    tone: "coral",
    eyebrow: "Built for real-estate professionals",
    headline: "Convert local attention into a relationship well before the customer is ready to move.",
    description: "Plan local campaigns, research prospects, publish focused pages, book conversations, organize follow-up, and build neighborhood search content for a long decision cycle.",
    pains: [
      ["Most leads are early, not ready.", "The relationship is earned well before the listing appointment or showing request."],
      ["Local knowledge does not scale easily.", "You answer the same neighborhood questions one conversation at a time."],
      ["Lead sources hide the whole journey.", "Contacts from portals, referrals, search, social, and open houses all arrive with different context."],
      ["Follow-up turns generic as volume grows.", "The most personal business around ends up sending the least personal messages."]
    ],
    apps: [["clickcampaigns", "Plan local campaigns"], ["pipeleads-finder", "Study the market"], ["pagebuilder", "Publish focused pages"], ["calendarbug", "Schedule conversations"], ["pipeleads-crm", "Advance relationships"], ["localsparkseo", "Create local search pages"]],
    outcomes: [["More time to build the relationship", "Content and campaigns serve people before they are ready to transact."], ["Local expertise that adds up", "Neighborhood knowledge becomes a business asset people can find in search."], ["Context kept in the pipeline", "Where a lead came from and why they are interested stays attached to follow-up."]],
    closing: "Be helpful before the market asks the customer to decide."
  },
  {
    slug: "finance",
    name: "Finance",
    navLabel: "Finance",
    group: "niches",
    tone: "navy",
    eyebrow: "Built for finance educators and advisors",
    headline: "Explain the financial decision plainly before you ask for the appointment.",
    description: "Create the education campaign, page, video, booking flow, learning experience, and website documents, while your licensed, legal, and compliance teams stay in charge of every claim.",
    pains: [
      ["Trust needs more than a landing page.", "People want to understand your approach before they are ready to talk about the decision."],
      ["Nuanced ideas get flattened into stock promises.", "Detail disappears when each campaign is squeezed into the same financial headline."],
      ["Education and conversion drift apart.", "Your most helpful content often has no planned path into a conversation or program."],
      ["Website details fall out of date.", "Programs, disclosures, and customer-facing documents change on separate timelines."]
    ],
    apps: [["clickcampaigns", "Create the education campaign"], ["pagebuilder", "Publish the explanation"], ["videoplayer", "Lead the walkthrough"], ["calendarbug", "Schedule conversations"], ["courses", "Teach financial topics"], ["tosdocs", "Maintain website documents"]],
    outcomes: [["Teaching ahead of selling", "The campaign helps your audience grasp the problem and the approach."], ["A clearer way into a conversation", "Helpful content leads to a fitting next step."], ["A more consistent public presence", "Pages, lessons, video, and website documents become easier to keep in order."]],
    closing: "Build the trust journey with the care this decision calls for."
  },
  {
    slug: "relationships",
    name: "Relationship educators",
    navLabel: "Relationships",
    group: "niches",
    tone: "pink",
    eyebrow: "Built for relationship educators and coaches",
    headline: "Offer a private, useful first step for a decision that is deeply personal.",
    description: "Combine trust-first campaign wording, guided self-selection, considered pages, booking, courses, and video, without asking for sensitive details too early.",
    pains: [
      ["The problem is emotional before it is rational.", "Stock conversion language can leave customers feeling processed, not understood."],
      ["Two people may be at different points.", "One partner may be ready while the other is still deciding whether there is a problem."],
      ["Public content has private stakes.", "The journey should teach something useful without forcing people to reveal personal details early."],
      ["The next step can look too big.", "Jumping from a social post straight to a call or a full program adds needless friction."]
    ],
    apps: [["clickcampaigns", "Shape the trust journey"], ["quizfunnels", "Offer a private starting point"], ["pagebuilder", "Publish considered pages"], ["calendarbug", "Propose the next conversation"], ["courses", "Provide structured support"], ["videoplayer", "Build guided next steps"]],
    outcomes: [["A softer first action", "Customers can start with learning and self-selection."], ["Wording that respects the decision", "Your campaign stays direct without turning impersonal."], ["A joined-up path to support", "Content, pages, booking, and delivery all reinforce the same journey."]],
    closing: "Make that first step feel safe enough to take."
  }
];

/*
 * Page-level conversion arguments live here, not in the renderer, so each
 * audience page keeps the shared layout without inheriting shared filler.
 */
const solutionArguments = {
  experts: {
    heroSupport: "Manage contacts, campaigns, booking, and delivery on a single agent-native platform.",
    problemHeading: "You built your name on expertise. Marketing has since taken over your schedule.",
    problemIntro: "Your offer may be strong, yet the campaign, page, booking path, delivery, and follow-up still ask one person to hold five different jobs.",
    stackHeading: "Plan the campaign, book the buyer, and run the program.",
    stackIntro: "Six apps handle everything between a well-defined expert offer and a customer who can buy, book, and get started.",
    flowHeading: "Three steps from expertise to enrollment.",
    flowIntro: "Point the promise, the sales case, and the delivery at the same transformation.",
    flow: [["Shape the pitch", "Campaigns and High Ticket Offers convert your expertise into a campaign and a premium offer."], ["Open the path", "Pages and Calendar lay out the value and schedule the right conversation."], ["Deliver the outcome", "Courses and Video turn the promise into structured lessons and clear next actions."]],
    crmHeading: "CRM, campaigns, and delivery together.",
    crmCopy: "CRM stores your contacts and pipeline. The CRM Platform handles the campaign, the booking path, and the program, with agents taking on whatever you assign them.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Other expert businesses sell in a different way.",
    faqs: [["Can I manage my contacts in The CRM Platform?", "Yes. CRM keeps your contacts and pipeline, while your campaign, pages, course, and booking all run on the same platform."], ["Is this limited to high-ticket coaching?", "No. The same stack works for books, speaking, memberships, courses, and advisory offers. Only the offer and the path differ."]],
    closingCopy: "Pick the job that most drains your expertise, then open the app made to handle it."
  },
  infopreneurs: {
    heroSupport: "Convert approved knowledge into campaigns, pages, products, and publishing, with your records and sales on the same platform.",
    problemHeading: "Your knowledge has value. A folder of files is not yet a product.",
    problemIntro: "Notes, recordings, frameworks, and past campaigns will not build on each other until they become a clear offer, a published case, and an experience people can buy and use.",
    stackHeading: "Shape source knowledge into a campaign, a product, and a publication.",
    stackIntro: "This stack keeps hold of what you know, builds the sales story, publishes the offer, and delivers the finished product.",
    flowHeading: "Reuse your knowledge instead of rewriting it in each tool.",
    flowIntro: "A single approved source can steer the campaign, page, curriculum, publication, and catalog.",
    flow: [["Gather the source material", "Brands arranges the audience, offer, voice, and knowledge that later apps rely on."], ["Create and publish the offer", "Campaigns and Pages convert that source into a campaign and a sales experience."], ["Deliver and build on it", "Courses, Blog, and Store turn your knowledge into lessons, content, and products."]],
    crmHeading: "Knowledge, sales, and customers in one place.",
    crmCopy: "The CRM Platform handles your knowledge, campaigns, pages, publishing, and delivery. CRM covers records and sales.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other knowledge-business models.",
    faqs: [["Can I use material I already have?", "Yes. The point is to organize approved source knowledge and reuse it for new campaigns and products, so you are not starting from nothing again."], ["Do I need every app from the first day?", "No. Begin with the product, campaign, or publishing job that is holding up revenue right now."]],
    closingCopy: "Choose the knowledge asset closest to income and give it a full route to market."
  },
  "personal-development": {
    heroSupport: "Manage the campaign, the delivery, and the customer relationship on one agent-native platform.",
    problemHeading: "The transformation falls apart when the customer experience feels pieced together.",
    problemIntro: "A strong message loses trust if it lands on a stock page, a booking flow that feels separate, loose videos, and a member area that has forgotten the promise.",
    stackHeading: "Sell and support the transformation as a single experience.",
    stackIntro: "These apps join the campaign, page, program, live support, video guidance, and creative formats around the change your customer is after.",
    flowHeading: "Show buyers the path before you ask them to walk it.",
    flowIntro: "Customers should see where they start, how it works, and what comes next without decoding six separate systems.",
    flow: [["Define the transformation", "Campaigns shapes the starting point, the path, and the desired result into one campaign direction."], ["Publish the journey", "Pages and Calendar lay out the program and offer the right live step."], ["Back up the work", "Courses, Video, and Studio provide structured and visual reinforcement."]],
    crmHeading: "One platform for the full transformation.",
    crmCopy: "The CRM Platform runs the campaign, the customer experience, the course, and the follow-up together, so the journey does not break between tools.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Explore other paths for expert-led businesses.",
    faqs: [["Can The CRM Platform stand in for my community?", "It can. Courses covers curriculum, community, and live experiences, and the campaign, page, video, and booking tools sit on the same platform."], ["Can I begin with a single program?", "Yes. Build the first full path around the offer you already plan to sell."]],
    closingCopy: "Let every step reinforce the change your customer set out to make."
  },
  "ai-educators": {
    heroSupport: "Manage campaigns, email, CRM, and production on one platform that keeps pace with the tools you teach.",
    problemHeading: "AI moves faster than a conventional content calendar.",
    problemIntro: "One release can demand fresh research, screenshots, lessons, pages, videos, thumbnails, and emails before your last update is even live.",
    stackHeading: "Make one verified AI update into a complete teaching campaign.",
    stackIntro: "Plan the release story, refresh the curriculum, produce the visual formats, publish the page, and build a library people can search.",
    flowHeading: "Research once, then teach it in every format that helps.",
    flowIntro: "The workflow starts from a tested change and ends with a campaign, a lesson, a page, visuals, and an article your audience can use.",
    flow: [["Confirm the change", "Begin with the tested model, tool, or workflow and decide what your audience must understand."], ["Create the teaching campaign", "Campaigns, Courses, Studio, and Images build the lesson and its companion formats."], ["Publish the update", "Pages and Blog give the material a current home and a lasting place in search."]],
    crmHeading: "Your teaching business on one platform.",
    crmCopy: "The CRM Platform covers the campaign, creative, curriculum, page, publication, email, and CRM in one place.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other workflows for experts and creators.",
    faqs: [["Does AI write the curriculum with no human check?", "No. Let AI-assisted workflows organize and draft, then check every technical claim, example, and screenshot yourself before you publish."], ["Is email part of The CRM Platform?", "Yes. Mail handles email, sequences, and automations on the same platform as your campaigns and courses."]],
    closingCopy: "Teach the next verified change before the market has moved past it."
  },
  ecommerce: {
    heroSupport: "Manage the store, the campaign, the creative, and customer follow-up on one agent-native platform.",
    problemHeading: "The ad makes a promise, and the product page drops it.",
    problemIntro: "Campaign strategy, creative, landing pages, storefront merchandising, and follow-up content often head in different directions while a single template is left to make the sale.",
    stackHeading: "Give every product a campaign, a creative system, and a path to buy.",
    stackIntro: "These apps tie the launch angle to the storefront, the page, the visual assets, the channel formats, and the content that sustains demand.",
    flowHeading: "Get from product facts to purchase without losing your angle.",
    flowIntro: "Keep the promise steady from the first campaign decision through the page and the storefront.",
    flow: [["Pick the buying angle", "Campaigns sets the product argument and the campaign that carries it."], ["Create the destination and assets", "Pages, Images, and Studio produce the page and the channel-ready creative."], ["Sell and keep growing", "Store runs the catalog path while Blog builds product-focused search content."]],
    crmHeading: "Store, customers, and campaigns together.",
    crmCopy: "Store runs the storefront and CRM manages the customer relationship. Your campaign, creative, landing pages, and content sit on the same platform.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other commerce and promotion models.",
    faqs: [["Can I operate my store on The CRM Platform?", "Yes. Store handles the storefront, and your campaign, creative, pages, and content sit on the same platform."], ["Does the creative get approved on its own?", "No. You review every product claim, visual, offer, and campaign asset yourself."]],
    closingCopy: "Choose a product and build a full campaign around why people should buy it."
  },
  "affiliate-marketers": {
    heroSupport: "Hold your audience, research, pages, visuals, and mapping on one platform that makes each recommendation worth trusting.",
    problemHeading: "Pages copied from the vendor earn no trust.",
    problemIntro: "Shallow reviews, rushed promo assets, scattered links, and short launch windows turn solid research into throwaway campaign work.",
    stackHeading: "Create a real recommendation, not one more bridge page.",
    stackIntro: "Research the angle, gather the product evidence, publish the recommendation, make the visuals, and connect the offer path.",
    flowHeading: "Teach first, recommend second, and track the path.",
    flowIntro: "Your campaign should leave the buyer better informed before the affiliate link shows up.",
    flow: [["Find the case to make", "Campaigns pins down the audience, problem, angle, and content your recommendation has to address."], ["Write the recommendation", "Affiliate Pages, Blog, Images, and Pages put together the evidence, the page, the content, and the visuals."], ["Chart the offer path", "Funnel Mapping shows the route from content to recommendation to the vendor’s page."]],
    crmHeading: "Your audience and recommendations together.",
    crmCopy: "The CRM Platform handles research, campaign strategy, recommendation pages, visuals, content, email, and CRM follow-up on one platform.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other commerce and offer models.",
    faqs: [["Does Affiliate Pages scrape or duplicate vendor sales pages?", "No. It helps you write original, product-led recommendation content from approved source material and your own point of view."], ["Does The CRM Platform run the affiliate program itself?", "The Affiliate Pages workflow serves the promoter’s recommendation site. Tooling for vendors and affiliate programs falls under the separate Pay selling platform roadmap."]],
    closingCopy: "Make your next recommendation helpful enough to deserve the click."
  },
  "business-opportunity": {
    heroSupport: "Give your whole field team one approved system of campaign, pages, training, and assets.",
    problemHeading: "When each partner explains the offer differently, you have no single campaign.",
    problemIntro: "Recruiting, training, customer conversion, partner materials, video, and agreements can splinter before anyone grasps the opportunity.",
    stackHeading: "Build one approved story that partners can explain and reuse.",
    stackIntro: "These apps line up the campaign, enrollment paths, pages, presentation, training, and agreement workflow.",
    flowHeading: "Make the opportunity an enrollment system you can see.",
    flowIntro: "The core explanation should hold up through every partner handoff and customer path.",
    flow: [["Sign off on the story", "Campaigns sets the campaign argument and the approved wording partners should use."], ["Chart and publish the paths", "Funnel Mapping, Pages, and Video make enrollment and customer journeys visible."], ["Train and document", "Courses and Documents cover partner training and the handling of agreements."]],
    crmHeading: "One approved system for the full field team.",
    crmCopy: "The CRM Platform provides the campaign, pages, training, and assets, with CRM and email on the same platform.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other audiences driven by commerce.",
    faqs: [["Does this guarantee that partners comply?", "No. Claims, disclosures, approvals, training, and legal review remain your responsibility."], ["Can partners rewrite the materials?", "That is for you to decide. The recommended setup gives them approved assets and a clearer source story so they have less to invent."]],
    closingCopy: "Approve the explanation once, then build every partner path from it."
  },
  "passion-projects": {
    heroSupport: "Begin with the campaign, page, store, or course that sets the idea in motion. Add a CRM only when a real customer relationship calls for one.",
    problemHeading: "Your idea does not need another year of researching software.",
    problemIntro: "Strategy, copy, pages, design, checkout, course delivery, and promotion can turn one meaningful project into seven unfamiliar trades.",
    stackHeading: "Make the idea a campaign people can join and buy.",
    stackIntro: "Define the audience, plan the launch, publish the invitation, teach the program, sell the offer, and make the campaign formats.",
    flowHeading: "Reach your first customer without founding a software company.",
    flowIntro: "Start with a clear person and a clear offer, then bring in one focused app for each job that follows.",
    flow: [["Get specific about the idea", "Brands and Campaigns pin down the audience, the offer, and the launch argument."], ["Publish and sell", "Pages and Store build the invitation and the way to buy."], ["Teach and promote", "Courses and Studio convert your knowledge into an experience and campaign formats."]],
    crmHeading: "Begin with no CRM. Add Sales Suite when you want one.",
    crmCopy: "Start with the campaign, page, store, or course. CRM is there when the customer relationship needs it.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other starting points for creators and sellers.",
    faqs: [["Do I need all six apps to launch?", "No. The stack lays out the full path. Start with the one job standing between you and the first sale or delivery."], ["What happens if the first offer changes?", "Expect that. Keep the source context editable and refine the campaign from real feedback."]],
    closingCopy: "Pick the smallest complete version and set the first campaign going."
  },
  youtubers: {
    heroSupport: "Manage subscribers, campaigns, media, products, and courses on one platform built around your next strong video.",
    problemHeading: "The video wins attention, and then the algorithm decides what follows.",
    problemIntro: "With no page, offer, product, course, or follow-up path of your own, a strong upload can simply end at another recommended video.",
    stackHeading: "Make each strong video a campaign with a customer path you own.",
    stackIntro: "Plan the campaign, make companion formats and thumbnails, steer the next action, and give products and lessons a place to live.",
    flowHeading: "Get more than one use from a video idea.",
    flowIntro: "Build the campaign around the idea first, then split it into formats, a destination, and an offer.",
    flow: [["Build the campaign backbone", "Campaigns sets the audience, angle, offer, and next action around the video."], ["Produce the formats", "Studio and Images convert the direction into companion assets and thumbnail options."], ["Own the destination", "Video, Courses, and Store lead viewers to lessons and products that you control."]],
    crmHeading: "Subscribers, products, and courses together.",
    crmCopy: "The CRM Platform handles campaign, creative, video action, course, product, email, and CRM layers on one platform.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other audience-driven business models.",
    faqs: [["Is this a YouTube replacement?", "No. YouTube can stay your discovery channel, while The CRM Platform builds the campaign and the destination you own around it."], ["Are thumbnails produced with no review?", "No. Use the tools to try out directions, then approve each visual and claim before you publish."]],
    closingCopy: "Give your next video a destination you own before it goes live."
  },
  influencers: {
    heroSupport: "Manage contacts, follow-up, campaigns, creative, pages, and products on one platform that makes a post into an asset you own.",
    problemHeading: "Your reach is borrowed. Your customer path does not have to be.",
    problemIntro: "Platform changes, brief partnership windows, scattered assets, and unconnected product tools leave your business exposed to the next feed decision.",
    stackHeading: "Build influence into a campaign, a page, and a product path you own.",
    stackIntro: "Plan the campaign, make channel formats and visuals, publish a home you own, then sell products or premium lessons.",
    flowHeading: "Bring your audience out of the feed and into an experience you control.",
    flowIntro: "The post brings attention. The campaign and destination convert it into a lasting customer relationship.",
    flow: [["Pick the campaign", "Campaigns sharpens the partnership or product into a clear case for your audience."], ["Make the assets and the destination", "Studio, Images, and Pages produce the formats and the page you own."], ["Sell past the post", "Store and Courses give products and premium knowledge a permanent home."]],
    crmHeading: "Contacts and products together.",
    crmCopy: "The CRM Platform handles campaign, creative, pages, products, lessons, email, and CRM follow-up on one platform.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other business paths for creators.",
    faqs: [["Must I leave the social platform?", "No. Keep posting where your audience already is, and build a destination and product path that you control."], ["Can I use this for sponsored campaigns?", "Yes, as long as the people accountable for the partnership review the brand brief, claims, approvals, and assets."]],
    closingCopy: "Let your next post build something that outlasts the feed."
  },
  "digital-marketers": {
    heroSupport: "Manage the CRM, funnels, automations, campaigns, and production on one agent-native platform.",
    problemHeading: "More AI drafts still do not add up to a coordinated campaign.",
    problemIntro: "Strategy, funnel, copy, page, media, and search specialists can each do good work while the campaign goal gets lost between handoffs.",
    stackHeading: "Give the campaign a single backbone from strategy to distribution.",
    stackIntro: "These apps join campaign direction, funnel mapping, pages, channel formats, visual production, and publishing.",
    flowHeading: "Write one brief and produce the campaign for every channel.",
    flowIntro: "Keep the goal and approved context in sight as the work moves from strategy to assets.",
    flow: [["Drive the campaign argument", "Campaigns arranges the audience, offer, angles, and production work."], ["Chart and publish the experience", "Funnel Mapping and Pages show the customer route and the pages."], ["Produce and build on it", "Studio, Images, and Blog create channel formats, visuals, and search content."]],
    crmHeading: "CRM, funnels, and automations on one platform.",
    crmCopy: "CRM handles contacts and pipelines. Mail handles email and automations. Pages and Campaigns handle the pages and campaigns. Agents can operate all of it for you.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at workflows for creators and organizations.",
    faqs: [["Can The CRM Platform replace my CRM?", "Yes. CRM handles contacts and pipelines, and Mail handles email and automations on the same platform."], ["Does AI decide the campaign?", "No. AI helps structure and produce work from the context you give it, and your team signs off on strategy, claims, assets, and launches."]],
    closingCopy: "Put your next campaign in one system before you open another prompt window."
  },
  agencies: {
    heroSupport: "Manage every client’s campaigns, delivery, support, and billing on one repeatable platform.",
    problemHeading: "Each custom client process quietly eats into agency margin.",
    problemIntro: "When client knowledge sits with a single strategist and every account rebuilds its brief, tools, folders, delivery, support, and billing, operations grow faster than revenue.",
    stackHeading: "Standardize client campaigns while keeping the work distinctive.",
    stackIntro: "Keep client context, run campaign production, publish the experience, coordinate delivery, handle support, and manage invoices.",
    flowHeading: "Start every account from the same strong footing.",
    flowIntro: "The process stays the same, while the client strategy and creative direction stay specific to each one.",
    flow: [["Record what is true for the client", "Brands holds the brand, audience, offer, voice, and source decisions."], ["Run and publish the campaign", "Campaigns and Pages tie production to the approved client argument."], ["Operate the account", "Projects, HelpDesk, and Invoices cover delivery, requests, and billing records."]],
    crmHeading: "All clients on one platform.",
    crmCopy: "The CRM Platform provides client context, campaigns, pages, CRM, projects, support, and billing in one place, with its own workspace for each client.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other ways organizations operate.",
    faqs: [["Does each client need a stack of their own?", "Use one operating pattern for all of them while keeping each client’s source context, claims, assets, and approvals apart."], ["Does HelpDesk let AI make support decisions on its own?", "No approved public claim says so. Treat support as a workflow a person owns until a verified AI mechanism is documented."]],
    closingCopy: "Standardize your next client start before another custom process becomes permanent."
  },
  b2b: {
    heroSupport: "Manage research, campaigns, pages, booking, documents, and pipeline on one agent-native platform.",
    problemHeading: "Marketing wins the lead, and sales starts the story over.",
    problemIntro: "Buying committees arrive through different pages, assets, calls, and documents, while long deal cycles make context and momentum hard to read.",
    stackHeading: "Link account research, campaign, page, booking, pipeline, and agreement.",
    stackIntro: "These apps carry a single buying argument from the target account through the next conversation to the signed document.",
    flowHeading: "Go from target account to signed next step.",
    flowIntro: "Keep the campaign rationale, account context, and sales action joined across a longer decision cycle.",
    flow: [["Identify and frame the account", "LeadFinder researches prospects while Campaigns builds the account campaign."], ["Publish and book", "Pages and Calendar provide the focused destination and the next conversation."], ["Advance and document the deal", "CRM is meant to organize the opportunity while Documents handles agreements. CRM operations are still being re-verified."]],
    crmHeading: "Pipeline and campaigns together.",
    crmCopy: "The CRM Platform handles account research, campaigns, pages, booking, and documents. CRM manages the pipeline, so follow-up takes care of itself.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other sales motions for organizations.",
    faqs: [["Are LeadFinder and CRM one product?", "No. LeadFinder finds and organizes prospects. CRM is the separate workspace intended for the pipeline."], ["Is a CRM part of The CRM Platform?", "Yes. CRM manages the pipeline, and LeadFinder finds and organizes the prospects that go into it."]],
    closingCopy: "Give your next account one campaign story from research to agreement."
  },
  saas: {
    heroSupport: "Manage the campaign, education, demo, assistance, and support around every release on one agent-native platform.",
    problemHeading: "The product has changed, and the website still sells the old one.",
    problemIntro: "Feature releases, product pages, demos, education, assistance, and support can drift apart until customers learn the product through repeated confusion.",
    stackHeading: "Make every notable release a campaign customers can follow.",
    stackIntro: "Plan the release, publish the product story, create demand through education, guide the demo, and support the questions that keep coming up.",
    flowHeading: "Take a shipped feature to an informed customer.",
    flowIntro: "A release needs a reason to care, an explanation, a demonstration, and a support path.",
    flow: [["Write the release argument", "Campaigns converts the product change into a clear audience, problem, mechanism, and campaign."], ["Publish and demonstrate", "Pages, Blog, and Video explain the value before and during the demo."], ["Assist and support", "ChatAgent draws on approved knowledge for AI assistance, while HelpDesk owns the human support workflow."]],
    crmHeading: "Your product stays yours, and your go-to-market runs here.",
    crmCopy: "The CRM Platform handles campaign, content, pages, demos, assistance, and support on one platform, while your product data remains in your product.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other growth paths for organizations.",
    faqs: [["Does ChatAgent pull answers from the open web?", "Its approved approach is assistance grounded in your knowledge. Define and review the source knowledge before you rely on the answers."], ["Is HelpDesk an autonomous AI help desk?", "No approved public claim says that. Keep a person clearly in charge."]],
    closingCopy: "Give your next release a campaign before expecting the changelog to create demand."
  },
  "health-wellness": {
    heroSupport: "Keep sensitive records in the practice systems built to protect them. Run your public education and marketing on The CRM Platform.",
    problemHeading: "A sensitive decision calls for more than a stock funnel.",
    problemIntro: "Buyers may need education, self-selection, scheduling, and structured support before a responsible next step is clear.",
    stackHeading: "Create a clear route from concern to the right next action.",
    stackIntro: "These apps cover audience-aware campaigns, guided starting points, pages, scheduling, learning, and video.",
    flowHeading: "Teach first, guide the starting point, then support progress.",
    flowIntro: "Keep the journey helpful without making diagnostic, treatment, or outcome claims the software cannot back up.",
    flow: [["Set up the responsible campaign", "Campaigns arranges the audience, problem, approach, and the limits of approved claims."], ["Guide and schedule", "Quiz, Pages, and Calendar build a path for self-selection and booking."], ["Provide structured support", "Courses and Video supply learning and clear next actions."]],
    crmHeading: "Marketing runs here, and protected records stay protected.",
    crmCopy: "Use The CRM Platform for marketing and education. Records, scheduling, consent, and regulated information belong in the systems that are responsible for them.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other audience paths built on trust.",
    faqs: [["Can Quiz diagnose a customer?", "No approved claim permits diagnosis. Use it for guided self-selection and educational routing, with professional and legal review."], ["Will The CRM Platform replace my practice software?", "No. Leave regulated records and operational systems where they belong."]],
    closingCopy: "Design the first step around clarity, consent, and a responsible next action."
  },
  "real-estate": {
    heroSupport: "Manage local campaigns, content, scheduling, research, and your pipeline on one agent-native platform.",
    problemHeading: "The relationship begins months before the customer is ready to move.",
    problemIntro: "Portal leads, referrals, search visitors, social contacts, and open-house guests arrive with different context, while generic follow-up treats them all alike.",
    stackHeading: "Make local attention a relationship path you can see.",
    stackIntro: "Plan local campaigns, research the market, publish focused pages, book conversations, organize opportunities, and build local search content.",
    flowHeading: "Be helpful before the listing or showing gets urgent.",
    flowIntro: "The workflow links your local expertise to a fitting next conversation across a longer decision cycle.",
    flow: [["Create the local campaign", "Campaigns and LeadFinder define the market and research the right prospects."], ["Publish and book", "Pages and Calendar convert local questions into focused pages and conversations."], ["Nurture the relationship", "Local SEO in Blog builds neighborhood search pages, while CRM is meant to organize deal context. CRM operations are still being re-verified."]],
    crmHeading: "Pipeline and local marketing together.",
    crmCopy: "The CRM Platform handles campaigns, research, pages, scheduling, and local content. CRM holds every deal, reply, and follow-up in one place. Transaction records remain in your transaction system.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other customer journeys with long consideration.",
    faqs: [["Is LeadFinder a substitute for a real-estate CRM?", "No. LeadFinder searches for prospect records and organizes them. CRM manages the sales pipeline."], ["Can The CRM Platform help with local SEO?", "Yes. Local SEO, built into Blog, plans, drafts, and scores local pages for your service area. Check every market claim and location detail before you publish."]],
    closingCopy: "Publish your next helpful local answer before the customer is ready to choose."
  },
  finance: {
    heroSupport: "Run public education, campaigns, pages, video, and scheduling on The CRM Platform. Regulated records remain in your approved compliance systems.",
    problemHeading: "Trust in finance takes more than a conversion headline.",
    problemIntro: "Complex ideas, long consideration, disclosures, scheduling, education, and website documents all affect whether the buyer understands the next step.",
    stackHeading: "Create an education-first route into the financial conversation.",
    stackIntro: "Plan the campaign, publish the explanation, guide the video, book the conversation, teach the material, and manage website documents.",
    flowHeading: "Explain your approach before asking for the appointment.",
    flowIntro: "Keep education, campaign wording, scheduling, and public documents in line with your professional and regulatory duties.",
    flow: [["Create the education campaign", "Campaigns arranges the audience problem, the approach, and the approved claims."], ["Publish and book", "Pages, Video, and Calendar explain the next step and offer a conversation."], ["Teach and document", "Courses provides the education while Terms Docs manages website document workflows."]],
    crmHeading: "Marketing runs here, and regulated records stay compliant.",
    crmCopy: "The CRM Platform runs public marketing and education. Records of financial data belong in the approved CRM and compliance systems responsible for them.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other customer paths built on trust.",
    faqs: [["Does The CRM Platform give financial advice or approve compliance?", "No. Your licensed professionals, legal counsel, and compliance process stay responsible for every claim, disclosure, and recommendation."], ["Where should regulated records live?", "In your approved CRM and compliance systems. Use The CRM Platform for public marketing and education."]],
    closingCopy: "Make your next financial campaign clearer before you make it louder."
  },
  relationships: {
    heroSupport: "Make public education and the first step feel private, useful, and clear on The CRM Platform. Sensitive client records remain in the system built to protect them.",
    problemHeading: "A deeply personal decision should not feel like a stock lead form.",
    problemIntro: "Your audience may want privacy, education, self-selection, and a smaller first step before a call or a full program feels right.",
    stackHeading: "Build a trust-first path from private concern to useful support.",
    stackIntro: "These apps join audience-aware campaign wording, a guided starting point, considered pages, scheduling, learning, and video.",
    flowHeading: "Make the first action small enough to actually take.",
    flowIntro: "The journey can teach and guide without pressing for personal details before the customer is ready.",
    flow: [["Outline the trust journey", "Campaigns arranges the audience problem, the approved wording, and a fitting next step."], ["Offer a private starting point", "Quiz and Pages support education and self-selection ahead of any conversation."], ["Schedule and support", "Calendar, Courses, and Video link the customer to live and structured help."]],
    crmHeading: "Your public work runs here, and client records stay private.",
    crmCopy: "Use The CRM Platform for the public campaign and the learning experience. Sensitive client records belong in the practice system responsible for them.",
    planHeading: "Your plan covers every app in this stack.",
    planCopy: "A single $99/month plan covers every app, Agent Native, and Superpowers. Start with whichever job eats the most of your time, then open up the rest as you grow.",
    relatedHeading: "Look at other audience journeys built on trust.",
    faqs: [["Does the quiz diagnose the relationship?", "No. It is for educational self-selection and routing, not for diagnosis or promised outcomes."], ["Must customers share private details right away?", "No. Design the first step to give useful context before you ask for anything sensitive."]],
    closingCopy: "Create a first step that feels private, useful, and easy enough to take."
  }
};

for (const solution of solutions) {
  const argument = solutionArguments[solution.slug];
  if (!argument) throw new Error(`Missing conversion argument for solution: ${solution.slug}`);
  Object.assign(solution, argument);
}

module.exports = { groups, solutions };
