/* Premium website templates for The CRM Platform: reads Campaigns' public, CORS-open
   catalog and renders lazy-loaded live scaled previews from Pages's public
   template showcase endpoint. */
(function () {
  var API = "https://app.example.com";
  var LIST_ENDPOINT = API + "/api/brand-kits/public-design-md-library";
  var DETAIL_ENDPOINT = API + "/api/brand-kits/public-design-md-library/";
  var PREVIEW_ENDPOINT = "https://app.example.com/api/public/template-showcase/websites/";
  var DESKTOP_WIDTH = 1280;
  var PREVIEW_RETRIES = [600, 1600];
  var packsPromise = null;
  var packs = [];
  var details = new Map();
  var previewHtmlCache = new Map();
  var previewQueue = [];
  var previewsRunning = 0;
  var resizeObserver = null;
  var lazyObserver = null;
  var selectedId = null;
  var selectedDetail = null;
  var activePageId = null;
  var activeDevice = "desktop";
  var railQuery = "";
  var railCategory = "all";
  var modal = null;
  var fullOverlay = null;
  var previewVersion = 0;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getPacks() {
    if (!packsPromise) {
      packsPromise = fetch(LIST_ENDPOINT, { credentials: "omit" })
        .then(function (response) {
          if (!response.ok) throw new Error("Template catalog request failed");
          return response.json();
        })
        .then(function (data) {
          packs = Array.isArray(data) ? data : [];
          return packs;
        });
    }
    return packsPromise;
  }

  function colorValues(pack) {
    var colors = pack && pack.colors ? pack.colors : {};
    return [colors.primary, colors.secondary, colors.accent, colors.background, colors.foreground]
      .filter(Boolean)
      .slice(0, 5);
  }

  function humanizeCategory(value) {
    return String(value || "Template")
      .split("-")
      .filter(Boolean)
      .map(function (part) { return part.charAt(0).toUpperCase() + part.slice(1); })
      .join(" ");
  }

  function categoryLabel(pack) {
    return pack.categoryLabel || humanizeCategory(pack.category);
  }

  function categoryOptions(catalog) {
    var categories = new Map();
    catalog.forEach(function (pack) {
      if (!pack.category) return;
      var existing = categories.get(pack.category);
      if (existing) {
        existing.count += 1;
        return;
      }
      categories.set(pack.category, {
        id: pack.category,
        label: categoryLabel(pack),
        order: Number.isFinite(Number(pack.categoryOrder)) ? Number(pack.categoryOrder) : 999,
        count: 1,
      });
    });
    return Array.from(categories.values()).sort(function (a, b) {
      return a.order - b.order || a.label.localeCompare(b.label);
    });
  }

  function categorySelectOptions(catalog) {
    return ['<option value="all">All categories (' + catalog.length + ")</option>"]
      .concat(categoryOptions(catalog).map(function (category) {
        return '<option value="' + escapeHtml(category.id) + '">' + escapeHtml(category.label) + " (" + category.count + ")</option>";
      }))
      .join("");
  }

  function previewUrl(idOrSlug) {
    return PREVIEW_ENDPOINT + encodeURIComponent(idOrSlug) + "/preview";
  }

  function fetchPreviewHtml(id, attempt) {
    if (previewHtmlCache.has(id)) return Promise.resolve(previewHtmlCache.get(id));
    var url = previewUrl(id);
    return fetch(url, { credentials: "omit" })
      .then(function (response) {
        if (!response.ok) throw new Error(String(response.status));
        return response.text();
      })
      .then(function (html) {
        previewHtmlCache.set(id, html);
        return html;
      })
      .catch(function (err) {
        if (attempt < PREVIEW_RETRIES.length) {
          return new Promise(function (resolve) {
            window.setTimeout(function () {
              resolve(fetchPreviewHtml(id, attempt + 1));
            }, PREVIEW_RETRIES[attempt]);
          });
        }
        throw err;
      });
  }

  function queueThumbLoad(frame, id) {
    if (previewHtmlCache.has(id)) {
      applyPreviewToFrame(frame, id, previewHtmlCache.get(id));
      return;
    }
    previewQueue.push({ frame: frame, id: id });
    pumpPreviewQueue();
  }

  function pumpPreviewQueue() {
    while (previewsRunning < 4 && previewQueue.length) {
      var job = previewQueue.shift();
      if (!job.frame.isConnected) continue;
      previewsRunning += 1;
      (function (current) {
        fetchPreviewHtml(current.id, 0)
          .then(function (html) {
            if (current.frame.isConnected) applyPreviewToFrame(current.frame, current.id, html);
          })
          .catch(function () {
            if (current.frame.isConnected) {
              var box = current.frame.closest("[data-pw-thumb]");
              if (box) box.classList.add("is-fallback");
            }
          })
          .finally(function () {
            previewsRunning -= 1;
            pumpPreviewQueue();
          });
      })(job);
    }
  }

  function applyPreviewToFrame(frame, id, html) {
    var crossSite = false;
    try { crossSite = new URL(previewUrl(id), location.href).origin !== location.origin; } catch (error) {}
    if (crossSite && "srcdoc" in frame) {
      frame.srcdoc = html;
    } else {
      frame.src = previewUrl(id);
    }
  }

  function scaleThumb(box) {
    var frame = box.querySelector("iframe");
    if (!frame || !box.clientWidth || !box.clientHeight) return;
    var scale = box.clientWidth / DESKTOP_WIDTH;
    frame.style.width = DESKTOP_WIDTH + "px";
    frame.style.height = Math.ceil(box.clientHeight / scale) + "px";
    frame.style.transform = "scale(" + scale + ")";
  }

  function observeThumb(box) {
    if (!resizeObserver && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(function (entries) {
        entries.forEach(function (entry) { scaleThumb(entry.target); });
      });
    }
    if (resizeObserver) resizeObserver.observe(box);
    scaleThumb(box);
  }

  function watchThumb(box) {
    var frame = box.querySelector("iframe[data-pw-src-id]");
    if (!frame) return;
    if (typeof IntersectionObserver === "undefined") {
      var directId = frame.getAttribute("data-pw-src-id");
      frame.removeAttribute("data-pw-src-id");
      queueThumbLoad(frame, directId);
      return;
    }
    if (!lazyObserver) {
      lazyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var target = entry.target.querySelector("iframe[data-pw-src-id]");
          if (target) {
            var id = target.getAttribute("data-pw-src-id");
            target.removeAttribute("data-pw-src-id");
            queueThumbLoad(target, id);
          }
          lazyObserver.unobserve(entry.target);
        });
      }, { rootMargin: "320px 0px" });
    }
    lazyObserver.observe(box);
  }

  function templateCard(pack) {
    var bg = (pack.colors && pack.colors.background) || "#ebe8f7";
    var fg = (pack.colors && pack.colors.foreground) || "#111827";
    var accent = (pack.colors && (pack.colors.primary || pack.colors.accent)) || "#7b61ff";
    var previewKey = pack.slug || pack.id;
    return [
      '<article class="template-card">',
      '<button type="button" class="template-card-image pw-card-preview" data-template-preview="', escapeHtml(pack.id), '" aria-label="Preview ', escapeHtml(pack.name), '">',
      '<span class="pw-thumb" data-pw-thumb style="background:', escapeHtml(bg), ';color:', escapeHtml(fg), '">',
      '<span class="pw-thumb-placeholder" aria-hidden="true">',
      '<span class="pw-thumb-dot" style="background:', escapeHtml(accent), '"></span>',
      '<strong>', escapeHtml(pack.name), '</strong>',
      '</span>',
      pack.thumbnail
        ? '<img class="pw-thumb-fallback" src="' + escapeHtml(pack.thumbnail) + '" alt="' + escapeHtml(pack.name) + ' website template preview" width="640" height="420" loading="lazy" decoding="async">'
        : "",
      '<iframe data-pw-src-id="', escapeHtml(previewKey), '" title="" aria-hidden="true" tabindex="-1" sandbox="" scrolling="no"></iframe>',
      '</span>',
      '<span class="template-card-premium">Premium</span></button>',
      '<div class="template-card-body"><span class="template-card-category">', escapeHtml(categoryLabel(pack)), '</span><h3>', escapeHtml(pack.name), '</h3><p>', escapeHtml(pack.description), '</p>',
      '<div class="template-swatches" aria-hidden="true">',
      colorValues(pack).map(function (color) { return '<i style="background:' + escapeHtml(color) + '"></i>'; }).join(""),
      '</div><button type="button" class="template-preview-button" data-template-preview="', escapeHtml(pack.id), '">Preview Template</button></div>',
      '</article>',
    ].join("");
  }

  function renderGalleries() {
    var galleries = Array.prototype.slice.call(document.querySelectorAll("[data-template-gallery]"));
    if (!galleries.length) return;
    getPacks().then(function (catalog) {
      galleries.forEach(function (gallery) {
        var limit = Number(gallery.getAttribute("data-template-limit") || 8);
        var activeCategory = "all";
        var categories = categoryOptions(catalog);
        var controls = document.createElement("div");
        controls.className = "template-category-panel";
        controls.setAttribute("data-template-gallery-filters", "");
        controls.innerHTML = [
          '<div class="template-category-intro"><div><span class="template-category-kicker">Explore the complete collection</span>',
          '<strong>Browse ', catalog.length, ' templates by category</strong></div>',
          '<span class="template-category-summary" data-template-gallery-summary></span></div>',
          '<div class="template-category-controls"><div class="template-category-pills" role="group" aria-label="Filter templates by category">',
          '<button type="button" class="is-active" data-template-gallery-category="all" aria-pressed="true">All <span>', catalog.length, "</span></button>",
          categories.map(function (category) {
            return '<button type="button" data-template-gallery-category="' + escapeHtml(category.id) + '" aria-pressed="false">' + escapeHtml(category.label) + " <span>" + category.count + "</span></button>";
          }).join(""),
          '</div><label class="template-category-select"><span>Category</span><select data-template-gallery-select aria-label="Filter templates by category">',
          categorySelectOptions(catalog),
          "</select></label></div>",
        ].join("");
        gallery.before(controls);

        function renderGallery() {
          var filtered = activeCategory === "all" ? catalog : catalog.filter(function (pack) { return pack.category === activeCategory; });
          var visible = filtered.slice(0, limit);
          gallery.innerHTML = visible.length
            ? visible.map(templateCard).join("")
            : '<div class="template-gallery-empty">No templates are available in this category yet.</div>';
          gallery.querySelectorAll("[data-pw-thumb]").forEach(function (box) {
            var frame = box.querySelector("iframe");
            if (frame) {
              frame.addEventListener("load", function () {
                if (frame.srcdoc || frame.getAttribute("src")) box.classList.add("is-loaded");
              });
            }
            observeThumb(box);
            watchThumb(box);
          });
          controls.querySelector("[data-template-gallery-summary]").textContent =
            "Showing " + visible.length + (visible.length === filtered.length ? "" : " of " + filtered.length);
        }

        function selectGalleryCategory(value) {
          activeCategory = value || "all";
          controls.querySelectorAll("[data-template-gallery-category]").forEach(function (button) {
            var isActive = button.getAttribute("data-template-gallery-category") === activeCategory;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", isActive ? "true" : "false");
          });
          controls.querySelector("[data-template-gallery-select]").value = activeCategory;
          renderGallery();
        }

        controls.addEventListener("click", function (event) {
          var button = event.target.closest("[data-template-gallery-category]");
          if (button) selectGalleryCategory(button.getAttribute("data-template-gallery-category"));
        });
        controls.querySelector("[data-template-gallery-select]").addEventListener("change", function (event) {
          selectGalleryCategory(event.target.value);
        });

        var scope = gallery.closest("[data-pf-tab-scope]");
        if (scope) {
          scope.addEventListener("pf-tab-change", function (event) {
            if (event.detail && event.detail.tab === "websites") {
              window.requestAnimationFrame(function () {
                gallery.querySelectorAll("[data-pw-thumb]").forEach(function (box) {
                  scaleThumb(box);
                  watchThumb(box);
                });
              });
            }
          });
        }

        renderGallery();
      });
    }).catch(function () {
      galleries.forEach(function (gallery) {
        gallery.innerHTML = '<div class="template-gallery-error">The template gallery could not load. Please refresh the page.</div>';
      });
    });
  }

  function ensureModal() {
    if (modal) return modal;
    var wrapper = document.createElement("div");
    wrapper.innerHTML = [
      '<div class="template-browser-modal" data-template-modal role="dialog" aria-modal="true" aria-label="Campaign template browser">',
      '<div class="template-browser-shell">',
      '<button type="button" class="template-browser-close" data-template-close aria-label="Close template browser">&times;</button>',
      '<aside class="template-browser-rail"><div class="template-browser-rail-head"><strong>Campaign Templates</strong>',
      '<input class="template-browser-search" data-template-search type="search" placeholder="Search templates..." aria-label="Search templates">',
      '<label class="template-browser-category"><span>Category</span><select data-template-category aria-label="Filter templates by category"><option value="all">All categories</option></select></label>',
      '<div class="template-browser-rail-summary" data-template-rail-summary></div></div>',
      '<div class="template-browser-rail-list" data-template-rail></div></aside>',
      '<section class="template-browser-stage"><div class="template-browser-toolbar">',
      '<div class="template-browser-title-row"><div class="template-browser-name"><h2 data-template-name>Choose a template</h2><p data-template-description></p>',
      '<div class="template-browser-badges"><span>Premium</span><span data-template-page-count>Preview</span></div></div>',
      '<div class="template-browser-actions"><div class="template-device-switcher" aria-label="Preview width">',
      '<button type="button" class="template-device-button is-active" data-template-device="desktop">Desktop</button>',
      '<button type="button" class="template-device-button" data-template-device="tablet">Tablet</button>',
      '<button type="button" class="template-device-button" data-template-device="mobile">Mobile</button></div>',
      '<button type="button" class="template-full-button" data-template-full>Full</button></div></div>',
      '<div class="template-page-tabs" data-template-pages></div></div>',
      '<div class="template-preview-stage"><div class="template-preview-frame" data-template-frame>',
      '<div class="template-preview-status" data-template-status>Selecting template...</div>',
      '<iframe data-template-iframe sandbox="" title="Campaign template preview" hidden></iframe>',
      '</div></div></section></div></div>',
      '<div class="template-full-overlay" data-template-full-overlay><button type="button" class="template-full-close" data-template-full-close>Close Full Preview</button>',
      '<iframe data-template-full-iframe sandbox="" title="Full website template preview"></iframe></div>',
    ].join("");
    modal = wrapper.firstElementChild;
    fullOverlay = wrapper.lastElementChild;
    document.body.appendChild(modal);
    document.body.appendChild(fullOverlay);

    modal.querySelector("[data-template-close]").addEventListener("click", closeModal);
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal();
    });
    modal.querySelector("[data-template-search]").addEventListener("input", function (event) {
      railQuery = event.target.value || "";
      renderRail();
    });
    modal.querySelector("[data-template-category]").addEventListener("change", function (event) {
      railCategory = event.target.value || "all";
      renderRail();
    });
    modal.querySelector("[data-template-rail]").addEventListener("click", function (event) {
      var button = event.target.closest("[data-template-rail-id]");
      if (button) selectTemplate(button.getAttribute("data-template-rail-id"));
    });
    modal.querySelector("[data-template-pages]").addEventListener("click", function (event) {
      var button = event.target.closest("[data-template-page-id]");
      if (!button) return;
      activePageId = button.getAttribute("data-template-page-id");
      renderPageTabs();
      renderPreview();
    });
    modal.querySelectorAll("[data-template-device]").forEach(function (button) {
      button.addEventListener("click", function () {
        activeDevice = button.getAttribute("data-template-device") || "desktop";
        renderDevice();
      });
    });
    modal.querySelector("[data-template-full]").addEventListener("click", openFullPreview);
    fullOverlay.querySelector("[data-template-full-close]").addEventListener("click", closeFullPreview);
    return modal;
  }

  function filteredPacks() {
    var query = railQuery.trim().toLowerCase();
    return packs.filter(function (pack) {
      if (railCategory !== "all" && pack.category !== railCategory) return false;
      if (!query) return true;
      return [pack.name, pack.description, categoryLabel(pack), (pack.tags || []).join(" ")].join(" ").toLowerCase().includes(query);
    });
  }

  function renderRail() {
    if (!modal) return;
    var rail = modal.querySelector("[data-template-rail]");
    var filtered = filteredPacks();
    rail.innerHTML = filtered.map(function (pack) {
      return [
        '<button type="button" class="template-rail-item', pack.id === selectedId ? ' is-selected' : '', '" data-template-rail-id="', escapeHtml(pack.id), '">',
        '<img src="', escapeHtml(pack.thumbnail), '" alt="" width="640" height="420" loading="lazy" decoding="async"><span class="template-rail-copy"><em>', escapeHtml(categoryLabel(pack)), '</em><b>', escapeHtml(pack.name), '</b><span>', escapeHtml(pack.description), '</span></span></button>',
      ].join("");
    }).join("") || '<div class="template-rail-empty">No templates match these filters.</div>';
    modal.querySelector("[data-template-rail-summary]").textContent = filtered.length + (filtered.length === 1 ? " template" : " templates") + " shown";
    var selected = rail.querySelector(".is-selected");
    if (selected) selected.scrollIntoView({ block: "nearest" });
  }

  function detailFor(id) {
    if (details.has(id)) return Promise.resolve(details.get(id));
    return fetch(DETAIL_ENDPOINT + encodeURIComponent(id), { credentials: "omit" })
      .then(function (response) {
        if (!response.ok) throw new Error("Template preview request failed");
        return response.json();
      })
      .then(function (detail) {
        details.set(id, detail);
        return detail;
      });
  }

  function selectTemplate(id) {
    selectedId = id;
    selectedDetail = null;
    activePageId = null;
    renderRail();
    var pack = packs.find(function (item) { return item.id === id; });
    modal.querySelector("[data-template-name]").textContent = pack ? pack.name : "Loading template...";
    modal.querySelector("[data-template-description]").textContent = pack ? pack.description : "";
    modal.querySelector("[data-template-page-count]").textContent = "Loading pages";
    modal.querySelector("[data-template-pages]").innerHTML = "";
    setStatus("Loading website preview...");
    detailFor(id).then(function (detail) {
      if (selectedId !== id) return;
      selectedDetail = detail;
      var pages = detail.pages || [];
      var home = pages.find(function (page) { return page.isHomePage === true || page.isHomePage === "true"; });
      activePageId = (home || pages[0] || {}).id || null;
      modal.querySelector("[data-template-name]").textContent = detail.name || "Campaign template";
      modal.querySelector("[data-template-description]").textContent = detail.description || "";
      modal.querySelector("[data-template-page-count]").textContent = pages.length + (pages.length === 1 ? " page" : " pages");
      renderPageTabs();
      renderPreview();
    }).catch(function () {
      if (selectedId === id) setStatus("This template preview could not load.");
    });
  }

  function activePage() {
    var pages = selectedDetail && Array.isArray(selectedDetail.pages) ? selectedDetail.pages : [];
    return pages.find(function (page) { return page.id === activePageId; }) || pages[0] || null;
  }

  function buildSrcDoc(page) {
    return [
      "<!DOCTYPE html><html><head><meta charset=\"utf-8\">",
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      "<style>body{margin:0}", page.cssContent || "", "</style></head><body>",
      page.htmlContent || "", "</body></html>",
    ].join("");
  }

  function renderPageTabs() {
    if (!modal || !selectedDetail) return;
    var pages = selectedDetail.pages || [];
    modal.querySelector("[data-template-pages]").innerHTML = pages.map(function (page) {
      return '<button type="button" class="template-page-tab' + (page.id === activePageId ? ' is-active' : '') + '" data-template-page-id="' + escapeHtml(page.id) + '">' + escapeHtml(page.name) + "</button>";
    }).join("");
  }

  function setStatus(message) {
    if (!modal) return;
    previewVersion += 1;
    var iframe = modal.querySelector("[data-template-iframe]");
    iframe.hidden = true;
    var status = modal.querySelector("[data-template-status]");
    status.hidden = false;
    status.textContent = message;
  }

  function renderPreview() {
    var page = activePage();
    if (!page) return setStatus("A live preview is not available for this template yet.");
    var previousIframe = modal.querySelector("[data-template-iframe]");
    var status = modal.querySelector("[data-template-status]");
    var iframe = document.createElement("iframe");
    var version = ++previewVersion;
    iframe.setAttribute("data-template-iframe", "");
    iframe.setAttribute("sandbox", "");
    iframe.title = "Preview: " + (page.name || (selectedDetail && selectedDetail.name) || "template");
    iframe.hidden = true;
    iframe.addEventListener("load", function () {
      if (version !== previewVersion || !iframe.isConnected) return;
      iframe.hidden = false;
      status.hidden = true;
    }, { once: true });
    status.textContent = "Loading website preview...";
    status.hidden = false;
    previousIframe.replaceWith(iframe);
    iframe.srcdoc = buildSrcDoc(page);
    renderDevice();
  }

  function renderDevice() {
    if (!modal) return;
    var widths = { desktop: "100%", tablet: "768px", mobile: "390px" };
    modal.querySelector("[data-template-frame]").style.width = widths[activeDevice] || "100%";
    modal.querySelectorAll("[data-template-device]").forEach(function (button) {
      button.classList.toggle("is-active", button.getAttribute("data-template-device") === activeDevice);
    });
  }

  function openModal(id) {
    ensureModal();
    getPacks().then(function () {
      var firstId = id || (packs[0] && packs[0].id);
      if (!firstId) return;
      railQuery = "";
      railCategory = "all";
      modal.querySelector("[data-template-search]").value = "";
      modal.querySelector("[data-template-category]").innerHTML = categorySelectOptions(packs);
      modal.querySelector("[data-template-category]").value = "all";
      modal.classList.add("is-open");
      document.body.classList.add("template-browser-open");
      renderRail();
      selectTemplate(firstId);
      window.setTimeout(function () { modal.querySelector("[data-template-close]").focus(); }, 0);
    });
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("template-browser-open");
    closeFullPreview();
  }

  function openFullPreview() {
    var page = activePage();
    if (!page || !fullOverlay) return;
    fullOverlay.querySelector("[data-template-full-iframe]").srcdoc = buildSrcDoc(page);
    fullOverlay.classList.add("is-open");
  }

  function closeFullPreview() {
    if (!fullOverlay) return;
    fullOverlay.classList.remove("is-open");
    fullOverlay.querySelector("[data-template-full-iframe]").srcdoc = "";
  }

  document.addEventListener("click", function (event) {
    var preview = event.target.closest("[data-template-preview]");
    if (preview) {
      event.preventDefault();
      openModal(preview.getAttribute("data-template-preview"));
      return;
    }
    var open = event.target.closest("[data-open-template-browser]");
    if (open) {
      event.preventDefault();
      openModal(open.getAttribute("data-template-id"));
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (fullOverlay && fullOverlay.classList.contains("is-open")) closeFullPreview();
    else if (modal && modal.classList.contains("is-open")) closeModal();
  });

  function mount() {
    renderGalleries();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
