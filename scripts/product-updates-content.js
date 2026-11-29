"use strict";

// Curated "Recently added" features for product pages, drawn from the
// product changelog. scripts/inject-product-updates.js renders each entry
// between marker comments on the page. Plain text only; the injector escapes
// it.

module.exports = {
  "/integrations-and-automations/": {
    heading: "Zapier now links to ten The CRM Platform apps.",
    intro: "Set up Zapier workflows that run on Mail, Pay, Courses, CRM, Webinar, Quiz, Calendar, Store, Invoices, and Video. Your products and workspaces show up on their own.",
    items: [
      { title: "Begin with moments that matter", body: "Fire a Zap when someone buys, books, attends a webinar, finishes a quiz, pays an invoice, becomes a lead, or watches a video." },
      { title: "Take action inside the apps", body: "Sort contacts, advance leads, give out course access, sign up webinar guests, and issue invoices without leaving the tools you already use." },
      { title: "Mail hears the entire suite", body: "Mail automations can kick off from anything that happens in CRM, Webinar, Quiz, Calendar, Store, Invoices, Video, Pay, and Courses.", link: { href: "/mail/", label: "See Mail" } },
      { title: "Use any checkout for courses", body: "Access webhooks in Courses tie each plan to whichever checkout you prefer.", link: { href: "/courses/", label: "See Courses" } },
      { title: "Plug your chatbot in anywhere", body: "Each ChatAgent chatbot and help center comes with a developer connection for voice agents, phone systems, support desks, and custom apps.", link: { href: "/chatagent/", label: "See ChatAgent" } },
      { title: "Push campaign assets elsewhere", body: "Through Composio, Campaigns can line up actions in connected apps like Google Docs, Notion, or X, which an owner then approves.", link: { href: "/campaigns/", label: "See Campaigns" } }
    ]
  },
  "/campaigns/": {
    heading: "Your AI team is quicker and more precise.",
    intro: "Fresh options for turning customer research into campaigns and for sending the finished work to the apps you rely on.",
    items: [
      { title: "Ten jobs in parallel", body: "Alex can now handle separate jobs simultaneously. Pages, emails, funnels, ads, and social posts stop queuing behind each other, while dependent steps such as wireframe, copy, and design still run in order." },
      { title: "Choose how you build ideal client profiles", body: "Make 1, 2, 4, 6, or 8 profiles. Have AI select every audience or steer it yourself, add a profile afterward, upload one as Markdown, or pull in the profiles tied to your Brands Brand Kit." },
      { title: "ICP Campaign Workspace", body: "Convert a single profile into 4P hooks and then into editable drafts in 12 formats: emails, affiliate swipes, YouTube scripts, short-form video, social ads, landing pages, VSL hooks, webinar big ideas, lead magnets, course lessons, and radio or TV concepts." },
      { title: "Hand assets to your connected apps", body: "The new Connected Apps tab lets your agent arrange emails in Google Docs, store content in Notion, or line up an X post. Nothing is sent until an owner or admin signs off on the plan." },
      { title: "A newer AI engine with more speed", body: "Alex and the specialist team now use our latest AI engine, which gives quicker and steadier results and switches over automatically if a connection drops." }
    ]
  },
  "/pages/": {
    heading: "Import your sites. Build full websites. Skip steps.",
    intro: "Recent Pages changes let you bring in the sites you already own, create an entire website from one request, and start from a larger library.",
    items: [
      { title: "Bring in sites you already have", body: "Move a site from a different page builder into Pages with a few clicks. Pick the pages or funnel folders to keep, and they land looking the same, far lighter, with their images copied across." },
      { title: "One request builds the whole site", body: "Tell the chat what the site should be and the AI creates every page, all sharing a single header and footer. Click any element to adjust it, then publish to your own address." },
      { title: "A far bigger template library", body: "Look through full website templates, funnels, individual pages, and thousands of blocks. Designs come in as originally made, and the AI can rework the copy or reshape the layout to fit your offer." },
      { title: "Buttons that launch popups", body: "Link any button to a popup holding a contact form, a signup form, or any HTML, script, or iframe embed. Multiple buttons can use the same popup, and visitors stay on the page." },
      { title: "Edit many pages with one ask", body: "Using SuperPowers, tell the agent to repair headers, footers, navigation, mobile layout, SEO, or AEO on several pages together. You look over each change before it is saved, and publishing is a separate step." },
      { title: "AI that works from your references", body: "Add a screenshot or other visual reference, and the AI draws on it as it builds, carrying your layout and style ideas into the page." }
    ]
  },
  "/courses/": {
    heading: "Teach, certify, and sell without the grunt work.",
    intro: "Courses now offers certification, drip scheduling, third-party checkouts, and a course you can chat with.",
    items: [
      { title: "AI certification builder", body: "Turn your lessons and YouTube transcripts into quiz questions, choose passing scores plus time and attempt limits, and issue verifiable certifications that learners can share through a public link. Every question needs your approval." },
      { title: "Drip content", body: "Unlock a course, module, or lesson right away, after a number of days or weeks, on a chosen date, once members complete something else, or just for certain plans. Decide what members can see before it opens." },
      { title: "Sell through any checkout", body: "Link every plan to any platform using an access webhook. Access updates by itself when someone purchases, renews, cancels, or gets a refund." },
      { title: "Talk to your course", body: "Learners can put questions about the full course or the current lesson. The Course Guide replies using your lessons, summaries, and transcripts, and cites its sources." },
      { title: "Your domain, your branding", body: "Host your community on a separate domain or subdomain through a guided setup, and customize the sign-in page that members land on." },
      { title: "12 languages for learners", body: "Learners can pick from 12 interface languages covering navigation, progress, lesson controls, transcripts, and quizzes. The course content itself stays word for word as you wrote it." },
      { title: "Public, unlisted, or private", body: "Decide who is able to discover each course. Unlisted courses are reached by direct link, and private courses are limited to current students and managers." },
      { title: "AI lesson tools", body: "From any lesson, produce explanations, checklists, FAQs, and reflection questions, generate a module with 1 to 10 lessons, or create an AI quiz, and edit everything before it gets added." },
      { title: "A more active community", body: "Polls, drafts, scheduled and pinned posts, @mentions, GIPHY, a welcome or VSL video on your public page, and targeted broadcasts that go out immediately or at a set time." }
    ]
  },
  "/mail/": {
    heading: "Automations that track the full customer journey.",
    intro: "Mail now responds to your other The CRM Platform products and passes customer details along to your CRM.",
    items: [
      { title: "Triggers from every corner of the suite", body: "Kick off automations from CRM, Webinar, Quiz, Calendar, Store, Invoices, Video, Pay, and Courses, whether it is a booking, a purchase, a webinar, a quiz, an invoice, a video, or a deal." },
      { title: "Plain-language conditions", body: "Start by picking the product, then select Has or Does not have, Did or Did not, Is or Is not. Only the apps that come with your account are shown." },
      { title: "Sync with CRM", body: "Select contacts by list, tag, segment, pipeline, or stage, and preview the result before you sync. Five ready-made recipes convert form fills and clicks into opportunities and begin follow-up when deals change or close." },
      { title: "Smart Forms", body: "Create registrations, applications, intake forms, and service requests from ten templates, complete with file uploads, multi-step logic, response views, and spreadsheet export.", link: { href: "/features/smart-forms/", label: "See Smart Forms" } }
    ]
  },
  "/store/": {
    heading: "New ways to sell, plus an easier store to browse.",
    intro: "Latest Store changes bring printed books, a customizable home page, and more obvious product options.",
    items: [
      { title: "Printed books through Lulu", body: "Link your Lulu account, upload files that are ready to print, and offer printed books alongside your digital products. Lulu receives paid orders on its own, with live shipping rates, tracking, and delivery estimates." },
      { title: "A home page of up to 30 sections", body: "Add, reorder, copy, and hide as many as 30 sections, such as product collections, rich text beside an image, and custom HTML." },
      { title: "Flexible product variants", body: "Present options as dropdowns or as buttons and swatches, and attach a photo to every variant so shoppers see what they picked all the way through cart and checkout." },
      { title: "Live shipping for print-on-demand", body: "Once a shipping address is entered, checkout pulls live delivery options from Printful and Printify." },
      { title: "Fuller product descriptions", body: "Style descriptions with links, lists, images, tables, and highlights, or move to HTML. You can also upload a second logo for dark themes." }
    ]
  },
  "/invoices/": {
    heading: "Collect from more customers, with clearer steps.",
    intro: "Invoices now supports customers abroad and offers payers better direction at checkout.",
    items: [
      { title: "Customers in any country", body: "Payment forms, customer profiles, and company settings take addresses from 250 countries and territories, each in its local format." },
      { title: "Card payments from abroad", body: "Qualifying businesses outside the United States can link Stripe through secure onboarding and take card payments directly." },
      { title: "Payment buttons with your branding", body: "Pick the text and colors for each Webform payment button, display the amount on it, and use one header color across your logo, details, and invoice title." },
      { title: "Refund from the place you work", body: "Return completed card payments straight from Webform Payments, with a confirmation that shows the amount and a transaction history that stays in sync." },
      { title: "Plainer explanations when payments fail", body: "Customers learn what went wrong, such as the security code, billing ZIP, or expiration date, along with a sensible next step, and unclear results get flagged so nobody pays twice." },
      { title: "An improved Virtual Terminal", body: "You can tell at a glance which payment source is selected, ACH shows up when turned on, and you can make staff enter a description on every charge." }
    ]
  },
  "/blog/": {
    heading: "See what performs, and publish when you choose.",
    intro: "Blog now includes true traffic data, automated SEO groundwork, and tighter control over publishing.",
    items: [
      { title: "Genuine traffic analytics", body: "View page views, unique visitors, traffic sources, referring sites, and top posts against the prior period, and download a CSV. Tracking begins on its own." },
      { title: "Sitemaps that maintain themselves", body: "Each published blog receives an up-to-date sitemap and robots discovery. Copy it from Settings and submit it to Google or Bing one time." },
      { title: "Tidy post URLs", body: "Use yourblog.com/post-name rather than /posts/post-name. Earlier links still work, and a preview address remains available for reviewing." },
      { title: "Exact drafting and scheduling", body: "Return published posts to draft one by one or in bulk, and set any post to go live at a precise date and time." },
      { title: "Switch off trust badges", body: "Turn off the review and trust badges in the Affiliate theme when they clash with your brand, and leave your posts untouched." }
    ]
  },
  "/video/": {
    heading: "Host wherever you like. Play it well.",
    intro: "Video no longer depends on YouTube links alone, and playback runs more smoothly for all viewers.",
    items: [
      { title: "Connect your own Mux account", body: "Upload directly from your computer or bring in videos that already live in Mux. Uploads pick up again after a dropped connection, and your overlays, calls to action, and opt-in forms keep working. Mux's free tier includes roughly 100,000 viewing minutes per month." },
      { title: "Vertical video and Shorts", body: "Select Portrait 9:16 and vertical videos fill a frame that matches, without empty bars at the sides, across previews, shared pages, and embeds." },
      { title: "Playback that flows better", body: "Custom thumbnails now load properly, a click on play is remembered while the video loads, dragging the progress bar shows a preview of the new position, and switching quality keeps your spot." }
    ]
  },
  "/chatagent/": {
    heading: "Let customers type, speak, or find you anywhere.",
    intro: "ChatAgent gained voice, a developer connection for each bot, and finer control over what it knows.",
    items: [
      { title: "Voice agents", body: "Provide chat, voice, or both. Visitors press the microphone, read the transcript, and listen to the reply. Pick from 13 voices, adjust the speaking pace, and write a briefer greeting for voice." },
      { title: "Link your bot with other tools", body: "Each chatbot and help center can work with voice agents, phone systems, support desks, automations, and custom apps. Generate private keys, copy sample code, or give an AI coding agent the full picture with Copy Markdown for Agents." },
      { title: "Learns from your support staff", body: "Link HelpDesk and the useful replies from your team turn into screened, reviewable knowledge for whichever chatbots you select." },
      { title: "Simpler knowledge maintenance", body: "Bring in large sitemaps in batches, edit or remove saved text sources, copy answers with one click, and let visitors expand the chat window and resize it." }
    ]
  },
  "/helpdesk/": {
    heading: "Handle a flood of tickets in a single chat.",
    intro: "HelpDesk now includes an AI agent, replies powered by ChatAgent, and a fuller view of each customer.",
    items: [
      { title: "Help Desk Agent", body: "Tell it to locate every ticket about an outage, sum up the usual requests, and write a single reply for all affected customers. Nothing is sent or closed until you approve it." },
      { title: "Replies drawn from your knowledge base", body: "Link up to five ChatAgent help centers or chatbots and Emily writes replies ready for your review. She can also respond before a ticket sits in the queue, and sensitive questions go directly to your team." },
      { title: "Teach your chatbots with replies", body: "Flag a reply as training for your chatbot. Once the ticket is closed, helpful guidance is screened for personal information and synced every 7 or 30 days, or whenever you ask." },
      { title: "Customer background on each ticket", body: "View matched purchases, refunds, email activity, CRM details, and open deals from Pay, Mail, and Sales Suite while staying on the ticket." },
      { title: "Quicker everyday handling", body: "Star the tickets you are handling, share links using the ticket number, and let customers reopen a closed ticket or begin a new one when they respond." }
    ]
  },
  "/studio/": {
    heading: "Top video models, and fewer do-overs.",
    intro: "Studio keeps bringing in leading video models and a shorter route from concept to finished ad.",
    items: [
      { title: "Storyboard Studio commercials", body: "Share a concept, check the script, and AI Director produces a 15-, 30-, or 60-second commercial that keeps the same character in each scene. Prefer to finish elsewhere? Download the complete kit." },
      { title: "Leading video models together", body: "Pick from top models, including Seedance 2.5 for 30-second takes, MiniMax H3 for 2K with stereo sound, H3 Max for near-instant drafts, FLUX.3 for lifelike people, and Gemini Omni 1.1 Flash up to 4K." },
      { title: "Know the price first", body: "Weigh video models with cost estimates shown in advance. When a scene runs into a recoverable model issue, a compatible substitute can step in with your script and completed scenes intact." },
      { title: "Use your Fal.ai key or credits", body: "Cover image costs from your own Fal.ai balance at wholesale rates, or use built-in credits. If your key runs into a billing issue, credits make a fallback attempt." },
      { title: "A gallery shared with Images", body: "Studio and Images keep their images and videos in a common gallery, and Pages can use them directly." }
    ]
  },
  "/images/": {
    heading: "Decide how every image gets paid for.",
    intro: "Images now has the same connection and gallery as Studio.",
    items: [
      { title: "Use your own Fal.ai key", body: "Draw on your own Fal.ai balance at wholesale prices with no monthly fee, or stay with built-in credits. Your key is kept securely and is never displayed again." },
      { title: "Fallback attempt built in", body: "When your Fal.ai account runs into a balance, billing, or key issue, built-in credits try once more so your work doesn't stall." },
      { title: "One shared gallery", body: "Images made in Images and Studio sit together in a single gallery, ready for use in Pages pages." }
    ]
  },
  "/calendar/": {
    heading: "Simpler booking pages, fewer overlooked changes.",
    intro: "Calendar received a refreshed workspace along with new ways to show and follow your meetings.",
    items: [
      { title: "Booking pages that fill the screen", body: "Shape a full booking page with grid or list dates, layout, width, background, logo, and welcome message, and check desktop and mobile previews. The booking link you share does not change." },
      { title: "Alerts for bookings and cancellations", body: "Receive an email each time a meeting is booked or canceled, including cancellations made from a linked calendar." },
      { title: "Locate and handle meetings", body: "Search, filter, and sort your meetings, export booked ones as CSV or calendar files, and check a bulk cancellation before you confirm it." },
      { title: "Bring your email provider", body: "Deliver confirmations, reminders, and notifications via Resend or SendGrid, with a test of the connection beforehand." }
    ]
  },
  "/brands/": {
    heading: "Ideal client profiles drawn from your Brand Kit.",
    intro: "Brands now studies the work you have completed and recommends who to speak to.",
    items: [
      { title: "Customer types it recommends", body: "Brands suggests the ideal clients that suit your business and flags which of them to go after first." },
      { title: "Complete profiles, no jargon", body: "Every profile describes their struggles, their wishes, what holds them back, and the words they use for the problem." },
      { title: "Usable in every campaign", body: "Edit, clone, download, or remove profiles. Campaigns can bring them in with your Brand Kit, so each message starts from one shared customer." }
    ]
  },
  "/crm/": {
    heading: "Marketing and sales at last see the same customer.",
    intro: "CRM now works closely with Mail, and the agent can take action for you after you approve.",
    items: [
      { title: "Add to Mail", body: "With one click, place a contact, all the people at a company, or a chosen group from your contacts list on a Mail list, tag, or sequence. Before you reach out, the marketing readiness card displays consent, lists, and the most recent click." },
      { title: "Mail steps inside workflows", body: "Within a workflow, enroll a contact in a sequence, apply a tag, subscribe them to a list, or pass an event to Mail. Activity in Mail can also kick off a workflow in CRM." },
      { title: "Sales Suite Agent", body: "Ask it about deals, contacts, and follow-ups. It prepares stage moves, activities, emails, texts, and Mail hand-offs, writes full workflows from a single sentence, and runs from Claude Code, Codex, or Cursor. Nothing happens until you approve." }
    ]
  },
  "/leadfinder/": {
    heading: "Say who your prospect is. Check it before anything moves.",
    intro: "A new agent converts a plain-English picture of your ideal prospect into a structured lead search.",
    items: [
      { title: "Search through conversation", body: "Respond to a handful of questions to sharpen who you are after, then look over, enrich, and score the leads you pick." },
      { title: "Prices appear up front", body: "The expected credit cost is displayed before any paid search or enrichment starts." },
      { title: "Tidy handoffs to CRM", body: "Before approving, preview precisely which records go into CRM, including duplicates, incomplete records, and skipped leads." }
    ]
  },
  "/testing/": {
    heading: "Set up split tests by discussing them.",
    intro: "Testing now has a built-in agent of its own and runs with SuperPowers in Codex and Claude Code.",
    items: [
      { title: "Agent-native testing", body: "Question the built-in agent, or Codex and Claude Code, about your projects and tests, try out headline or page variations, and get help with installation." },
      { title: "Select the goal that earns money", body: "Track registrations, attendance, purchases, or revenue per visitor, so a test that gains sign-ups yet loses sales can't mislead you." },
      { title: "Every launch needs your approval", body: "A proposal or set of installation instructions never counts as a live launch. Changes with consequences still wait for you to approve them." }
    ]
  },
  "/webinar/": {
    heading: "Continue the conversation once the webinar ends.",
    intro: "Webinar events now power the other parts of your The CRM Platform stack.",
    items: [
      { title: "Automate based on attendance", body: "Let registrations and attendance trigger Mail automations, so attendees and no-shows each receive suitable follow-up." },
      { title: "Zapier workflows", body: "In Zapier, sign up attendees or respond to webinar attendance, together with the other apps you already run.", link: { href: "/integrations-and-automations/", label: "See integrations" } }
    ]
  },
  "/quiz/": {
    heading: "Each finished quiz can launch what comes next.",
    intro: "Quiz results now reach the rest of your stack.",
    items: [
      { title: "Mail automations", body: "Finishing a quiz can launch a Mail automation that sorts the contact and delivers the appropriate follow-up." },
      { title: "Zapier workflows", body: "Pass finished quizzes to Zapier to refresh your CRM, alert your team, or begin tasks in other apps.", link: { href: "/integrations-and-automations/", label: "See integrations" } }
    ]
  }
};
