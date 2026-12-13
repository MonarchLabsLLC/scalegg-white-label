(function () {
  "use strict";

  document.documentElement.classList.add("motion-ready");

  const data = window.SCALE_SITE_DATA || { products: [], plans: [], offers: {} };
  const currentPath = window.location.pathname.replace(/index\.html$/, "");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function isCurrent(path) {
    if (path === "/") return currentPath === "/";
    return currentPath.startsWith(path);
  }

  function brandMarkup() {
    return '<img class="brand-logo-mark" src="/images/logo/mark.svg" alt="" width="28" height="28" style="display:block;width:28px;height:28px"><span>The CRM Platform</span>';
  }

  function exploreSwitcherMarkup() {
    return "";
  }

  const megaCategoryIcons = {
    campaign: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16 4-1 8-8 2 2-8 8-1 4-2-3-3-2Z"/><path d="m14 5 2-2 5 5-2 2"/></svg>',
    funnel: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    websites: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/></svg>',
    media: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7L8 5Z"/><path d="M4 4v4M2 6h4M19 3v4M17 5h4"/></svg>',
    learning: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 12v5c3 2 7 2 10 0v-5M21 9v6"/></svg>',
    leads: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="5"/><path d="m14 14 6 6M7 10h6M10 7v6"/></svg>',
    operations: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8 9 2 2 4-4M8 16h8"/></svg>'
  };

  const megaAppIcons = {
    campaigns: '<svg viewBox="0 0 24 24"><path d="m5 4 13 7-6 2-2 6-5-15Z"/><path d="m14 15 4 4"/></svg>',
    clickads: '<svg viewBox="0 0 24 24"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
    brand: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h3a5 5 0 0 0 0-10h-4Z"/><circle cx="7.5" cy="10" r=".8"/><circle cx="10" cy="6.8" r=".8"/><circle cx="14" cy="6.5" r=".8"/></svg>',
    funnel: '<svg viewBox="0 0 24 24"><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/></svg>',
    quiz: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.5 2.5 0 1 1 3.7 2.2c-1 .6-1.4 1-1.4 2.3M12 17h.01"/></svg>',
    webinar: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M9 8h6M9 11h4"/></svg>',
    split: '<svg viewBox="0 0 24 24"><path d="M5 4v4c0 2 1 3 3 3h8M16 7l4 4-4 4M5 20v-3c0-2 1-3 3-3h3"/></svg>',
    page: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg>',
    appbuilder: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M10 12.5 8 14.5l2 2M14 12.5l2 2-2 2"/></svg>',
    blog: '<svg viewBox="0 0 24 24"><path d="M5 4h10l4 4v12H5V4Z"/><path d="M15 4v5h4M8 13h8M8 16h6"/></svg>',
    affiliate: '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    reply: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4V5Z"/><path d="m11 8-3 3 3 3M8 11h6a3 3 0 0 1 3 3"/></svg>',
    studio: '<svg viewBox="0 0 24 24"><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3ZM18 14l.7 2.3L21 17l-2.3.7L18 20l-.7-2.3L15 17l2.3-.7L18 14ZM5 13l.7 2.3L8 16l-2.3.7L5 19l-.7-2.3L2 16l2.3-.7L5 13Z"/></svg>',
    image: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m4 17 5-5 4 4 2-2 5 4"/></svg>',
    video: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3v-4Z"/></svg>',
    courses: '<svg viewBox="0 0 24 24"><path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 12v5c3 2 7 2 10 0v-5M21 9v6"/></svg>',
    store: '<svg viewBox="0 0 24 24"><path d="M4 9v11h16V9M3 9l2-5h14l2 5"/><path d="M3 9a3 3 0 0 0 5 2 3 3 0 0 0 4 0 3 3 0 0 0 4 0 3 3 0 0 0 5-2M9 20v-5h6v5"/></svg>',
    commerce: '<svg viewBox="0 0 24 24"><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3M9 14h6M12 11v6"/></svg>',
    leads: '<svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="4"/><path d="M3 20c.8-4 3-6 6-6 1.5 0 2.8.5 3.8 1.4M15 16l5 5M17 14a3 3 0 1 0 0 6"/></svg>',
    calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M13 14h3M8 17h3"/></svg>',
    signer: '<svg viewBox="0 0 24 24"><path d="M5 3h10l4 4v14H5V3Z"/><path d="M15 3v5h4M8 16c2-3 3-2 3-1s1 2 5-1"/></svg>',
    invoice: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M4 5h16v12H9l-5 4V5Z"/><path d="M8 10h8M8 13h5"/></svg>',
    help: '<svg viewBox="0 0 24 24"><path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13h4v6H6a2 2 0 0 1-2-2v-4ZM20 13h-4v6h2a2 2 0 0 0 2-2v-4ZM16 19c0 1-1 2-3 2"/></svg>',
    project: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 1.5 1.5L12 8M14 9h3M8 15l1.5 1.5L12 14M14 15h3"/></svg>',
    gpts: '<svg viewBox="0 0 24 24"><path d="m13 2-8 12h7l-1 8 8-12h-7l1-8Z"/></svg>',
    legal: '<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 5 3 8 8 9 5-1 8-4 8-9V6l-8-3Z"/><path d="M8 10h8M8 14h6"/></svg>',
    pipeline: '<svg viewBox="0 0 24 24"><path d="M4 5h5v5H4zM15 5h5v5h-5zM10 15h5v5h-5z"/><path d="M9 7.5h6M17.5 10v2c0 2-1 3-3 3M6.5 10v2c0 2 1 3 3 3"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><path d="M5 4h10l4 4v12H5V4Z"/><path d="M15 4v5h4M8 13h8M8 16h6M8 10h3"/></svg>',
    profile: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 19c.7-4 2.8-6 6-6s5.3 2 6 6M16 5h5M18.5 2.5v5M17 12h4M17 16h4"/></svg>',
    local: '<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>',
    forms: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/></svg>',
    automation: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 6h8M17 8l-4 8M7 8l4 8"/></svg>',
    sequence: '<svg viewBox="0 0 24 24"><path d="M4 6h8M4 12h12M4 18h8"/><path d="m15 4 5 4-5 4M15 14l5 4-5 4"/></svg>',
    outreach: '<svg viewBox="0 0 24 24"><path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Z"/><path d="m10 13 5-5"/></svg>',
    proof: '<svg viewBox="0 0 24 24"><path d="M12 3 4 7v6c0 4 3 7 8 8 5-1 8-4 8-8V7l-8-4Z"/><path d="m8 12 2.5 2.5L16 9"/></svg>',
    plugin: '<svg viewBox="0 0 24 24"><path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0V8ZM12 18v3"/></svg>',
    developer: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m9 10-2.5 2.5L9 15M15 10l2.5 2.5L15 15M13 9l-2 7"/></svg>'
  };

  const megaIntegrationIcons = {
    zapier: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/><circle cx="12" cy="12" r="3.2"/></svg>',
    make: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="m8.5 10.5 7-3M8.5 13.5l7 3"/></svg>',
    n8n: '<span aria-hidden="true">n8n</span>',
    composio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>'
  };

  function navEscape(value) {
    return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  }

  function navIcon(icon) {
    return megaAppIcons[icon] || megaCategoryIcons[icon] || megaCategoryIcons.operations;
  }

  function navigationGroups(kind) {
    const entries = [...data.products, ...(data.featurePages || [])];
    const bySlug = new Map(entries.map((entry) => [entry.slug, entry]));
    const names = { pagebuilder: "Pages", mystore: "Store", courses: "Courses", videoplayer: "Video", creatorstudio: "Studio", imager: "Images", invoicer: "Invoices", clickcampaigns: "Campaigns" };
    const sections = kind === "apps" ? data.navigation.appSections : data.navigation.taskSections;
    return sections.map((section) => ({
      ...section,
      entries: (kind === "apps" ? section.slugs.map((slug) => ({ appSlug: slug })) : section.items).map((item) => {
        const app = bySlug.get(item.appSlug);
        if (!app) return null;
        const appName = names[app.slug] || app.name;
        return { key: item.id || app.slug, slug: app.slug, name: item.name || appName, href: item.route || app.route, icon: app.icon, detail: kind === "apps" ? app.navDetail || app.summary || app.description : `${item.area} · ${appName}`, area: item.area, appName, tone: app.theme || section.tone };
      }).filter(Boolean)
    }));
  }

  function navigationCard(entry) {
    return `<a class="nav-catalog-link nav-tone-${entry.tone}" href="${navEscape(entry.href)}" data-nav-entry data-nav-search-text="${navEscape(`${entry.name} ${entry.detail} ${entry.appName}`.toLowerCase())}"><span class="nav-catalog-icon" aria-hidden="true">${navIcon(entry.icon)}</span><span class="nav-catalog-copy"><strong>${navEscape(entry.name)}</strong><small>${navEscape(entry.detail)}</small></span><span class="nav-catalog-arrow" aria-hidden="true">↗</span></a>`;
  }

  // Supporting destinations stay present in both explorers, one click away.
  function megaIntegrationCallout() {
    return `<span class="nav-integration-names">${[["zapier", "Zapier"], ["make", "Make.com"], ["n8n", "n8n"], ["composio", "Composio"]].map(([id, name]) => `<a href="/integrations-and-automations/" class="nav-provider nav-provider-${id}">${id === "n8n" ? "" : `<span class="nav-provider-icon" aria-hidden="true">${megaIntegrationIcons[id]}</span>`}${name}</a>`).join("")}</span>`;
  }

  function navigationResources() {
    const features = ["click-ads", "mail-reply", "ideal-client-profile-generator", "forms", "automations", "dynamic-sequencing-follow-up", "proof-widget"].map((slug) => (data.featurePages || []).find((entry) => entry.slug === slug)).filter(Boolean);
    return `<div class="nav-explorer-resources">
      <div class="nav-resource-group nav-resource-features"><strong><span aria-hidden="true">${navIcon("gpts")}</span>Built-in features</strong><div>${features.map((entry) => `<a href="${entry.route}">${navEscape(entry.name)}</a>`).join("")}<a href="/features/smart-forms/">Smart Forms</a><a href="/video-studio/">Video Studio</a><a href="/video-editor/">Video Editor</a><a href="/ai-editor/">AI Editor</a><a href="/screencast-producer/">Screencast Producer</a><a href="/tube-hero/">Tube Hero</a></div></div>
      <div class="nav-resource-group nav-resource-connect"><strong><span aria-hidden="true">${navIcon("automation")}</span>Connect &amp; collaborate</strong><div><a href="/integrations-and-automations/">Integrations &amp; Automations</a><a href="/team-and-workspaces/">Team &amp; Workspaces</a></div>${megaIntegrationCallout()}</div>
      <div class="nav-resource-group nav-resource-templates"><strong><span aria-hidden="true">${navIcon("page")}</span>Premium Templates</strong><div><a href="/premium-templates/#website-templates">Website templates</a><a href="/premium-templates/#funnels">Funnels</a><a href="/premium-templates/#landing-pages">Landing pages</a><a href="/premium-templates/">Open the full library</a></div></div>
      <div class="nav-resource-group nav-resource-plugins"><strong><span aria-hidden="true">${navIcon("plugin")}</span>Plugins &amp; developers</strong><div><a href="/plugins/">Plugin Store</a><a href="/plugins/developers/">Plugin Store for Developers</a></div></div>
    </div>`;
  }

  function navigationExplorer(kind, groups) {
    const prefix = kind === "apps" ? "apps" : "tasks";
    const unit = kind === "apps" ? "apps" : "tasks";
    const count = kind === "apps" ? data.catalogFacts.availableNow : groups.reduce((sum, group) => sum + group.entries.length, 0);
    return `<div class="mega-menu-inner nav-explorer" data-nav-explorer="${kind}">
      <div class="nav-explorer-top"><div class="nav-explorer-title"><img class="brand-logo-mark" src="/images/logo/mark.svg" alt="" width="32" height="32" style="display:block;width:32px;height:32px"><div><span class="nav-eyebrow">${kind === "apps" ? "THE CRM PLATFORM TOOLKIT" : "BEGIN WITH THE TASK"}</span><h2>${kind === "apps" ? "Discover your next <span>go-to app.</span>" : "What do you need to <span>finish today?</span>"}</h2></div></div><label class="nav-search"><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></span><span class="sr-only">${kind === "apps" ? "Find an app" : "Find a task"}</span><input type="search" placeholder="${kind === "apps" ? "Find an app…" : "Find a task…"}" data-nav-search autocomplete="off"></label></div>
      <div class="nav-explorer-body"><div class="nav-category-rail"><span class="nav-eyebrow">${kind === "apps" ? "EXPLORE BY CATEGORY" : "PICK YOUR NEXT TASK"}</span><div role="tablist" aria-label="${kind === "apps" ? "App categories" : "Solution categories"}" aria-orientation="vertical">${groups.map((group, index) => `<button class="nav-category mega-tone-${group.tone}" type="button" role="tab" id="${prefix}-tab-${group.id}" aria-controls="${prefix}-panel-${group.id}" aria-selected="${index === 0}" tabindex="${index === 0 ? "0" : "-1"}" data-nav-category="${group.id}"><span class="nav-category-icon" aria-hidden="true">${navIcon(group.icon)}</span><span>${navEscape(group.title)}</span><small>${group.entries.length}</small><i aria-hidden="true">→</i></button>`).join("")}</div><a class="nav-category-all" href="${kind === "apps" ? "/products/" : "/solutions/"}">${kind === "apps" ? "Browse every app" : "Choose by business"}<span aria-hidden="true">↗</span></a></div>
      <div class="nav-catalog-area">${groups.map((group, index) => `<section class="nav-catalog-panel mega-tone-${group.tone}" id="${prefix}-panel-${group.id}" role="tabpanel" aria-labelledby="${prefix}-tab-${group.id}" ${index === 0 ? "" : "hidden"} data-nav-panel="${group.id}"><div class="nav-panel-heading"><div><span class="nav-eyebrow">${navEscape(group.title)}</span><h3>${navEscape(group.headline)}</h3><p>${navEscape(group.description)}</p></div><span class="nav-panel-count">${group.entries.length} ${unit}</span></div><div class="nav-catalog-grid">${group.entries.map(navigationCard).join("")}</div></section>`).join("")}<section class="nav-search-results" hidden data-nav-results aria-label="Search results"><div class="nav-panel-heading"><div><span class="nav-eyebrow">FAST SEARCH</span><h3>Search results</h3></div></div><div class="nav-catalog-grid" data-nav-result-list></div><p class="nav-search-empty" hidden data-nav-empty>Nothing found yet. Search by app name or try another task.</p></section></div></div>
      ${navigationResources()}
      <div class="nav-explorer-bottom"><span class="nav-explorer-status" role="status" aria-live="polite" data-nav-status>${count} ${unit}. A single connected toolkit.</span><div><a href="/solutions/">Choose by business <span aria-hidden="true">↗</span></a><a href="/products/">Browse every app <span aria-hidden="true">↗</span></a><a href="/feature-atlas/">Browse every feature <span aria-hidden="true">↗</span></a><a href="/premium-templates/">Browse premium templates <span aria-hidden="true">↗</span></a><a href="/videos/">Watch the videos <span aria-hidden="true">↗</span></a></div></div>
    </div>`;
  }

  function mobileCatalog(kind, groups) {
    return `<div data-mobile-catalog="${kind}" ${kind === "apps" ? "" : "hidden"}>${groups.map((group, index) => `<details class="mobile-nav-category mega-tone-${group.tone}" ${kind === "apps" && index === 0 ? "open" : ""}><summary><span class="nav-category-icon" aria-hidden="true">${navIcon(group.icon)}</span><strong>${navEscape(group.title)}</strong><small>${group.entries.length}</small><i aria-hidden="true">+</i></summary><div class="mobile-category-links">${group.entries.map(navigationCard).join("")}</div></details>`).join("")}</div>`;
  }

  function bindNavigationExplorer(explorer) {
    const tabs = Array.from(explorer.querySelectorAll("[data-nav-category]"));
    const panels = Array.from(explorer.querySelectorAll("[data-nav-panel]"));
    const search = explorer.querySelector("[data-nav-search]");
    const results = explorer.querySelector("[data-nav-results]");
    const list = explorer.querySelector("[data-nav-result-list]");
    const empty = explorer.querySelector("[data-nav-empty]");
    const status = explorer.querySelector("[data-nav-status]");
    const cards = panels.flatMap((panel) => Array.from(panel.querySelectorAll("[data-nav-entry]")));
    let active = tabs[0].dataset.navCategory;
    function select(tab, focus) {
      search.value = "";
      results.hidden = true;
      list.replaceChildren();
      active = tab.dataset.navCategory;
      tabs.forEach((button) => { const selected = button === tab; button.setAttribute("aria-selected", String(selected)); button.tabIndex = selected ? 0 : -1; });
      panels.forEach((panel) => { panel.hidden = panel.dataset.navPanel !== active; });
      explorer.querySelector(".nav-catalog-area").scrollTop = 0;
      status.textContent = `${tab.querySelector("span:nth-child(2)").textContent}: ${tab.querySelector("small").textContent} ${explorer.dataset.navExplorer === "apps" ? "apps" : "tasks"}`;
      if (focus) tab.focus();
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab, false));
      tab.addEventListener("keydown", (event) => {
        let next;
        if (event.key === "ArrowDown") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault(); select(tabs[next], true);
      });
    });
    search.addEventListener("input", () => {
      const query = search.value.toLocaleLowerCase().trim();
      if (!query) { select(tabs.find((tab) => tab.dataset.navCategory === active), false); return; }
      panels.forEach((panel) => { panel.hidden = true; });
      results.hidden = false;
      const seen = new Set();
      const matches = cards.filter((card) => {
        const key = card.getAttribute("href") + card.querySelector("strong").textContent;
        if (seen.has(key) || !card.dataset.navSearchText.includes(query)) return false;
        seen.add(key); return true;
      });
      list.replaceChildren(...matches.map((card) => card.cloneNode(true)));
      empty.hidden = matches.length > 0;
      status.textContent = `${matches.length} ${matches.length === 1 ? "result" : "results"}`;
      explorer.querySelector(".nav-catalog-area").scrollTop = 0;
    });
  }

  function renderHeader() {
    const target = document.getElementById("site-header");
    if (!target) return;

    const appGroups = navigationGroups("apps");
    const taskGroups = navigationGroups("tasks");
    const productMenu = `<div class="mega-menu mega-products" id="products-menu" data-nav-menu aria-label="Products menu" hidden>${navigationExplorer("apps", appGroups)}</div>`;
    const solutionMenu = `<div class="mega-menu mega-solutions" id="solutions-menu" data-nav-menu aria-label="Solutions menu" hidden>${navigationExplorer("tasks", taskGroups)}</div>`;
    const videosCurrent = isCurrent("/videos/");
    const videoMenu = `<div class="mega-menu mega-videos" id="videos-menu" data-nav-menu aria-label="Videos menu" hidden><div class="mega-menu-inner"><div class="solution-links"><small>Watch</small><a href="/videos/"${isCurrent("/videos/") ? ' aria-current="page"' : ""}><b>Video library</b><span>One short video per app</span></a></div></div></div>`;
    const mobileSiteLinks = [["/products/", "Browse every app"], ["/solutions/", "Choose by business"], ["/premium-templates/", "Premium Templates"], ["/feature-atlas/", "Feature Atlas"], ["/videos/", "Videos"], ["/compare/", "Compare"], ["/pricing/", "Pricing"], ["/about/", "About"], ["/login/", "Member login"]].map(([href, label]) => `<a href="${href}"${isCurrent(href) ? ' aria-current="page"' : ""}>${label}</a>`).join("");

    target.className = "site-header no-wl-bar";
    target.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to content</a>
      <div class="nav-shell">
        <a class="brand" href="/" aria-label="The CRM Platform home">${brandMarkup()}</a>
        <nav class="desktop-nav" aria-label="Primary navigation">
          <div class="nav-menu-item">
            <button class="nav-menu-link nav-menu-toggle" type="button" aria-expanded="false" aria-controls="products-menu" aria-label="Open Products menu">Products<span aria-hidden="true"></span></button>
            ${productMenu}
          </div>
          <div class="nav-menu-item">
            <button class="nav-menu-link nav-menu-toggle" type="button" aria-expanded="false" aria-controls="solutions-menu" aria-label="Open Solutions menu">Solutions<span aria-hidden="true"></span></button>
            ${solutionMenu}
          </div>
          <a href="/premium-templates/"${isCurrent("/premium-templates/") ? ' aria-current="page"' : ""}>Premium Templates</a>
          <a href="/feature-atlas/"${isCurrent("/feature-atlas/") ? ' aria-current="page"' : ""}>Feature Atlas</a>
          <div class="nav-menu-item nav-menu-item--compact">
            <button class="nav-menu-link nav-menu-toggle" type="button" aria-expanded="false" aria-controls="videos-menu" aria-label="Open Videos menu"${videosCurrent ? ' aria-current="page"' : ""}>Videos<span aria-hidden="true"></span></button>
            ${videoMenu}
          </div>
          <a href="/compare/"${isCurrent("/compare/") ? ' aria-current="page"' : ""}>Compare</a>
          <a href="/pricing/"${isCurrent("/pricing/") ? ' aria-current="page"' : ""}>Pricing</a>
        </nav>
        <div class="nav-actions">
          <a class="button nav-cta" href="/login/">Login</a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-navigation" aria-label="Open menu"><span></span></button>
        </div>
      </div>
      <nav class="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" data-state="closed" hidden>
        <div class="mobile-nav-heading"><span class="nav-eyebrow">THE CRM PLATFORM TOOLKIT</span><h2>Decide what to do next.</h2></div>
        <div class="mobile-nav-views" role="group" aria-label="Explore by"><button type="button" data-mobile-view="apps" aria-pressed="true">Apps</button><button type="button" data-mobile-view="tasks" aria-pressed="false">Solutions</button></div>
        <label class="nav-search mobile-nav-search"><span aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></span><span class="sr-only">Search for an app or task</span><input type="search" placeholder="Find an app…" data-mobile-search autocomplete="off"></label>
        ${mobileCatalog("apps", appGroups)}${mobileCatalog("tasks", taskGroups)}
        <div data-mobile-results hidden aria-label="Search results"></div><p class="mobile-nav-status" data-mobile-status role="status" aria-live="polite"></p>
        ${navigationResources()}
        <div class="mobile-site-links">${mobileSiteLinks}</div>
      </nav>`;

    target.querySelectorAll("[data-nav-explorer]").forEach(bindNavigationExplorer);
    const menuItems = Array.from(target.querySelectorAll(".nav-menu-item"));
    const exploreMenu = target.querySelector(".showcase-explore-menu");

    function closeExploreMenu(returnFocus) {
      if (!exploreMenu?.open) return;
      exploreMenu.removeAttribute("open");
      if (returnFocus) exploreMenu.querySelector("summary")?.focus();
    }

    function hideDesktopMenu(menu, animate) {
      window.clearTimeout(menu._hideTimer);
      window.cancelAnimationFrame(menu._openFrame);
      menu.dataset.state = "closed";
      menu.inert = true;
      if (!animate || reducedMotionQuery.matches) {
        menu.hidden = true;
        return;
      }
      menu._hideTimer = window.setTimeout(() => { menu.hidden = true; }, 130);
    }

    function showDesktopMenu(item) {
      const menu = item.querySelector("[data-nav-menu]");
      const trigger = item.querySelector(".nav-menu-link");
      window.clearTimeout(menu._hideTimer);
      window.cancelAnimationFrame(menu._openFrame);
      menu.hidden = false;
      menu.inert = false;
      menu.dataset.state = "closed";

      const menuRect = menu.getBoundingClientRect();
      const triggerRect = trigger.getBoundingClientRect();
      menu.style.setProperty("--nav-available-height", `${Math.max(240, window.innerHeight - menuRect.top - 16)}px`);
      const origin = ((triggerRect.left + (triggerRect.width / 2) - menuRect.left) / menuRect.width) * 100;
      menu.style.setProperty("--menu-origin-x", `${Math.max(8, Math.min(92, origin))}%`);
      menu._openFrame = window.requestAnimationFrame(() => { menu.dataset.state = "open"; });
    }

    function closeDesktopMenus(returnFocus) {
      menuItems.forEach((item) => {
        const button = item.querySelector(".nav-menu-toggle");
        const menu = item.querySelector("[data-nav-menu]");
        const wasOpen = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", `Open ${item.querySelector(".nav-menu-link").textContent} menu`);
        hideDesktopMenu(menu, wasOpen);
        if (returnFocus && wasOpen) button.focus();
      });
    }

    function openDesktopMenu(item) {
      closeExploreMenu(false);
      menuItems.forEach((candidate) => {
        const button = candidate.querySelector(".nav-menu-toggle");
        const menu = candidate.querySelector("[data-nav-menu]");
        const open = candidate === item;
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute("aria-label", `${open ? "Close" : "Open"} ${candidate.querySelector(".nav-menu-link").textContent} menu`);
        if (open) showDesktopMenu(candidate);
        else hideDesktopMenu(menu, false);
      });
    }

    exploreMenu?.addEventListener("toggle", () => {
      if (exploreMenu.open) closeDesktopMenus(false);
    });

    exploreMenu?.querySelector("[data-open-products-menu]")?.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (window.matchMedia("(max-width: 1180px)").matches) {
        window.location.href = "/products/";
        return;
      }
      closeExploreMenu(false);
      const productItem = target.querySelector('[aria-controls="products-menu"]')?.closest(".nav-menu-item");
      if (productItem) openDesktopMenu(productItem);
      else window.location.href = "/products/";
    });

    menuItems.forEach((item) => {
      const button = item.querySelector(".nav-menu-toggle");
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        if (button.getAttribute("aria-expanded") === "true") closeDesktopMenus(false);
        else openDesktopMenu(item);
      });
      button.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowDown") return;
        event.preventDefault();
        openDesktopMenu(item);
        item.querySelector('[data-nav-category][aria-selected="true"]')?.focus();
      });
      item.addEventListener("focusout", () => {
        window.setTimeout(() => { if (button.getAttribute("aria-expanded") === "true" && !item.contains(document.activeElement)) closeDesktopMenus(false); }, 0);
      });
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".nav-menu-item")) closeDesktopMenus(false);
      if (!event.target.closest(".showcase-explore-menu")) closeExploreMenu(false);
    });

    window.addEventListener("scroll", () => closeExploreMenu(false), { passive: true });

    const toggle = target.querySelector(".nav-toggle");
    const mobile = target.querySelector(".mobile-nav");
    let closeTimer;
    let openFrame;

    function setMobileNavigation(open, returnFocus) {
      window.clearTimeout(closeTimer);
      window.cancelAnimationFrame(openFrame);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-open", open);
      mobile.inert = !open;

      if (open) {
        closeDesktopMenus(false);
        mobile.hidden = false;
        mobile.style.maxHeight = `${Math.max(200, window.innerHeight - target.querySelector(".nav-shell").getBoundingClientRect().bottom)}px`;
        mobile.dataset.state = "closed";
        openFrame = window.requestAnimationFrame(() => {
          mobile.dataset.state = "open";
          mobile.querySelector("[data-mobile-view]")?.focus({ preventScroll: true });
        });
        return;
      }

      mobile.dataset.state = "closed";
      if (reducedMotionQuery.matches) {
        mobile.hidden = true;
      } else {
        closeTimer = window.setTimeout(() => { mobile.hidden = true; }, 230);
      }
      if (returnFocus) toggle.focus();
    }

    const mobileSearch = mobile.querySelector("[data-mobile-search]");
    const mobileResults = mobile.querySelector("[data-mobile-results]");
    const mobileStatus = mobile.querySelector("[data-mobile-status]");
    let mobileView = "apps";
    function filterMobile() {
      const query = mobileSearch.value.toLocaleLowerCase().trim();
      mobile.querySelectorAll("[data-mobile-catalog]").forEach((catalog) => { catalog.hidden = Boolean(query) || catalog.dataset.mobileCatalog !== mobileView; });
      mobileResults.hidden = !query;
      if (!query) { mobileResults.replaceChildren(); mobileStatus.textContent = ""; return; }
      const cards = Array.from(mobile.querySelector(`[data-mobile-catalog="${mobileView}"]`).querySelectorAll("[data-nav-entry]"));
      const seen = new Set();
      const matches = cards.filter((card) => {
        const key = card.getAttribute("href") + card.querySelector("strong").textContent;
        if (seen.has(key) || !card.dataset.navSearchText.includes(query)) return false;
        seen.add(key); return true;
      });
      mobileResults.replaceChildren(...matches.map((card) => card.cloneNode(true)));
      mobileStatus.textContent = matches.length ? `${matches.length} ${matches.length === 1 ? "result" : "results"}` : "Nothing found yet. Search by app name or try another task.";
    }
    mobileSearch.addEventListener("input", filterMobile);
    mobile.querySelectorAll("[data-mobile-view]").forEach((button) => button.addEventListener("click", () => {
      mobileView = button.dataset.mobileView;
      mobile.querySelectorAll("[data-mobile-view]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      mobileSearch.value = "";
      mobileSearch.placeholder = mobileView === "apps" ? "Find an app…" : "Find a task…";
      filterMobile();
    }));
    const mobileBreakpoint = window.matchMedia("(max-width: 1180px)");
    mobileBreakpoint.addEventListener("change", (event) => {
      if (event.matches) closeDesktopMenus(false);
      else setMobileNavigation(false, false);
    });
    window.addEventListener("resize", () => {
      if (toggle.getAttribute("aria-expanded") === "true") {
        mobile.style.maxHeight = `${Math.max(200, window.innerHeight - target.querySelector(".nav-shell").getBoundingClientRect().bottom)}px`;
      }
      const open = menuItems.find((item) => item.querySelector(".nav-menu-toggle").getAttribute("aria-expanded") === "true");
      if (open) {
        const menu = open.querySelector("[data-nav-menu]");
        menu.style.setProperty("--nav-available-height", `${Math.max(240, window.innerHeight - menu.getBoundingClientRect().top - 16)}px`);
      }
    });

    toggle.addEventListener("click", () => {
      setMobileNavigation(toggle.getAttribute("aria-expanded") !== "true", false);
    });

    mobile.addEventListener("click", (event) => {
      if (!event.target.closest("a")) return;
      setMobileNavigation(false, false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Tab" && toggle.getAttribute("aria-expanded") === "true") {
        const focusable = [toggle, ...mobile.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), summary')].filter((element) => element.getClientRects().length && !element.closest('[hidden], [inert]'));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      if (event.key !== "Escape") return;
      closeExploreMenu(true);
      closeDesktopMenus(true);
      if (toggle.getAttribute("aria-expanded") === "true") setMobileNavigation(false, true);
    });
  }

  function renderFooter() {
    const target = document.getElementById("site-footer");
    if (!target) return;
    const showCta = document.body.dataset.footerCta !== "false";

    target.className = "site-footer";
    target.innerHTML = `
      ${showCta ? `<div class="site-wrap"><section class="footer-cta reveal" aria-labelledby="footer-cta-title">
        <div><span class="eyebrow">A single suite for every marketing task.</span><h2 id="footer-cta-title">All of it on one plan.</h2><p>Every app, plus Agent Native and Superpowers, comes with the $99/month plan.</p></div>
        <div class="button-row"><a class="button" href="/pricing/">View pricing</a><a class="button button-secondary" href="/products/">Look through the apps</a></div>
      </section></div>` : ""}
      <div class="site-wrap">
        <div class="footer-main">
          <div class="footer-brand"><a class="brand" href="/" aria-label="The CRM Platform home">${brandMarkup()}</a><p>A single AI-driven marketing suite offering 30 available apps that cover campaigns, content, courses, commerce, leads, clients and operations.</p></div>
          <div class="footer-col"><h3>Explore</h3><a href="/products/">All products</a><a href="/feature-atlas/">Feature Atlas</a><a href="/premium-templates/">Premium Templates</a><a href="/videos/">Video Library</a><a href="/solutions/">Solutions</a><a href="/compare/">Compare your stack</a><a href="/integrations-and-automations/">Integrations &amp; Automations</a><a href="/team-and-workspaces/">Team &amp; Workspaces</a><a href="/plugins/">Plugin Store</a><a href="/plugins/developers/">Plugin Store for Developers</a><a href="/pricing/">Pricing</a><a href="/login/">Member login</a></div>
          <div class="footer-col"><h3>Company</h3><a href="/about/">About</a><a href="#" target="_blank" rel="noopener noreferrer">Support</a><a href="/articles/">Articles</a><a href="/brand-kit/">Brand kit</a></div>
          <div class="footer-col"><h3>Legal</h3><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Cookies</a><a href="#">Acceptable use</a><a href="#">Affiliate agreement</a></div>
        </div>
        <div class="footer-bottom"><span>© <span data-current-year></span> The CRM Platform. All rights reserved.</span><span>Made for people who are ready to turn an idea into a business.</span></div>
      </div>`;
  }

  function renderProductSiteLink() {
    const subnavLinks = document.querySelector([
      ".cc-subnav-links",
      ".pb-subnav-links",
      ".bb-subnav-links",
      ".cs-subnav-links",
      ".im-subnav-links",
      ".cg-subnav-links",
      ".suite-subnav-links"
    ].join(","));
    if (!subnavLinks) return;
    if (subnavLinks.querySelector(".product-site-link, .suite-official-cta")) return;

    const normalizedPath = currentPath.endsWith("/") ? currentPath : `${currentPath}/`;
    const product = data.products.find((candidate) => {
      const productPath = candidate.route?.split("#")[0];
      return candidate.publicSite && productPath === normalizedPath;
    });
    if (!product) return;

    const link = document.createElement("a");
    const siteName = product.publicSiteName || product.name;
    link.className = "product-site-link";
    // Campaigns' public homepage does not start SSO. The subnav uses the
    // same app launch URL as the brochure's Visit Campaigns buttons.
    link.href = product.slug === "clickcampaigns" && product.appUrl ? product.appUrl : product.publicSite;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Visit the official ${siteName} website (opens in a new tab)`);
    link.innerHTML = `<span class="product-site-link-desktop">Visit ${siteName}</span><span class="product-site-link-mobile">Visit site</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>`;

    const planCta = subnavLinks.querySelector('[class$="-mini-cta"]');
    subnavLinks.insertBefore(link, planCta || null);
  }

  function prepareTasteMotionTargets() {
    const managedSelector = ".reveal, .taste-reveal, .taste-sequence, .taste-stagger";

    const staggerSelectors = [
      ".article-card-grid",
      ".product-grid",
      ".pricing-grid",
      ".benefit-grid",
      ".agenda",
      ".related-grid",
      ".solution-audience-grid",
      ".suite-card-grid",
      ".suite-flow",
      ".suite-steps",
      ".cc-modes",
      ".cc-artifact-grid"
    ];

    document.querySelectorAll(staggerSelectors.join(",")).forEach((group) => {
      if (group.matches(managedSelector) || group.querySelector(":scope > .reveal")) return;
      group.classList.add("taste-stagger");
      Array.from(group.children).forEach((child, index) => {
        child.style.setProperty("--taste-delay", `${Math.min(index, 5) * 42}ms`);
      });
    });

    document.querySelectorAll("main > section").forEach((section) => {
      if (section.matches(".home-marquee, .marquee") || section.querySelector(":scope > .marquee")) return;
      const target = section.querySelector(":scope > .site-wrap, :scope > .article-container") || section;
      if (target.matches(managedSelector) || target.querySelector(managedSelector)) return;
      target.classList.add("taste-reveal");
    });

    document.querySelectorAll("main > .article-hero-media").forEach((media) => {
      if (!media.matches(managedSelector)) media.classList.add("taste-reveal");
    });
  }

  function initReveals() {
    prepareTasteMotionTargets();
    const targets = Array.from(document.querySelectorAll(".reveal, .taste-reveal, .taste-sequence, .taste-stagger"));
    if (!targets.length) return;
    const staggerSelectors = ".product-grid, .feature-tiles, .pricing-grid, .related-grid, .benefit-grid, .agenda";
    const groups = new Map();
    targets.forEach((target) => {
      if (!target.parentElement?.matches(staggerSelectors)) return;
      if (!groups.has(target.parentElement)) groups.set(target.parentElement, []);
      groups.get(target.parentElement).push(target);
    });
    groups.forEach((items) => {
      items.forEach((item, index) => item.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 45}ms`));
    });

    if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    // Guard: an element without its own box (display: contents / none) never
    // intersects, so it would stay hidden and observed forever. Show it now.
    const observable = targets.filter((target) => {
      const display = getComputedStyle(target).display;
      if (display === "contents" || display === "none") { target.classList.add("is-visible"); return false; }
      return true;
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    observable.forEach((target) => observer.observe(target));
  }

  function initFilters() {
    const bars = document.querySelectorAll("[data-filter-bar]");
    bars.forEach((bar) => {
      const gridId = bar.dataset.filterBar;
      const grid = document.getElementById(gridId);
      if (!grid) return;
      const cards = Array.from(grid.querySelectorAll("[data-category]"));
      bar.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-filter]");
        if (!button) return;
        const previousPositions = new Map(cards.filter((card) => !card.hidden).map((card) => [card, card.getBoundingClientRect()]));
        bar.querySelectorAll("button[data-filter]").forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
        const filter = button.dataset.filter;
        cards.forEach((card) => {
          const matches = filter === "all" || card.dataset.category === filter || card.dataset.tier === filter || card.dataset.status === filter;
          card.hidden = !matches;
        });

        if (reducedMotionQuery.matches || !("animate" in Element.prototype)) return;
        const visibleCards = cards.filter((card) => !card.hidden);
        visibleCards.forEach((card, index) => {
          card.getAnimations().forEach((animation) => animation.cancel());
          const previous = previousPositions.get(card);
          const next = card.getBoundingClientRect();
          if (previous) {
            const deltaX = previous.left - next.left;
            const deltaY = previous.top - next.top;
            if (Math.abs(deltaX) < 1 && Math.abs(deltaY) < 1) return;
            card.animate([
              { transform: `translate(${deltaX}px, ${deltaY}px)` },
              { transform: "translate(0, 0)" }
            ], { duration: 240, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
            return;
          }
          card.animate([
            { opacity: 0, transform: "translateY(10px) scale(0.985)" },
            { opacity: 1, transform: "translateY(0) scale(1)" }
          ], { duration: 300, delay: Math.min(index, 4) * 35, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" });
        });
      });
    });
  }

  function formatPrice(value, period) {
    if (value === 0) return "$0";
    if (value === null || typeof value === "undefined") return "Annual only";
    return `$${value.toLocaleString()}<small>/${period}</small>`;
  }

  function formatAnnualMonthlyEquivalent(annualTotal) {
    return `$${Math.ceil(annualTotal / 12).toLocaleString()}<small>/month</small>`;
  }

  function initBilling() {
    document.querySelectorAll("[data-billing-toggle]").forEach((toggle) => {
      const scope = toggle.closest("[data-billing-scope]") || toggle;
      const buttons = Array.from(toggle.querySelectorAll("button[data-billing]"));
      const prices = Array.from(scope.querySelectorAll("[data-monthly][data-annual]"));
      const checkoutLinks = Array.from(scope.querySelectorAll("[data-billing-checkout]"));
      const billingDetails = Array.from(scope.querySelectorAll("[data-billing-detail]"));
      const annualTotals = Array.from(scope.querySelectorAll("[data-billing-annual-total]"));

      function updateCheckoutLinks(billing) {
        checkoutLinks.forEach((link) => {
          link.href = billing === "annual" ? link.dataset.checkoutAnnual : link.dataset.checkoutMonthly;
          link.textContent = `${link.dataset.checkoutLabel} · ${billing === "annual" ? "Annual" : "Monthly"}`;
        });
        billingDetails.forEach((detail) => {
          detail.querySelectorAll("[data-billing-copy]").forEach((line) => {
            line.textContent = billing === "annual" ? line.dataset.annualCopy : "";
          });
        });
        annualTotals.forEach((total) => {
          const isAnnual = billing === "annual";
          total.classList.toggle("is-visible", isAnnual);
          total.setAttribute("aria-hidden", String(!isAnnual));
        });
      }

      toggle.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-billing]");
        if (!button) return;
        if (button.getAttribute("aria-pressed") === "true") return;
        const billing = button.dataset.billing;
        buttons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate.dataset.billing === billing)));
        updateCheckoutLinks(billing);
        prices.forEach((price) => {
          const raw = price.dataset[billing];
          const numeric = raw === "null" ? null : Number(raw);
          const nextMarkup = billing === "annual" ? formatAnnualMonthlyEquivalent(numeric) : formatPrice(numeric, "month");
          if (reducedMotionQuery.matches || !("animate" in Element.prototype)) {
            price.innerHTML = nextMarkup;
            return;
          }
          price.getAnimations().forEach((animation) => animation.cancel());
          const exit = price.animate([
            { opacity: 1, transform: "translateY(0)" },
            { opacity: 0.28, transform: "translateY(-3px)" }
          ], { duration: 90, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "forwards" });
          exit.finished.then(() => {
            price.innerHTML = nextMarkup;
            price.animate([
              { opacity: 0.28, transform: "translateY(3px)" },
              { opacity: 1, transform: "translateY(0)" }
            ], { duration: 180, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "forwards" });
          }).catch(() => {});
        });
      });
      const selectedBilling = buttons.find((button) => button.getAttribute("aria-pressed") === "true")?.dataset.billing || "monthly";
      updateCheckoutLinks(selectedBilling);
    });
  }

  function initPlanViews() {
    document.querySelectorAll("[data-plan-view-toggle]").forEach((toggle) => {
      const scope = toggle.closest("[data-pricing-scope]") || document;
      const buttons = Array.from(toggle.querySelectorAll("button[data-plan-view]"));
      const panels = Array.from(scope.querySelectorAll("[data-plan-view-panel]"));

      function showPlanView(view) {
        buttons.forEach((button) => {
          button.setAttribute("aria-pressed", String(button.dataset.planView === view));
        });
        panels.forEach((panel) => {
          panel.hidden = panel.dataset.planViewPanel !== view;
        });
      }

      toggle.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-plan-view]");
        if (!button || button.getAttribute("aria-pressed") === "true") return;
        showPlanView(button.dataset.planView);
      });

      scope.querySelectorAll("[data-show-plan-view]").forEach((link) => {
        link.addEventListener("click", (event) => {
          event.preventDefault();
          showPlanView(link.dataset.showPlanView);
          toggle.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });

      const selected = buttons.find((button) => button.getAttribute("aria-pressed") === "true");
      const params = new URLSearchParams(window.location.search);
      const requestedView = window.location.hash === "#agency" || params.has("agency")
        ? "agency"
        : window.location.hash === "#more-plans" || params.has("plans")
          ? "more-plans"
          : selected?.dataset.planView;
      showPlanView(requestedView || "pro-max");
      if (window.location.hash === "#more-plans") {
        requestAnimationFrame(() => document.getElementById("more-plans")?.scrollIntoView({ block: "start" }));
      }
    });
  }

  function initPricingInclusions() {
    document.querySelectorAll("[data-inclusion-toggle]").forEach((toggle) => {
      const scope = toggle.closest("[data-pricing-scope]") || document;
      const buttons = Array.from(toggle.querySelectorAll("button[data-inclusion-view]"));
      const panels = Array.from(scope.querySelectorAll("[data-inclusion-panel]"));

      toggle.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-inclusion-view]");
        if (!button || button.getAttribute("aria-pressed") === "true") return;
        const view = button.dataset.inclusionView;
        buttons.forEach((candidate) => candidate.setAttribute("aria-pressed", String(candidate === button)));
        panels.forEach((panel) => { panel.hidden = panel.dataset.inclusionPanel !== view; });
      });
    });
  }

  function initSoloPlanChoice() {
    const choice = document.querySelector("[data-solo-choice]");
    const cta = document.querySelector("[data-solo-cta]");
    const status = document.querySelector("[data-solo-status]");
    if (!choice || !cta || !status) return;

    function updateSoloChoice() {
      const selected = choice.querySelector('input[name="solo-product"]:checked');
      if (!selected) return;
      cta.textContent = `Choose Solo · ${selected.value}`;
      cta.href = selected.dataset.checkoutRoute;
      status.textContent = `You picked ${selected.value}. Check your product and the final terms at checkout.`;
    }

    choice.addEventListener("change", updateSoloChoice);
    updateSoloChoice();
  }

  function initCalculator() {
    const form = document.querySelector("[data-stack-calculator]");
    if (!form) return;
    const total = form.querySelector("[data-calculator-total]");
    const annual = form.querySelector("[data-calculator-annual]");

    function calculate() {
      let value = 0;
      form.querySelectorAll("[data-tool-row]").forEach((row) => {
        const checkbox = row.querySelector('input[type="checkbox"]');
        const input = row.querySelector('input[type="number"]');
        input.disabled = !checkbox.checked;
        if (checkbox.checked) value += Math.max(0, Number(input.value) || 0);
      });
      total.textContent = `$${value.toLocaleString()}/mo`;
      annual.textContent = `$${(value * 12).toLocaleString()} per year`;
    }

    form.addEventListener("input", calculate);
    form.addEventListener("change", calculate);
    calculate();
  }

  function initProductAnchors() {
    if (!window.location.hash) return;
    const target = document.querySelector(window.location.hash);
    if (target) target.setAttribute("tabindex", "-1");
  }

  renderHeader();
  renderProductSiteLink();
  renderFooter();
  document.querySelectorAll("[data-current-year]").forEach((target) => { target.textContent = new Date().getFullYear(); });
  initReveals();
  initFilters();
  initBilling();
  initPlanViews();
  initPricingInclusions();
  initSoloPlanChoice();
  initCalculator();
  initProductAnchors();
})();
