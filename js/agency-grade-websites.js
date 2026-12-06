/* Agency Grade Websites public gallery + live animated preview browser for The CRM Platform.
   Reads live from Pages's CORS-open public API:
     GET https://app.example.com/api/public/agency-grade-websites
     GET https://app.example.com/api/public/agency-grade-websites/:id/preview
   Zero template HTML/CSS/JS is duplicated in this repository. */
(function () {
  "use strict";

  var API = "https://app.example.com";
  var LIST_ENDPOINT = API + "/api/public/agency-grade-websites";
  var DESKTOP_WIDTH = 1280;
  var PREVIEW_RETRIES = [600, 1600];

  var catalogPromise = null;
  var catalogData = null;
  var previewHtmlCache = new Map();
  var previewQueue = [];
  var previewsRunning = 0;

  var selectedId = null;
  var activeDevice = "desktop";
  var railQuery = "";
  var railCategory = "all";
  var railStyle = "all";
  var modal = null;
  var fullOverlay = null;
  var previewVersion = 0;
  var returnFocus = null;
  var resizeObserver = null;
  var lazyObserver = null;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalize(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  function previewUrl(id) {
    return LIST_ENDPOINT + "/" + encodeURIComponent(id) + "/preview";
  }

  function styleKey(website) {
    return normalize(website.styleLabel || website.style || "");
  }

  function getCatalog() {
    if (!catalogPromise) {
      catalogPromise = fetch(LIST_ENDPOINT, { credentials: "omit" })
        .then(function (response) {
          if (!response.ok) throw new Error("Agency Grade Websites catalog request failed");
          return response.json();
        })
        .then(function (data) {
          var websites = Array.isArray(data && data.websites) ? data.websites : [];
          websites.sort(function (a, b) {
            return (Number(a.order) || 9999) - (Number(b.order) || 9999);
          });
          websites.forEach(function (site) {
            site._styleKey = styleKey(site);
            site._haystack = normalize([
              site.name,
              site.subtitle,
              site.description,
              site.categoryLabel || site.category,
              site.styleLabel || site.style,
              (site.tags || []).join(" "),
              site.typography && site.typography.headingFont,
              site.typography && site.typography.bodyFont,
            ].join(" "));
          });
          catalogData = {
            websites: websites,
            categories: buildCategoryOptions(websites, data && data.categories),
            styles: buildStyleOptions(websites, data && data.styles),
          };
          fillCounts(websites.length);
          return catalogData;
        });
    }
    return catalogPromise;
  }

  function buildCategoryOptions(websites, apiCategories) {
    var labelMap = new Map();
    (Array.isArray(apiCategories) ? apiCategories : []).forEach(function (cat) {
      if (cat && cat.id) labelMap.set(cat.id, cat.label || cat.id);
    });
    var counts = new Map();
    websites.forEach(function (site) {
      if (!site.category) return;
      var existing = counts.get(site.category);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(site.category, {
          id: site.category,
          label: site.categoryLabel || labelMap.get(site.category) || site.category,
          count: 1,
        });
      }
    });
    return Array.from(counts.values()).sort(function (a, b) {
      return a.label.localeCompare(b.label);
    });
  }

  // Deduplicate styles by normalized label (e.g. "3d-and-webgl" and "3d-webgl" share "3D & WebGL").
  function buildStyleOptions(websites, apiStyles) {
    var labelMap = new Map();
    (Array.isArray(apiStyles) ? apiStyles : []).forEach(function (st) {
      if (st && st.id) labelMap.set(st.id, st.label || st.id);
    });
    var counts = new Map();
    websites.forEach(function (site) {
      var label = site.styleLabel || labelMap.get(site.style) || site.style || "";
      var key = normalize(label);
      if (!key) return;
      var existing = counts.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(key, {
          id: key,
          label: label,
          count: 1,
        });
      }
    });
    return Array.from(counts.values()).sort(function (a, b) {
      return a.label.localeCompare(b.label);
    });
  }

  function fillCounts(count) {
    document.querySelectorAll("[data-ag-count]").forEach(function (node) {
      node.textContent = String(count);
    });
  }

  function swatchColors(site) {
    var colors = site && site.colors ? site.colors : {};
    if (Array.isArray(colors.swatches) && colors.swatches.length) {
      return colors.swatches
        .map(function (s) { return typeof s === "string" ? { hex: s, name: s } : s; })
        .filter(function (s) { return s && s.hex; })
        .slice(0, 5);
    }
    return [colors.background, colors.primary, colors.accent, colors.secondary, colors.foreground]
      .filter(Boolean)
      .slice(0, 5)
      .map(function (hex) { return { hex: hex, name: hex }; });
  }

  function swatchesHtml(site) {
    return swatchColors(site).map(function (swatch) {
      return '<i style="background:' + escapeHtml(swatch.hex) + '" title="' + escapeHtml(swatch.name || swatch.hex) + '"></i>';
    }).join("");
  }

  function filterWebsites(websites, filters) {
    var words = normalize(filters.search).split(/\s+/).filter(Boolean);
    return websites.filter(function (site) {
      if (filters.category && filters.category !== "all" && site.category !== filters.category) return false;
      if (filters.style && filters.style !== "all" && site._styleKey !== filters.style) return false;
      if (!words.length) return true;
      return words.every(function (word) { return site._haystack.indexOf(word) !== -1; });
    });
  }

  function categorySelectOptions(categories, total, current) {
    return ['<option value="all"' + (current === "all" ? " selected" : "") + ">All categories (" + total + ")</option>"]
      .concat(categories.map(function (cat) {
        return '<option value="' + escapeHtml(cat.id) + '"' + (current === cat.id ? " selected" : "") + ">" + escapeHtml(cat.label) + " (" + cat.count + ")</option>";
      }))
      .join("");
  }

  function styleSelectOptions(styles, total, current) {
    return ['<option value="all"' + (current === "all" ? " selected" : "") + ">All styles (" + total + ")</option>"]
      .concat(styles.map(function (st) {
        return '<option value="' + escapeHtml(st.id) + '"' + (current === st.id ? " selected" : "") + ">" + escapeHtml(st.label) + " (" + st.count + ")</option>";
      }))
      .join("");
  }

  // ---------- Cross-origin preview loader (srcdoc inside sandbox="allow-scripts allow-forms") ----------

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
              var box = current.frame.closest("[data-ag-thumb]");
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

  // ---------- Card thumbnail scaling & lazy observation ----------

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
    var frame = box.querySelector("iframe[data-ag-src-id]");
    if (!frame) return;
    if (typeof IntersectionObserver === "undefined") {
      var directId = frame.getAttribute("data-ag-src-id");
      frame.removeAttribute("data-ag-src-id");
      queueThumbLoad(frame, directId);
      return;
    }
    if (!lazyObserver) {
      lazyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var target = entry.target.querySelector("iframe[data-ag-src-id]");
          if (target) {
            var id = target.getAttribute("data-ag-src-id");
            target.removeAttribute("data-ag-src-id");
            queueThumbLoad(target, id);
          }
          lazyObserver.unobserve(entry.target);
        });
      }, { rootMargin: "320px 0px" });
    }
    lazyObserver.observe(box);
  }

  function cardHtml(site) {
    var bg = (site.colors && site.colors.background) || "#14141c";
    var fg = (site.colors && site.colors.foreground) || "#ffffff";
    var accent = (site.colors && site.colors.accent) || "#7b61ff";
    var meta = [site.categoryLabel || site.category, site.styleLabel || site.style].filter(Boolean).join(" · ");
    return [
      '<article class="template-card ag-card">',
      '<button type="button" class="template-card-image ag-card-preview" data-ag-preview="', escapeHtml(site.id), '" aria-label="Preview ', escapeHtml(site.name), '">',
      '<span class="ag-thumb" data-ag-thumb style="background:', escapeHtml(bg), ';color:', escapeHtml(fg), '">',
      '<span class="ag-thumb-placeholder" aria-hidden="true">',
      '<span class="ag-thumb-dot" style="background:', escapeHtml(accent), '"></span>',
      '<strong>', escapeHtml(site.name), '</strong>',
      '<small>', escapeHtml(site.subtitle || ""), '</small>',
      '</span>',
      '<iframe data-ag-src-id="', escapeHtml(site.id), '" title="" aria-hidden="true" tabindex="-1" sandbox="allow-scripts allow-forms" scrolling="no"></iframe>',
      '</span>',
      '<span class="template-card-premium ag-card-badge">', escapeHtml(site.styleLabel || "Agency Grade"), '</span>',
      '</button>',
      '<div class="template-card-body">',
      '<span class="template-card-category">', escapeHtml(meta), '</span>',
      '<h3>', escapeHtml(site.name), '</h3>',
      '<p>', escapeHtml(site.subtitle ? site.subtitle + " — " + (site.description || "") : (site.description || "")), '</p>',
      '<div class="template-swatches" aria-hidden="true">', swatchesHtml(site), '</div>',
      '<button type="button" class="template-preview-button" data-ag-preview="', escapeHtml(site.id), '">Live Preview</button>',
      '</div>',
      '</article>',
    ].join("");
  }

  // ---------- Gallery mounting ----------

  function renderGalleries() {
    var galleries = Array.prototype.slice.call(document.querySelectorAll("[data-agency-grade-gallery]"));
    if (!galleries.length) return;

    getCatalog().then(function (data) {
      galleries.forEach(function (gallery) {
        var limit = Math.max(4, Number(gallery.getAttribute("data-ag-limit") || 8));
        var compact = gallery.getAttribute("data-ag-compact") === "true";
        var state = { category: "all", style: "all", search: "", shown: limit };

        var controls = document.createElement("div");
        controls.className = "template-category-panel ag-filter-panel";
        controls.setAttribute("data-ag-gallery-filters", "");
        controls.innerHTML = [
          '<div class="template-category-intro"><div><span class="template-category-kicker">Live animated designs · GSAP, Canvas &amp; scroll craft</span>',
          '<strong>Browse ', data.websites.length, ' agency-grade websites</strong></div>',
          '<span class="template-category-summary" data-ag-gallery-summary></span></div>',
          compact ? "" : [
            '<div class="ag-filter-toolbar">',
            '<label class="ag-search-box"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
            '<input type="search" data-ag-gallery-search placeholder="Search by niche, style, vibe, or font..." aria-label="Search agency-grade websites"></label>',
            '<label class="ag-select-box"><span>Style</span><select data-ag-gallery-style aria-label="Filter agency-grade websites by style">',
            styleSelectOptions(data.styles, data.websites.length, "all"),
            '</select></label>',
            '</div>',
          ].join(""),
          '<div class="template-category-controls"><div class="template-category-pills" role="group" aria-label="Filter agency-grade websites by category">',
          '<button type="button" class="is-active" data-ag-gallery-category="all" aria-pressed="true">All <span>', data.websites.length, "</span></button>",
          data.categories.map(function (cat) {
            return '<button type="button" data-ag-gallery-category="' + escapeHtml(cat.id) + '" aria-pressed="false">' + escapeHtml(cat.label) + " <span>" + cat.count + "</span></button>";
          }).join(""),
          '</div><label class="template-category-select"><span>Category</span><select data-ag-gallery-select aria-label="Filter agency-grade websites by category">',
          categorySelectOptions(data.categories, data.websites.length, "all"),
          "</select></label></div>",
        ].join("");
        gallery.before(controls);

        var grid = document.createElement("div");
        grid.className = "template-public-grid ag-public-grid";
        var after = document.createElement("div");
        after.className = "ag-gallery-after";
        gallery.innerHTML = "";
        gallery.appendChild(grid);
        gallery.appendChild(after);

        function renderGrid() {
          var filtered = filterWebsites(data.websites, state);
          var visible = filtered.slice(0, state.shown);
          grid.innerHTML = visible.length
            ? visible.map(cardHtml).join("")
            : '<div class="template-gallery-empty">No agency-grade websites match these filters. <button type="button" class="ag-clear-btn" data-ag-clear>Reset filters</button></div>';

          grid.querySelectorAll("[data-ag-thumb]").forEach(function (box) {
            var frame = box.querySelector("iframe");
            if (frame) {
              frame.addEventListener("load", function () {
                if (frame.srcdoc || frame.getAttribute("src")) box.classList.add("is-loaded");
              });
            }
            observeThumb(box);
            watchThumb(box);
          });

          controls.querySelector("[data-ag-gallery-summary]").textContent =
            "Showing " + visible.length + (visible.length === filtered.length ? "" : " of " + filtered.length);

          if (!compact && visible.length < filtered.length) {
            after.innerHTML = '<button type="button" class="pfg-more" data-ag-more>Show more <span>(' + (filtered.length - visible.length) + " left)</span></button>";
          } else {
            after.innerHTML = "";
          }
        }

        function setCategory(value) {
          state.category = value || "all";
          state.shown = limit;
          controls.querySelectorAll("[data-ag-gallery-category]").forEach(function (button) {
            var isActive = button.getAttribute("data-ag-gallery-category") === state.category;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", isActive ? "true" : "false");
          });
          var catSelect = controls.querySelector("[data-ag-gallery-select]");
          if (catSelect) catSelect.value = state.category;
          renderGrid();
        }

        controls.addEventListener("click", function (event) {
          var button = event.target.closest("[data-ag-gallery-category]");
          if (button) setCategory(button.getAttribute("data-ag-gallery-category"));
        });

        var catSelectEl = controls.querySelector("[data-ag-gallery-select]");
        if (catSelectEl) {
          catSelectEl.addEventListener("change", function (event) {
            setCategory(event.target.value);
          });
        }

        var styleSelectEl = controls.querySelector("[data-ag-gallery-style]");
        if (styleSelectEl) {
          styleSelectEl.addEventListener("change", function (event) {
            state.style = event.target.value || "all";
            state.shown = limit;
            renderGrid();
          });
        }

        var searchInput = controls.querySelector("[data-ag-gallery-search]");
        if (searchInput) {
          searchInput.addEventListener("input", function (event) {
            state.search = event.target.value || "";
            state.shown = limit;
            renderGrid();
          });
        }

        gallery.addEventListener("click", function (event) {
          if (event.target.closest("[data-ag-more]")) {
            state.shown += limit;
            renderGrid();
            return;
          }
          if (event.target.closest("[data-ag-clear]")) {
            state.category = "all";
            state.style = "all";
            state.search = "";
            state.shown = limit;
            if (searchInput) searchInput.value = "";
            if (styleSelectEl) styleSelectEl.value = "all";
            setCategory("all");
          }
        });

        var scope = gallery.closest("[data-pf-tab-scope]");
        if (scope) {
          scope.addEventListener("pf-tab-change", function (event) {
            if (event.detail && event.detail.tab === "agency-grade") {
              window.requestAnimationFrame(function () {
                grid.querySelectorAll("[data-ag-thumb]").forEach(function (box) {
                  scaleThumb(box);
                  watchThumb(box);
                });
              });
            }
          });
        }

        renderGrid();
      });
    }).catch(function () {
      galleries.forEach(function (gallery) {
        gallery.innerHTML = '<div class="template-gallery-error">The Agency Grade Websites gallery could not load. Please refresh the page.</div>';
      });
    });
  }

  // ---------- Full interactive modal browser ----------

  function ensureModal() {
    if (modal) return modal;
    var wrapper = document.createElement("div");
    wrapper.innerHTML = [
      '<div class="template-browser-modal ag-browser-modal" data-ag-modal role="dialog" aria-modal="true" aria-label="Agency Grade Websites browser">',
      '<div class="template-browser-shell">',
      '<button type="button" class="template-browser-close" data-ag-close aria-label="Close Agency Grade Websites browser">&times;</button>',
      '<aside class="template-browser-rail">',
      '<div class="template-browser-rail-head">',
      '<strong>Agency Grade Websites</strong>',
      '<input class="template-browser-search" data-ag-search type="search" placeholder="Search 75 websites..." aria-label="Search agency-grade websites">',
      '<div class="ag-rail-selects">',
      '<label class="template-browser-category"><span>Category</span><select data-ag-category aria-label="Filter by category"><option value="all">All categories</option></select></label>',
      '<label class="template-browser-category"><span>Style</span><select data-ag-style aria-label="Filter by style"><option value="all">All styles</option></select></label>',
      '</div>',
      '<div class="template-browser-rail-summary" data-ag-rail-summary></div>',
      '</div>',
      '<div class="template-browser-rail-list" data-ag-rail></div>',
      '</aside>',
      '<section class="template-browser-stage">',
      '<div class="template-browser-toolbar">',
      '<div class="template-browser-title-row">',
      '<div class="template-browser-name">',
      '<h2 data-ag-name>Choose a website</h2>',
      '<p data-ag-description></p>',
      '<div class="template-browser-badges ag-modal-meta">',
      '<span data-ag-badge-category>Category</span>',
      '<span data-ag-badge-style>Style</span>',
      '<span data-ag-badge-fonts hidden></span>',
      '<div class="ag-modal-swatches" data-ag-modal-swatches aria-hidden="true"></div>',
      '</div>',
      '</div>',
      '<div class="template-browser-actions">',
      '<div class="template-device-switcher" role="group" aria-label="Preview width">',
      '<button type="button" class="template-device-button is-active" data-ag-device="desktop" aria-pressed="true">Desktop</button>',
      '<button type="button" class="template-device-button" data-ag-device="tablet" aria-pressed="false">Tablet</button>',
      '<button type="button" class="template-device-button" data-ag-device="mobile" aria-pressed="false">Mobile</button>',
      '</div>',
      '<a class="ag-newtab-link" data-ag-newtab href="#" target="_blank" rel="noopener noreferrer">New tab &#8599;</a>',
      '<button type="button" class="template-full-button" data-ag-full>Full</button>',
      '</div>',
      '</div>',
      '</div>',
      '<div class="template-preview-stage">',
      '<div class="template-preview-frame" data-ag-frame>',
      '<div class="template-preview-status" data-ag-status>Loading live animated preview...</div>',
      '<iframe data-ag-iframe sandbox="allow-scripts allow-forms" title="Agency Grade Website live preview" hidden></iframe>',
      '</div>',
      '</div>',
      '</section>',
      '</div>',
      '</div>',
      '<div class="template-full-overlay ag-full-overlay" data-ag-full-overlay>',
      '<div class="ag-full-bar"><span data-ag-full-title></span><button type="button" class="template-full-close" data-ag-full-close>Close Full Preview</button></div>',
      '<iframe data-ag-full-iframe sandbox="allow-scripts allow-forms" title="Full Agency Grade Website preview"></iframe>',
      '</div>',
    ].join("");
    modal = wrapper.firstElementChild;
    fullOverlay = wrapper.lastElementChild;
    document.body.appendChild(modal);
    document.body.appendChild(fullOverlay);

    modal.querySelector("[data-ag-close]").addEventListener("click", closeModal);
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal();
    });
    modal.querySelector("[data-ag-search]").addEventListener("input", function (event) {
      railQuery = event.target.value || "";
      renderRail();
    });
    modal.querySelector("[data-ag-category]").addEventListener("change", function (event) {
      railCategory = event.target.value || "all";
      renderRail();
    });
    modal.querySelector("[data-ag-style]").addEventListener("change", function (event) {
      railStyle = event.target.value || "all";
      renderRail();
    });
    modal.querySelector("[data-ag-rail]").addEventListener("click", function (event) {
      var button = event.target.closest("[data-ag-rail-id]");
      if (button) selectWebsite(button.getAttribute("data-ag-rail-id"));
    });
    modal.querySelectorAll("[data-ag-device]").forEach(function (button) {
      button.addEventListener("click", function () {
        activeDevice = button.getAttribute("data-ag-device") || "desktop";
        renderDevice();
      });
    });
    modal.querySelector("[data-ag-full]").addEventListener("click", openFullPreview);
    fullOverlay.querySelector("[data-ag-full-close]").addEventListener("click", closeFullPreview);
    return modal;
  }

  function railMatches() {
    if (!catalogData) return [];
    return filterWebsites(catalogData.websites, {
      category: railCategory,
      style: railStyle,
      search: railQuery,
    });
  }

  function renderRail() {
    if (!modal || !catalogData) return;
    var rail = modal.querySelector("[data-ag-rail]");
    var filtered = railMatches();
    rail.innerHTML = filtered.map(function (site) {
      var bg = (site.colors && site.colors.background) || "#14141c";
      var fg = (site.colors && site.colors.foreground) || "#ffffff";
      var accent = (site.colors && site.colors.accent) || "#7b61ff";
      var primary = (site.colors && site.colors.primary) || fg;
      return [
        '<button type="button" class="template-rail-item ag-rail-item', site.id === selectedId ? " is-selected" : "", '" data-ag-rail-id="', escapeHtml(site.id), '">',
        '<span class="ag-rail-swatchbar" style="background:', escapeHtml(bg), ';color:', escapeHtml(fg), '">',
        '<span class="ag-rail-swatchstrip"><i style="background:', escapeHtml(primary), '"></i><i style="background:', escapeHtml(accent), '"></i></span>',
        '<span class="ag-rail-style">', escapeHtml(site.styleLabel || ""), '</span>',
        '</span>',
        '<span class="template-rail-copy">',
        '<em>', escapeHtml(site.categoryLabel || site.category), '</em>',
        '<b>', escapeHtml(site.name), '</b>',
        '<span>', escapeHtml(site.subtitle || site.description || ""), '</span>',
        '</span>',
        '</button>',
      ].join("");
    }).join("") || '<div class="template-rail-empty">No websites match these filters.</div>';
    modal.querySelector("[data-ag-rail-summary]").textContent =
      filtered.length + (filtered.length === 1 ? " website" : " websites") + " shown";
    var selected = rail.querySelector(".is-selected");
    if (selected) selected.scrollIntoView({ block: "nearest" });
  }

  function setStatus(message) {
    if (!modal) return;
    previewVersion += 1;
    var iframe = modal.querySelector("[data-ag-iframe]");
    if (iframe) iframe.hidden = true;
    var status = modal.querySelector("[data-ag-status]");
    status.hidden = false;
    status.textContent = message;
  }

  function selectWebsite(id) {
    if (!catalogData) return;
    var site = catalogData.websites.filter(function (item) { return item.id === id; })[0];
    if (!site) return;
    selectedId = site.id;
    renderRail();

    modal.querySelector("[data-ag-name]").textContent = site.name || "Agency Grade Website";
    modal.querySelector("[data-ag-description]").textContent = site.subtitle
      ? site.subtitle + " — " + (site.description || "")
      : (site.description || "");
    modal.querySelector("[data-ag-badge-category]").textContent = site.categoryLabel || site.category || "Website";
    modal.querySelector("[data-ag-badge-style]").textContent = site.styleLabel || site.style || "Agency Grade";

    var fontsBadge = modal.querySelector("[data-ag-badge-fonts]");
    if (site.typography && (site.typography.headingFont || site.typography.bodyFont)) {
      var fonts = [site.typography.headingFont, site.typography.bodyFont]
        .filter(Boolean)
        .filter(function (v, idx, arr) { return arr.indexOf(v) === idx; })
        .join(" + ");
      fontsBadge.textContent = fonts;
      fontsBadge.hidden = false;
    } else {
      fontsBadge.hidden = true;
    }

    modal.querySelector("[data-ag-modal-swatches]").innerHTML = swatchesHtml(site);
    modal.querySelector("[data-ag-newtab]").href = previewUrl(site.id);

    setHash("ag=" + encodeURIComponent(site.id));
    renderPreview(site);
  }

  function renderPreview(site) {
    var previousIframe = modal.querySelector("[data-ag-iframe]");
    var status = modal.querySelector("[data-ag-status]");
    var iframe = document.createElement("iframe");
    var version = ++previewVersion;
    iframe.setAttribute("data-ag-iframe", "");
    iframe.setAttribute("sandbox", "allow-scripts allow-forms");
    iframe.title = "Live preview: " + (site.name || "Agency Grade Website");
    iframe.hidden = true;
    iframe.addEventListener("load", function () {
      if (version !== previewVersion || !iframe.isConnected) return;
      iframe.hidden = false;
      status.hidden = true;
    }, { once: true });
    status.textContent = "Loading live animated preview...";
    status.hidden = false;
    previousIframe.replaceWith(iframe);
    renderDevice();

    fetchPreviewHtml(site.id, 0)
      .then(function (html) {
        if (version !== previewVersion || !iframe.isConnected) return;
        applyPreviewToFrame(iframe, site.id, html);
      })
      .catch(function () {
        if (version !== previewVersion) return;
        setStatus("This live preview could not load. Use New tab to open it directly.");
      });
  }

  function renderDevice() {
    if (!modal) return;
    var widths = { desktop: "100%", tablet: "768px", mobile: "390px" };
    modal.querySelector("[data-ag-frame]").style.width = widths[activeDevice] || "100%";
    modal.querySelectorAll("[data-ag-device]").forEach(function (button) {
      var active = button.getAttribute("data-ag-device") === activeDevice;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function openModal(id) {
    returnFocus = document.activeElement;
    ensureModal();
    getCatalog().then(function (data) {
      var firstId = id || (data.websites[0] && data.websites[0].id);
      if (!firstId) return;
      railQuery = "";
      railCategory = "all";
      railStyle = "all";
      modal.querySelector("[data-ag-search]").value = "";
      modal.querySelector("[data-ag-category]").innerHTML = categorySelectOptions(data.categories, data.websites.length, "all");
      modal.querySelector("[data-ag-category]").value = "all";
      modal.querySelector("[data-ag-style]").innerHTML = styleSelectOptions(data.styles, data.websites.length, "all");
      modal.querySelector("[data-ag-style]").value = "all";
      modal.classList.add("is-open");
      document.body.classList.add("template-browser-open");
      renderRail();
      selectWebsite(firstId);
      window.setTimeout(function () { modal.querySelector("[data-ag-close]").focus(); }, 0);
    });
  }

  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("template-browser-open");
    closeFullPreview();
    var iframe = modal.querySelector("[data-ag-iframe]");
    if (iframe) {
      iframe.srcdoc = "";
      iframe.removeAttribute("src");
    }
    if (/^#ag=/.test(location.hash)) {
      var hasHashTabs = document.querySelector("[data-pf-tabs][data-pf-tabs-hash]");
      setHash(hasHashTabs ? "agency-grade-websites" : "");
    }
    if (returnFocus && returnFocus.focus) returnFocus.focus();
  }

  function openFullPreview() {
    if (!selectedId || !fullOverlay || !catalogData) return;
    var site = catalogData.websites.filter(function (item) { return item.id === selectedId; })[0];
    var titleEl = fullOverlay.querySelector("[data-ag-full-title]");
    if (titleEl) titleEl.textContent = site ? site.name : "";
    var fullIframe = fullOverlay.querySelector("[data-ag-full-iframe]");
    fullOverlay.classList.add("is-open");
    fetchPreviewHtml(selectedId, 0)
      .then(function (html) {
        if (!fullOverlay.classList.contains("is-open")) return;
        applyPreviewToFrame(fullIframe, selectedId, html);
      })
      .catch(function () {});
  }

  function closeFullPreview() {
    if (!fullOverlay) return;
    fullOverlay.classList.remove("is-open");
    var fullIframe = fullOverlay.querySelector("[data-ag-full-iframe]");
    if (fullIframe) {
      fullIframe.srcdoc = "";
      fullIframe.removeAttribute("src");
    }
  }

  function setHash(hash) {
    try {
      history.replaceState(null, "", location.pathname + location.search + (hash ? "#" + hash : ""));
    } catch (error) {
      // Ignore in restricted contexts.
    }
  }

  function applyHash() {
    var hash = (location.hash || "").replace(/^#/, "");
    if (!/^ag=/.test(hash)) return;
    var id = decodeURIComponent(hash.slice(3));
    if (!id) return;
    var tabRoot = document.querySelector("[data-pf-tabs][data-pf-tabs-hash]");
    if (tabRoot && tabRoot._pfSelect) tabRoot._pfSelect("agency-grade", true);
    openModal(id);
  }

  document.addEventListener("click", function (event) {
    var preview = event.target.closest("[data-ag-preview]");
    if (preview) {
      event.preventDefault();
      openModal(preview.getAttribute("data-ag-preview"));
      return;
    }
    var open = event.target.closest("[data-open-ag-browser]");
    if (open) {
      event.preventDefault();
      openModal(open.getAttribute("data-ag-id"));
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (fullOverlay && fullOverlay.classList.contains("is-open")) closeFullPreview();
    else if (modal && modal.classList.contains("is-open")) closeModal();
  });

  function mount() {
    renderGalleries();
    if (document.querySelector("[data-ag-count]") && !document.querySelector("[data-agency-grade-gallery]")) {
      getCatalog().catch(function () {});
    }
    applyHash();
  }

  window.AgencyGradeWebsites = { open: openModal };
  window.addEventListener("hashchange", applyHash);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
