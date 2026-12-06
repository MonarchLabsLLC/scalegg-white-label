/*
 * Premium Funnels public gallery: funnels and landing pages, the public twin of the
 * Premium Funnels library inside Pages. Plain JavaScript, no dependencies, so the
 * Pages and The CRM Platform marketing sites can copy this file and premium-funnels.css.
 *
 * Mount:
 *   <div data-premium-funnels
 *        data-pf-api=""                    API origin; "" = this site, or https://app.example.com
 *        data-pf-layout="full|compact"     full = filter sidebar + search; compact = type pills only
 *        data-pf-kind="all|funnel|landing" starting type
 *        data-pf-limit="24"                cards before "Show more" (compact: no "Show more")
 *        data-pf-more-href="/templates#funnels"   compact only: the "browse all" link
 *        data-pf-cta-href="/pricing" data-pf-cta-label="Get started"></div>
 *   or window.PremiumFunnelsGallery.mount(element, options).
 *
 * Optional tabs (Website Templates / Funnels / Landing Pages):
 *   <div data-pf-tabs> <button data-pf-tab="websites">…  <button data-pf-tab="funnel">…  <button data-pf-tab="landing">… </div>
 *   <div data-pf-panel="websites">…</div>  <div data-pf-panel="funnels"> <div data-premium-funnels …></div> </div>
 *   <span data-pf-count="funnel|landing|all"></span> anywhere is filled with the count.
 *   #website-templates, #funnels and #landing-pages in the address pick a tab;
 *   #pf=<template id> opens that template.
 *
 * Data: GET {api}/api/public/premium-funnels and
 *       {api}/api/public/premium-funnels/:id/pages/:pageId/preview (drawn in sandbox="" frames).
 */
(function () {
  "use strict";

  var DESKTOP_WIDTH = 1280;
  var catalogs = {};
  var mounted = [];
  var modal = null;
  var modalState = null;
  var resizeObserver = null;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalize(value) {
    return String(value || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  function apiBase(value) {
    return String(value || "").replace(/\/+$/, "");
  }

  function loadCatalog(api) {
    if (!catalogs[api]) {
      catalogs[api] = fetch(api + "/api/public/premium-funnels", { credentials: api ? "omit" : "same-origin" })
        .then(function (response) {
          if (!response.ok) throw new Error("Premium Funnels request failed");
          return response.json();
        })
        .then(function (data) {
          var goals = new Map((data.goals || []).map(function (goal) { return [goal.id, goal.label]; }));
          var industries = new Map((data.industries || []).map(function (industry) { return [industry.id, industry.label]; }));
          var templates = (data.templates || []).map(function (template) {
            template._haystack = normalize([
              template.name,
              template.description,
              (template.tags || []).join(" "),
              goals.get(template.goal) || "",
              (template.industries || []).map(function (id) { return industries.get(id) || id; }).join(" "),
              (template.pages || []).map(function (page) { return page.name; }).join(" "),
            ].join(" "));
            return template;
          });
          return { goals: data.goals || [], industries: data.industries || [], goalLabels: goals, industryLabels: industries, templates: templates };
        });
    }
    return catalogs[api];
  }

  function previewUrl(api, templateId, pageId) {
    return api + "/api/public/premium-funnels/" + encodeURIComponent(templateId) + "/pages/" + encodeURIComponent(pageId) + "/preview";
  }

  function pageTypeLabel(page) {
    var text = String(page.pageType || "").replace(/-/g, " ");
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function homePage(template) {
    var pages = template.pages || [];
    return pages.filter(function (page) { return page.isHomePage === "true" || page.isHomePage === true; })[0] || pages[0] || null;
  }

  // Same rule as shared/premiumFunnels/filter.ts: every search word must appear.
  function filterTemplates(templates, filters) {
    var words = normalize(filters.search).split(/\s+/).filter(Boolean);
    return templates.filter(function (template) {
      if (filters.kind !== "all" && template.kind !== filters.kind) return false;
      if (filters.goal && template.goal !== filters.goal) return false;
      if (filters.industry && (template.industries || []).indexOf(filters.industry) === -1) return false;
      return words.every(function (word) { return template._haystack.indexOf(word) !== -1; });
    });
  }

  function countBy(templates, kind) {
    return kind === "all" ? templates.length : templates.filter(function (template) { return template.kind === kind; }).length;
  }

  // Thumbnails: each page is drawn at desktop width and scaled to fit its card.
  function observeThumb(box) {
    if (!resizeObserver && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(function (entries) {
        entries.forEach(function (entry) { scaleThumb(entry.target); });
      });
    }
    if (resizeObserver) resizeObserver.observe(box);
    scaleThumb(box);
  }

  // Another site's previews are fetched and drawn with srcdoc: another site sends
  // X-Frame-Options SAMEORIGIN, which stops a browser framing the address on this site.
  // The frames stay sandbox="" (no scripts, no forms), and the pages hold no scripts.
  // At most four cross-site previews are fetched at once, and a failed fetch is tried
  // twice more (the preview service can answer 502 while it restarts). Falling back to
  // src cannot work cross-site, so a preview that still fails shows a small notice.
  var PREVIEW_RETRIES = [600, 1600];
  var previewQueue = [];
  var previewsRunning = 0;

  function loadPreview(frame, url) {
    var crossSite = false;
    try { crossSite = new URL(url, location.href).origin !== location.origin; } catch (error) {}
    if (!crossSite || !("srcdoc" in frame) || typeof fetch !== "function") {
      frame.src = url;
      return;
    }
    previewQueue.push({ frame: frame, url: url });
    pumpPreviews();
  }

  function pumpPreviews() {
    while (previewsRunning < 4 && previewQueue.length) {
      var job = previewQueue.shift();
      previewsRunning += 1;
      fetchPreview(job, 0);
    }
  }

  function fetchPreview(job, attempt) {
    fetch(job.url, { credentials: "omit" })
      .then(function (response) { if (!response.ok) throw new Error(String(response.status)); return response.text(); })
      .then(function (html) {
        job.frame.srcdoc = html;
        finishPreview();
      })
      .catch(function () {
        if (attempt < PREVIEW_RETRIES.length) {
          setTimeout(function () { fetchPreview(job, attempt + 1); }, PREVIEW_RETRIES[attempt]);
          return;
        }
        job.frame.srcdoc = '<!doctype html><html><body style="margin:0;display:grid;place-items:center;height:100vh;background:#f4f4f6;color:#6b6b76;font:600 42px/1.3 system-ui,sans-serif;text-align:center">No preview available<br><span style="font-weight:400;font-size:30px">Open the template to see it</span></body></html>';
        finishPreview();
      });
  }

  function finishPreview() {
    previewsRunning -= 1;
    pumpPreviews();
  }

  // Frames get their address only when the card nears the screen, so a hidden tab or a
  // long grid never loads more pages than the visitor can see.
  var lazyObserver = null;
  function watchThumb(box) {
    var frame = box.querySelector("iframe[data-src]");
    if (!frame) return;
    if (typeof IntersectionObserver === "undefined") {
      loadPreview(frame, frame.getAttribute("data-src"));
      return;
    }
    if (!lazyObserver) {
      lazyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var target = entry.target.querySelector("iframe[data-src]");
          if (target) {
            var address = target.getAttribute("data-src");
            target.removeAttribute("data-src");
            loadPreview(target, address);
          }
          lazyObserver.unobserve(entry.target);
        });
      }, { rootMargin: "400px 0px" });
    }
    lazyObserver.observe(box);
  }

  function scaleThumb(box) {
    var frame = box.querySelector("iframe");
    if (!frame || !box.clientWidth) return;
    var scale = box.clientWidth / DESKTOP_WIDTH;
    frame.style.width = DESKTOP_WIDTH + "px";
    frame.style.height = Math.ceil(box.clientHeight / scale) + "px";
    frame.style.transform = "scale(" + scale + ")";
  }

  function swatches(template) {
    var colors = template.colors || {};
    return [colors.primary, colors.accent, colors.background, colors.foreground]
      .filter(Boolean)
      .map(function (color) { return '<i style="background:' + escapeHtml(color) + '"></i>'; })
      .join("");
  }

  function cardHtml(gallery, template) {
    var home = homePage(template);
    var catalog = gallery.catalog;
    var meta = [catalog.goalLabels.get(template.goal), catalog.industryLabels.get((template.industries || [])[0])].filter(Boolean).join(" · ");
    var steps = (template.pages || []).length;
    return [
      '<article class="pfg-card">',
      '<button type="button" class="pfg-card-open" data-pf-open="', escapeHtml(template.id), '" aria-label="Preview ', escapeHtml(template.name), '">',
      '<span class="pfg-thumb" data-pf-thumb>',
      '<span class="pfg-thumb-loading" aria-hidden="true"></span>',
      home ? '<iframe data-src="' + escapeHtml(previewUrl(gallery.api, template.id, home.id)) + '" title="" aria-hidden="true" tabindex="-1" sandbox="" scrolling="no"></iframe>' : "",
      '</span>',
      template.kind === "funnel"
        ? '<span class="pfg-badge pfg-badge--funnel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>' + steps + " steps</span>"
        : '<span class="pfg-badge">Landing page</span>',
      '</button>',
      '<div class="pfg-card-body">',
      '<h3>', escapeHtml(template.name), '</h3>',
      '<p class="pfg-card-meta">', escapeHtml(meta), '</p>',
      '<p class="pfg-card-desc">', escapeHtml(template.description), '</p>',
      '<div class="pfg-card-foot"><span class="pfg-swatches" aria-hidden="true">', swatches(template), '</span>',
      '<button type="button" class="pfg-card-link" data-pf-open="', escapeHtml(template.id), '">', template.kind === "funnel" ? "View every step" : "Preview", ' <span aria-hidden="true">&rarr;</span></button></div>',
      '</div></article>',
    ].join("");
  }

  function filterButton(group, value, label, count, active) {
    return '<button type="button" class="pfg-filter' + (active ? " is-active" : "") + '" data-pf-filter="' + group + '" data-pf-value="' + escapeHtml(value) + '" aria-pressed="' + (active ? "true" : "false") + '"><span>' + escapeHtml(label) + '</span><em>' + count + "</em></button>";
  }

  function selectHtml(group, label, options, current) {
    return '<label class="pfg-select"><span>' + label + '</span><select data-pf-select="' + group + '">' +
      options.map(function (option) {
        return '<option value="' + escapeHtml(option.value) + '"' + (option.value === current ? " selected" : "") + ">" + escapeHtml(option.label) + " (" + option.count + ")</option>";
      }).join("") + "</select></label>";
  }

  function Gallery(element, options) {
    this.el = element;
    this.api = apiBase(options.api);
    this.layout = options.layout === "compact" ? "compact" : "full";
    this.limit = Math.max(4, Number(options.limit) || (this.layout === "compact" ? 8 : 24));
    this.shown = this.limit;
    this.moreHref = options.moreHref || "";
    this.ctaHref = options.ctaHref || "/pricing";
    this.ctaLabel = options.ctaLabel || "Get started";
    this.filters = { kind: ["all", "funnel", "landing"].indexOf(options.kind) > -1 ? options.kind : "all", goal: null, industry: null, search: "" };
    this.catalog = null;
    this.el.classList.add("pfg", "pfg--" + this.layout);
    this.el.innerHTML = '<div class="pfg-loading">Loading Premium Funnels and Landing Pages&hellip;</div>';
    var self = this;
    loadCatalog(this.api).then(function (catalog) {
      self.catalog = catalog;
      self.render();
      fillCounts(catalog);
    }).catch(function () {
      self.el.innerHTML = '<div class="pfg-error">We couldn’t load the funnel gallery. Try reloading the page.</div>';
    });
    this.el.addEventListener("click", function (event) { self.onClick(event); });
    this.el.addEventListener("change", function (event) {
      var select = event.target.closest("[data-pf-select]");
      if (!select) return;
      self.setFilter(select.getAttribute("data-pf-select"), select.value);
    });
    this.el.addEventListener("input", function (event) {
      if (!event.target.matches("[data-pf-search]")) return;
      self.filters.search = event.target.value || "";
      self.shown = self.limit;
      self.renderResults();
      self.renderFilters();
    });
  }

  Gallery.prototype.setKind = function (kind) {
    this.setFilter("kind", kind);
  };

  Gallery.prototype.setFilter = function (group, value) {
    if (group === "kind") this.filters.kind = value || "all";
    else this.filters[group] = value || null;
    this.shown = this.limit;
    if (!this.catalog) return;
    this.renderFilters();
    this.renderResults();
  };

  Gallery.prototype.onClick = function (event) {
    var open = event.target.closest("[data-pf-open]");
    if (open) {
      event.preventDefault();
      openModal(this, open.getAttribute("data-pf-open"));
      return;
    }
    var filter = event.target.closest("[data-pf-filter]");
    if (filter) {
      var group = filter.getAttribute("data-pf-filter");
      var value = filter.getAttribute("data-pf-value");
      this.setFilter(group, group === "kind" ? value : value || null);
      return;
    }
    if (event.target.closest("[data-pf-more]")) {
      this.shown += this.limit;
      this.renderResults();
      return;
    }
    if (event.target.closest("[data-pf-clear]")) {
      this.filters = { kind: "all", goal: null, industry: null, search: "" };
      var search = this.el.querySelector("[data-pf-search]");
      if (search) search.value = "";
      this.shown = this.limit;
      this.renderFilters();
      this.renderResults();
    }
  };

  Gallery.prototype.render = function () {
    var compact = this.layout === "compact";
    this.el.innerHTML = [
      compact ? "" : '<aside class="pfg-side" aria-label="Filter templates" data-pf-side></aside>',
      '<div class="pfg-main">',
      '<div class="pfg-bar">',
      compact ? '<div class="pfg-pills" data-pf-pills role="group" aria-label="Template type"></div>'
        : '<label class="pfg-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" data-pf-search placeholder="Find funnels and landing pages..." aria-label="Find funnels and landing pages"></label>',
      '<span class="pfg-count" data-pf-count-label aria-live="polite"></span>',
      '</div>',
      compact ? "" : '<div class="pfg-mobile-filters" data-pf-mobile-filters></div>',
      '<div class="pfg-grid" data-pf-grid></div>',
      '<div class="pfg-after" data-pf-after></div>',
      '</div>',
    ].join("");
    this.renderFilters();
    this.renderResults();
  };

  Gallery.prototype.renderFilters = function () {
    var templates = this.catalog.templates;
    var f = this.filters;
    // Counts follow the other filters, so a number never promises an empty result.
    var byKind = filterTemplates(templates, { kind: "all", goal: f.goal, industry: f.industry, search: f.search });
    var byGoal = filterTemplates(templates, { kind: f.kind, goal: null, industry: f.industry, search: f.search });
    var byIndustry = filterTemplates(templates, { kind: f.kind, goal: f.goal, industry: null, search: f.search });
    var kinds = [
      { value: "all", label: "All templates", count: byKind.length },
      { value: "funnel", label: "Funnels", count: countBy(byKind, "funnel") },
      { value: "landing", label: "Landing pages", count: countBy(byKind, "landing") },
    ];
    var goals = [{ value: "", label: "Any goal", count: byGoal.length }].concat(
      this.catalog.goals.map(function (goal) {
        return { value: goal.id, label: goal.label, count: byGoal.filter(function (t) { return t.goal === goal.id; }).length };
      }).filter(function (option) { return option.count > 0 || option.value === f.goal; }),
    );
    var industries = [{ value: "", label: "Any industry", count: byIndustry.length }].concat(
      this.catalog.industries.map(function (industry) {
        return { value: industry.id, label: industry.label, count: byIndustry.filter(function (t) { return (t.industries || []).indexOf(industry.id) > -1; }).length };
      }).filter(function (option) { return option.count > 0 || option.value === f.industry; }),
    );

    var pills = this.el.querySelector("[data-pf-pills]");
    if (pills) {
      pills.innerHTML = kinds.map(function (option) {
        var active = option.value === f.kind;
        return '<button type="button" class="pfg-pill' + (active ? " is-active" : "") + '" data-pf-filter="kind" data-pf-value="' + option.value + '" aria-pressed="' + active + '">' + escapeHtml(option.label) + " <span>" + option.count + "</span></button>";
      }).join("");
    }
    var side = this.el.querySelector("[data-pf-side]");
    if (side) {
      side.innerHTML = [
        '<div class="pfg-side-group"><div class="pfg-side-title">Type</div>',
        kinds.map(function (option) { return filterButton("kind", option.value, option.label, option.count, option.value === f.kind); }).join(""),
        '</div><div class="pfg-side-group"><div class="pfg-side-title">Goal</div>',
        goals.map(function (option) { return filterButton("goal", option.value, option.label, option.count, (option.value || null) === f.goal); }).join(""),
        '</div><div class="pfg-side-group"><div class="pfg-side-title">Industry</div>',
        industries.map(function (option) { return filterButton("industry", option.value, option.label, option.count, (option.value || null) === f.industry); }).join(""),
        "</div>",
      ].join("");
    }
    var mobile = this.el.querySelector("[data-pf-mobile-filters]");
    if (mobile) {
      mobile.innerHTML = selectHtml("kind", "Type", kinds, f.kind) + selectHtml("goal", "Goal", goals, f.goal || "") + selectHtml("industry", "Industry", industries, f.industry || "");
    }
  };

  Gallery.prototype.renderResults = function () {
    var self = this;
    var visible = filterTemplates(this.catalog.templates, this.filters);
    var shown = visible.slice(0, this.shown);
    var grid = this.el.querySelector("[data-pf-grid]");
    grid.innerHTML = shown.length
      ? shown.map(function (template) { return cardHtml(self, template); }).join("")
      : '<div class="pfg-empty"><strong>Nothing matches these filters.</strong><button type="button" data-pf-clear>Clear filters</button></div>';
    grid.querySelectorAll("[data-pf-thumb]").forEach(function (box) {
      var frame = box.querySelector("iframe");
      if (frame) frame.addEventListener("load", function () { box.classList.add("is-loaded"); }, { once: true });
      observeThumb(box);
      watchThumb(box);
    });
    this.el.querySelector("[data-pf-count-label]").textContent =
      (shown.length < visible.length ? shown.length + " of " : "") + visible.length + (visible.length === 1 ? " template" : " templates");
    var after = this.el.querySelector("[data-pf-after]");
    if (this.layout === "compact") {
      var moreHref = this.filters.kind === "landing" ? this.moreHref.replace("#funnels", "#landing-pages") : this.moreHref;
      after.innerHTML = moreHref
        ? '<a class="pfg-more" href="' + escapeHtml(moreHref) + '">Browse all ' + this.catalog.templates.length + ' funnels &amp; landing pages <span aria-hidden="true">&rarr;</span></a>'
        : "";
    } else {
      after.innerHTML = shown.length < visible.length
        ? '<button type="button" class="pfg-more" data-pf-more>Show more <span>(' + (visible.length - shown.length) + " left)</span></button>"
        : "";
    }
  };

  function fillCounts(catalog) {
    document.querySelectorAll("[data-pf-count]").forEach(function (node) {
      node.textContent = countBy(catalog.templates, node.getAttribute("data-pf-count") || "all");
    });
  }

  // ---------- Template detail: every step, previewed at desktop, tablet or mobile ----------

  function ensureModal() {
    if (modal) return modal;
    var wrapper = document.createElement("div");
    wrapper.innerHTML = [
      '<div class="pfg-modal" role="dialog" aria-modal="true" aria-label="Funnel preview" hidden>',
      '<div class="pfg-shell">',
      '<aside class="pfg-rail">',
      '<div class="pfg-rail-head">',
      '<button type="button" class="pfg-back" data-pf-close><span aria-hidden="true">&larr;</span> All templates</button>',
      '<h2 data-pf-name></h2><p data-pf-desc></p>',
      '<div class="pfg-chips" data-pf-chips></div>',
      '<div class="pfg-rail-colors" data-pf-colors aria-hidden="true"></div>',
      '</div>',
      '<div class="pfg-steps-title" data-pf-steps-title>Steps</div>',
      '<ol class="pfg-steps" data-pf-steps></ol>',
      '<div class="pfg-rail-foot"><a class="pfg-cta" data-pf-cta href="/pricing">Get started</a>',
      '<p>It lands in Pages and Campaigns just as you see it here. Change the styling on the canvas.</p></div>',
      '</aside>',
      '<div class="pfg-stage">',
      '<div class="pfg-toolbar">',
      '<div class="pfg-toolbar-title"><strong data-pf-page-name></strong><span data-pf-page-meta></span></div>',
      '<div class="pfg-toolbar-actions">',
      '<div class="pfg-step-nav"><button type="button" data-pf-step="-1" aria-label="Previous step">&larr;</button><button type="button" data-pf-step="1" aria-label="Next step">&rarr;</button></div>',
      '<div class="pfg-devices" role="group" aria-label="Preview width">',
      '<button type="button" data-pf-device="desktop" class="is-active">Desktop</button><button type="button" data-pf-device="tablet">Tablet</button><button type="button" data-pf-device="mobile">Mobile</button>',
      '</div>',
      '<a class="pfg-open-tab" data-pf-newtab target="_blank" rel="noopener">Full page</a>',
      '<button type="button" class="pfg-x" data-pf-close aria-label="Close preview">&times;</button>',
      '</div></div>',
      '<div class="pfg-viewport"><div class="pfg-frame" data-pf-frame><span class="pfg-frame-status" data-pf-status>Loading page&hellip;</span></div></div>',
      '</div></div></div>',
    ].join("");
    modal = wrapper.firstElementChild;
    document.body.appendChild(modal);
    modal.addEventListener("click", function (event) {
      if (event.target === modal || event.target.closest("[data-pf-close]")) return closeModal();
      var step = event.target.closest("[data-pf-page]");
      if (step) return showPage(step.getAttribute("data-pf-page"));
      var move = event.target.closest("[data-pf-step]");
      if (move) return stepBy(Number(move.getAttribute("data-pf-step")));
      var device = event.target.closest("[data-pf-device]");
      if (device) return setDevice(device.getAttribute("data-pf-device"));
    });
    return modal;
  }

  function openModal(gallery, templateId) {
    var template = gallery.catalog && gallery.catalog.templates.filter(function (t) { return t.id === templateId; })[0];
    if (!template) return;
    ensureModal();
    var catalog = gallery.catalog;
    var funnel = template.kind === "funnel";
    var home = homePage(template);
    modalState = { gallery: gallery, template: template, pageId: home ? home.id : null, device: modalState ? modalState.device : "desktop", returnFocus: document.activeElement };
    modal.querySelector("[data-pf-name]").textContent = template.name;
    modal.querySelector("[data-pf-desc]").textContent = template.description;
    modal.querySelector("[data-pf-chips]").innerHTML = [
      '<span class="is-kind">' + (funnel ? "Funnel · " + template.pages.length + " steps" : "Landing page") + "</span>",
      catalog.goalLabels.get(template.goal) ? "<span>" + escapeHtml(catalog.goalLabels.get(template.goal)) + "</span>" : "",
    ].concat((template.industries || []).slice(0, 2).map(function (id) {
      return catalog.industryLabels.get(id) ? "<span>" + escapeHtml(catalog.industryLabels.get(id)) + "</span>" : "";
    })).join("");
    modal.querySelector("[data-pf-colors]").innerHTML = swatches(template);
    modal.querySelector("[data-pf-steps-title]").textContent = funnel ? "Every step in this funnel" : "Page";
    modal.querySelector("[data-pf-steps]").innerHTML = template.pages.map(function (page, index) {
      return '<li><button type="button" data-pf-page="' + escapeHtml(page.id) + '"><b>' + (index + 1) + '</b><span><strong>' + escapeHtml(page.name) + '</strong><em>' + escapeHtml(String(page.pageType || "").replace(/-/g, " ")) + "</em></span></button></li>";
    }).join("");
    var cta = modal.querySelector("[data-pf-cta]");
    cta.href = gallery.ctaHref;
    cta.textContent = gallery.ctaLabel;
    modal.querySelector(".pfg-step-nav").hidden = template.pages.length < 2;
    modal.hidden = false;
    document.documentElement.classList.add("pfg-lock");
    setHash("pf=" + template.id);
    setDevice(modalState.device);
    showPage(modalState.pageId);
    window.setTimeout(function () {
      var first = modal.querySelector(".pfg-back");
      if (first) first.focus();
    }, 0);
  }

  function showPage(pageId) {
    if (!modalState) return;
    var template = modalState.template;
    var pages = template.pages;
    var index = Math.max(0, pages.map(function (page) { return page.id; }).indexOf(pageId));
    var page = pages[index];
    if (!page) return;
    modalState.pageId = page.id;
    modal.querySelectorAll("[data-pf-page]").forEach(function (button) {
      var active = button.getAttribute("data-pf-page") === page.id;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-current", active ? "step" : "false");
    });
    modal.querySelector("[data-pf-page-name]").textContent = page.name;
    modal.querySelector("[data-pf-page-meta]").textContent = pages.length > 1 ? "Step " + (index + 1) + " of " + pages.length : pageTypeLabel(page);
    modal.querySelector('[data-pf-step="-1"]').disabled = index === 0;
    modal.querySelector('[data-pf-step="1"]').disabled = index === pages.length - 1;
    var url = previewUrl(modalState.gallery.api, template.id, page.id);
    modal.querySelector("[data-pf-newtab]").href = url;
    var frameBox = modal.querySelector("[data-pf-frame]");
    var status = modal.querySelector("[data-pf-status]");
    var old = frameBox.querySelector("iframe");
    if (old) old.remove();
    status.hidden = false;
    var frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "");
    frame.title = template.name + " - " + page.name;
    frame.addEventListener("load", function () { status.hidden = true; }, { once: true });
    frameBox.appendChild(frame);
    loadPreview(frame, url);
  }

  function stepBy(delta) {
    if (!modalState) return;
    var ids = modalState.template.pages.map(function (page) { return page.id; });
    var next = ids[ids.indexOf(modalState.pageId) + delta];
    if (next) showPage(next);
  }

  function setDevice(device) {
    if (!modalState) return;
    modalState.device = device || "desktop";
    modal.querySelector("[data-pf-frame]").setAttribute("data-device", modalState.device);
    modal.querySelectorAll("[data-pf-device]").forEach(function (button) {
      var active = button.getAttribute("data-pf-device") === modalState.device;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    var frame = modal.querySelector("[data-pf-frame] iframe");
    if (frame) frame.remove();
    document.documentElement.classList.remove("pfg-lock");
    if (/^#pf=/.test(location.hash)) setHash(modalState && modalState.gallery.tabHash ? modalState.gallery.tabHash : "");
    var focus = modalState && modalState.returnFocus;
    if (focus && focus.focus) focus.focus();
  }

  function setHash(hash) {
    try {
      history.replaceState(null, "", location.pathname + location.search + (hash ? "#" + hash : ""));
    } catch (error) {
      // Some embedded contexts refuse history changes; the gallery works without it.
    }
  }

  document.addEventListener("keydown", function (event) {
    if (!modal || modal.hidden) return;
    if (event.key === "Escape") closeModal();
    else if (event.key === "ArrowRight" && !/input|select|textarea/i.test(event.target.tagName)) stepBy(1);
    else if (event.key === "ArrowLeft" && !/input|select|textarea/i.test(event.target.tagName)) stepBy(-1);
  });

  // ---------- Tabs: Website Templates / Agency Grade Websites / Funnels / Landing Pages ----------

  var TAB_HASHES = { websites: "website-templates", "agency-grade": "agency-grade-websites", funnel: "funnels", landing: "landing-pages" };

  function setupTabs(root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-pf-tab]"));
    if (!tabs.length) return;
    var scope = root.closest("[data-pf-tab-scope]") || root.parentElement;
    function select(name, fromHash) {
      tabs.forEach(function (tab) {
        var active = tab.getAttribute("data-pf-tab") === name;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.tabIndex = active ? 0 : -1;
      });
      var targetPanel = name === "funnel" || name === "landing" ? "funnels" : name;
      scope.querySelectorAll("[data-pf-panel]").forEach(function (panel) {
        var panelName = panel.getAttribute("data-pf-panel");
        panel.hidden = panelName !== targetPanel;
      });
      if (name === "funnel" || name === "landing") {
        scope.querySelectorAll("[data-premium-funnels]").forEach(function (node) {
          if (node._pfGallery) {
            node._pfGallery.setKind(name);
            node._pfGallery.tabHash = TAB_HASHES[name];
          }
        });
      }
      if (typeof CustomEvent === "function") {
        scope.dispatchEvent(new CustomEvent("pf-tab-change", { detail: { tab: name } }));
      }
      if (!fromHash && root.hasAttribute("data-pf-tabs-hash") && TAB_HASHES[name]) setHash(TAB_HASHES[name]);
    }
    root.addEventListener("click", function (event) {
      var tab = event.target.closest("[data-pf-tab]");
      if (tab) select(tab.getAttribute("data-pf-tab"));
    });
    root.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      var index = tabs.indexOf(document.activeElement);
      if (index < 0) return;
      var next = tabs[(index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      select(next.getAttribute("data-pf-tab"));
    });
    root._pfSelect = select;
  }

  function applyHash() {
    var hash = (location.hash || "").replace(/^#/, "");
    var tabName = null;
    Object.keys(TAB_HASHES).forEach(function (name) { if (TAB_HASHES[name] === hash) tabName = name; });
    var openId = /^pf=/.test(hash) ? decodeURIComponent(hash.slice(3)) : null;
    var tabRoot = document.querySelector("[data-pf-tabs][data-pf-tabs-hash]");
    if (tabRoot && tabRoot._pfSelect && (tabName || openId)) {
      tabRoot._pfSelect(tabName || "funnel", true);
      if (tabName) (tabRoot.closest("[data-pf-tab-scope]") || tabRoot).scrollIntoView({ block: "start" });
    }
    if (openId && mounted[0]) {
      var gallery = mounted[0];
      loadCatalog(gallery.api).then(function () {
        var wait = function () { gallery.catalog ? openModal(gallery, openId) : window.setTimeout(wait, 50); };
        wait();
      });
    }
  }

  function mount(element, options) {
    if (element._pfGallery) return element._pfGallery;
    var gallery = new Gallery(element, options || {});
    element._pfGallery = gallery;
    mounted.push(gallery);
    return gallery;
  }

  function mountAll() {
    document.querySelectorAll("[data-premium-funnels]").forEach(function (element) {
      mount(element, {
        api: element.getAttribute("data-pf-api") || "",
        layout: element.getAttribute("data-pf-layout") || "full",
        kind: element.getAttribute("data-pf-kind") || "all",
        limit: element.getAttribute("data-pf-limit"),
        moreHref: element.getAttribute("data-pf-more-href") || "",
        ctaHref: element.getAttribute("data-pf-cta-href") || "",
        ctaLabel: element.getAttribute("data-pf-cta-label") || "",
      });
    });
    document.querySelectorAll("[data-pf-tabs]").forEach(setupTabs);
    var countApi = document.querySelector("[data-pf-count]") && !mounted.length ? "" : null;
    if (countApi !== null) loadCatalog(countApi).then(fillCounts).catch(function () {});
    applyHash();
  }

  window.PremiumFunnelsGallery = { mount: mount };
  window.addEventListener("hashchange", applyHash);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll);
  else mountAll();
})();
