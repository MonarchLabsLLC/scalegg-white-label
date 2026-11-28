// Determine the root path from this script's relative URL at any page depth.
const menuScript = Array.from(document.scripts).find((script) =>
  /(?:^|\/)js\/menu\.js(?:\?|$)/.test(script.getAttribute('src') || '')
);
const ROOT = (menuScript?.getAttribute('src') || 'js/menu.js').split('js/menu.js')[0];

const directAppPages = {
  clickcampaigns: "campaigns/",
  pagebuilder: "pages/",
  blogbaser: "blog/",
  localsparkseo: "local-seo/",
  creatorstudio: "studio/",
  imager: "images/",
  brandbaser: "brands/",
  quizfunnels: "quiz/",
  funnelmapper: "funnel-mapping/",
  affiliatepages: "affiliate-pages/",
  videoplayer: "video/",
  highticketgpt: "high-ticket-offers/",
  chatbaser: "chatagent/",
  hdhelpdesk: "helpdesk/",
  calendarbug: "calendar/",
  invoicer: "invoices/",
  docsigner: "documents/",
  projectbaser: "projects/",
  courses: "courses/",
  mystore: "store/",
  tosdocs: "terms-docs/",
  scalegpts: "gpts/",
  "pipeleads-finder": "leadfinder/",
  "pipeleads-crm": "crm/"
};

function getAppHref(id) {
  return `${ROOT}${directAppPages[id] || `app/?id=${id}`}`;
}

function buildMegaMenu() {
  // Column 1: Marketing & Content
  const col1 = [
    { id: "clickcampaigns", name: "Campaigns", desc: "AI-powered ads + email campaigns built for you" },
    { id: "pagebuilder", name: "Pages", desc: "Brand-aware AI page builder using real guidelines" },
    { id: "blogbaser", name: "Blog", desc: "SEO-ready blogs written and published with AI" },
    { id: "localsparkseo", name: "Local SEO", desc: "AI-generated local business pages for any city" },
    { id: "creatorstudio", name: "Studio", desc: "Viral UGC ads & YouTube thumbnails, studio-free" },
    { id: "imager", name: "Images", desc: "AI images & videos from simple text prompts" },
    { id: "brandbaser", name: "Brands", desc: "Consistent brand content across all channels" }
  ];

  // Column 2: Funnels & Conversion
  const col2 = [
    { id: "quizfunnels", name: "Quiz", desc: "Interactive quizzes that capture & qualify leads" },
    { id: "funnelmapper", name: "Funnel Mapping", desc: "Visual funnel planning & journey optimization" },
    { id: "affiliatepages", name: "Affiliate Pages", desc: "High-converting affiliate pages with AI content" },
    { id: "videoplayer", name: "Video", desc: "Distraction-free branded video experiences" },
    { id: "mystore", name: "Store", desc: "Creator-friendly ecommerce that is ready to sell" }
  ];

  // Column 3: Sales, Support & Operations
  const col3Sales = [
    { id: "pipeleads-finder", name: "LeadFinder", desc: "AI prospecting & outreach automation" },
    { id: "pipeleads-crm", name: "CRM", desc: "Pipeline, deals, and automation in one place" },
    { id: "highticketgpt", name: "High Ticket Offers", desc: "High-ticket sales copy & offer creation" }
  ];

  const col3CX = [
    { id: "chatbaser", name: "ChatAgent", desc: "AI chatbots trained on your business" },
    { id: "hdhelpdesk", name: "HelpDesk", desc: "Support tickets, live chat & knowledge base" }
  ];

  const col3Ops = [
    { id: "calendarbug", name: "Calendar", desc: "Scheduling without back-and-forth" },
    { id: "invoicer", name: "Invoices", desc: "Billing & payment automation" },
    { id: "docsigner", name: "Documents", desc: "AI contracts + e-signatures" },
    { id: "projectbaser", name: "Projects", desc: "Project & task management for teams" },
    { id: "courses", name: "Courses", desc: "Courses & communities with zero upfront cost" },
    { id: "tosdocs", name: "Terms Docs", desc: "Legal templates for websites & businesses" }
  ];

  function renderItem(item) {
    const icon = getAppIcon(item.id);
    const badge = item.badge ? `<span class="mm-badge">${item.badge}</span>` : '';
    return `
      <li class="mm-item">
        <a href="${getAppHref(item.id)}">
          <span class="mm-icon">${icon}</span>
          <div class="mm-text">
            <strong>${item.name}${badge}</strong>
            <span>${item.desc}</span>
          </div>
        </a>
      </li>`;
  }

  function renderGroup(label, items) {
    return `
      <div class="mm-group">
        <span class="mm-group-label">${label}</span>
        <ul class="mm-list">${items.map(renderItem).join("")}</ul>
      </div>`;
  }

  return `
    <div class="mm-col">
      <h3 class="mm-col-title">Marketing & Content</h3>
      <ul class="mm-list">${col1.map(renderItem).join("")}</ul>
    </div>
    <div class="mm-col">
      <h3 class="mm-col-title">Funnels & Conversion</h3>
      <ul class="mm-list">${col2.map(renderItem).join("")}</ul>
    </div>
    <div class="mm-col">
      <h3 class="mm-col-title">Sales & Support</h3>
      <ul class="mm-list">${col3Sales.map(renderItem).join("")}</ul>
      ${renderGroup("Customer Experience", col3CX)}
    </div>
    <div class="mm-col">
      <h3 class="mm-col-title">Operations</h3>
      <ul class="mm-list">${col3Ops.map(renderItem).join("")}</ul>
    </div>
  `;
}

function renderHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  header.innerHTML = `
    <div class="header-inner">
      <a href="${ROOT}" class="logo"><img src="/images/logo/logo.svg" alt="The CRM Platform" class="logo-img" width="384" height="124"></a>
      <nav class="nav" id="main-nav">
        <div class="mega-menu-trigger" id="mega-trigger">
          <span class="nav-link">Products <svg class="mm-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="12" height="12"><polyline points="6 9 12 15 18 9"/></svg></span>
          <div class="mega-menu">${buildMegaMenu()}</div>
        </div>
        <a href="${ROOT}compare/" class="nav-link">Compare</a>
        <a href="${ROOT}pricing/" class="nav-link">Pricing</a>
      </nav>
      <div class="header-right">
        <a href="https://app.example.com/" target="_blank" rel="noopener" class="nav-link header-login">Login</a>
        <a href="${ROOT}pricing/" class="header-cta">Get Started</a>
      </div>
      <button class="mobile-toggle" id="mobile-toggle" aria-label="Menu" aria-controls="main-nav" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    </div>
  `;

  // Mobile toggle
  const toggle = document.getElementById("mobile-toggle");
  const nav = document.getElementById("main-nav");
  const megaTrigger = document.getElementById("mega-trigger");
  const headerRight = document.querySelector(".header-right");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    headerRight.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Mobile mega menu toggle
  megaTrigger.addEventListener("click", (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      megaTrigger.classList.toggle("active");
    }
  });
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  footer.innerHTML = `
    <!-- Top Footer — Recap + CTA -->
    <div class="ft-top">
      <div class="ft-top-inner">
        <div class="ft-top-text">
          <strong>The CRM Platform — Your All-In-One AI-Powered Business Suite</strong>
          <p>Build content, generate leads, close deals, and run your business — all from one platform.</p>
        </div>
        <div class="ft-top-cta">
          <a href="${ROOT}pricing/" class="ft-cta-btn">See Pricing</a>
          <span class="ft-cta-note">One plan. Everything included. $99/month.</span>
        </div>
      </div>
    </div>

    <!-- Main Footer — 5 Columns -->
    <div class="ft-main">
      <div class="ft-main-inner">
        <div class="ft-col ft-col-brand">
          <a href="${ROOT}" class="ft-logo"><img src="/images/logo/logo-white.svg" alt="The CRM Platform" class="ft-logo-img" width="612" height="198"></a>
          <p class="ft-brand-desc">The CRM Platform is an AI-powered business platform that helps creators, marketers, and teams build, scale, and operate online — without complexity.</p>
          <span class="ft-trust">Built by [Company Name]</span>
        </div>

        <div class="ft-col">
          <h4 class="ft-col-title">Products</h4>
          <ul class="ft-links">
            <li><a href="${ROOT}products/">Products Overview</a></li>
            <li><a href="${ROOT}products/#marketing">Marketing & Content</a></li>
            <li><a href="${ROOT}products/#funnels">Funnels & Conversion</a></li>
            <li><a href="${ROOT}products/#sales">Sales & Leads</a></li>
            <li><a href="${ROOT}products/#operations">Business Operations</a></li>
                      </ul>
        </div>

        <div class="ft-col">
          <h4 class="ft-col-title">Company</h4>
          <ul class="ft-links">
            <li><a href="${ROOT}about/">About</a></li>
            <li><a href="${ROOT}articles/">Articles</a></li>
            <li><a href="${ROOT}pricing/">Pricing</a></li>
            <li><a href="${ROOT}brand-kit/">Brand Kit</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div class="ft-col">
          <h4 class="ft-col-title">Support & Resources</h4>
          <ul class="ft-links">
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">Tutorials</a></li>
            <li><a href="#">Contact Support</a></li>
            <li><a href="#">System Status</a></li>
            <li><a href="https://app.example.com/" target="_blank" rel="noopener">Member Login</a></li>
          </ul>
        </div>

        <div class="ft-col">
          <h4 class="ft-col-title">Legal</h4>
          <ul class="ft-links">
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Affiliate Agreement</a></li>
            <li><a href="#">Cookie Policy</a></li>
            <li><a href="#">Acceptable Use Policy</a></li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Footer — Legal Bar -->
    <div class="ft-bottom">
      <div class="ft-bottom-inner">
        <span class="ft-copyright">&copy; 2026 The CRM Platform, a [Company Name] company. All rights reserved.</span>
        <div class="ft-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </div>
  `;
}

// Auto-replace .ap-hero-badge with branded app logo
document.addEventListener("DOMContentLoaded", () => {
  const badge = document.querySelector('.ap-hero-badge');
  if (!badge) return;
  const pagePath = window.location.pathname.replace(/\//g, '');
  const app = apps.find(a => pagePath.includes(a.id));
  if (!app) return;
  const color = appAccents[app.id] || '#6c63ff';
  const iconSvg = getIconSVG(app.icon);
  const inner = iconSvg.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '');
  const vb = iconSvg.match(/viewBox="([^"]*)"/);
  const viewBox = vb ? vb[1] : '0 0 24 24';
  const w = 52 + app.name.length * 11;
  badge.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 44" class="ap-badge-logo">
    <rect x="1" y="2" width="40" height="40" rx="10" fill="${color}14" stroke="${color}33" stroke-width="1"/>
    <g transform="translate(10, 12)" fill="none" stroke="${color}" stroke-width="2">
      <svg viewBox="${viewBox}" width="20" height="20">${inner}</svg>
    </g>
    <text x="50" y="29" font-family="Inter, system-ui, sans-serif" font-weight="700" font-size="18" fill="currentColor">${app.name.replace(/&/g,'&amp;')}</text>
  </svg>`;
  badge.classList.add('ap-hero-badge-logo');
});
