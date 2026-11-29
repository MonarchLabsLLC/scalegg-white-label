/* The CRM Platform Feature Atlas: search, rail tree, command palette, and Ask the Atlas. */
(function () {
  "use strict";

  // ---------------------------------------------------------------- config
  // Ask the Atlas posts to a same-origin endpoint. In production, Nginx proxies
  // /api/atlas/ask to the Feature Atlas ChatAgent agent and adds the secret key
  // server-side (see docs/feature-atlas-ask-proxy.md). No key or agent URL ever
  // lives in this file. For local development, set window.ATLAS_ASK_ENDPOINT
  // before this script loads; when the endpoint is missing (404) or fails, the
  // panel answers from the local search index instead.
  var ASK_ENDPOINT = (typeof window.ATLAS_ASK_ENDPOINT === "string" && window.ATLAS_ASK_ENDPOINT) || "/api/atlas/ask";
  var ASK_TIMEOUT_MS = 60000;
  var ASK_MAX_TURNS = 20;
  var SUPPORT_URL = "#";
  var INDEX_URL = "/feature-atlas/search-index.json";
  var STORE_KEY = "scalegg-atlas-ask-v1";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---------------------------------------------------------------- search index
  var indexPromise = null;
  var themes = {};
  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch(INDEX_URL, { credentials: "same-origin" })
        .then(function (r) { if (!r.ok) throw new Error("index " + r.status); return r.json(); })
        .then(function (data) {
          (data.apps || []).forEach(function (a) { themes[a.s] = a.th; });
          return (data.items || []).map(function (item) {
            item._n = norm(item.n);
            item._t = norm((item.t || []).join(" "));
            item._b = norm((item.b || []).join(" ") + " " + item.an);
            item._d = norm(item.d);
            item._x = norm([item.f, item.v, item.e, item.p, item.x].join(" "));
            return item;
          });
        })
        .catch(function (error) { indexPromise = null; throw error; });
    }
    return indexPromise;
  }
  function norm(text) { return " " + String(text || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9.]+/g, " ").trim() + " "; }
  var STOP = " a an and are can could do does for from get have has help how i if in is it its me my of on or scale the there this to use way what when where which with you your want need let lets any some app apps feature features tool ".split(" ").reduce(function (m, w) { if (w) m[w] = 1; return m; }, {});
  function tokens(query) {
    var all = norm(query).trim().split(" ").filter(Boolean);
    var kept = all.filter(function (t) { return !STOP[t] && t.length > 1; });
    return (kept.length ? kept : all).map(function (t) { return t.length > 4 && /s$/.test(t) && !/ss$/.test(t) ? t.slice(0, -1) : t; });
  }
  function scoreItem(item, terms, requireAll) {
    var score = 0, hits = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i], s = 0;
      if (item._n.indexOf(" " + t) === 0) s += 14;
      if (item._n.indexOf(" " + t) > -1) s += 9;
      else if (item._n.indexOf(t) > -1) s += 6;
      if (item._t.indexOf(t) > -1) s += 5;
      if (item._b.indexOf(" " + t) > -1) s += 3;
      if (item._d.indexOf(t) > -1) s += 2;
      if (item._x.indexOf(t) > -1) s += 1;
      if (s) hits++;
      score += s;
    }
    if (!hits || (requireAll && hits < terms.length)) return 0;
    if (item.k === "app") score += 2;
    if (item.k === "area") score -= 1;
    return score + hits * 4;
  }
  function search(items, query, limit) {
    var terms = tokens(query);
    if (!terms.length) return [];
    var run = function (all) {
      return items.map(function (item) { return { item: item, s: scoreItem(item, terms, all) }; })
        .filter(function (r) { return r.s > 0; })
        .sort(function (a, b) { return b.s - a.s || a.item.n.length - b.item.n.length; });
    };
    var results = run(true);
    if (!results.length && terms.length > 1) results = run(false);
    return results.slice(0, limit || 30).map(function (r) { return r.item; });
  }
  function highlight(text, query) {
    var safe = escapeHtml(text);
    var terms = tokens(query).filter(function (t) { return t.length > 1; }).map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
    if (!terms.length) return safe;
    return safe.replace(new RegExp("(" + terms.join("|") + ")", "gi"), "<mark>$1</mark>");
  }
  function snippet(item, query) {
    var terms = tokens(query);
    var fields = [item.d, item.e, item.v, item.f, item.p, item.x].filter(Boolean);
    for (var i = 0; i < fields.length; i++) {
      var lower = fields[i].toLowerCase();
      if (terms.some(function (t) { return lower.indexOf(t) > -1; })) return fields[i];
    }
    return item.d || item.e || "";
  }
  function toneStyle(slug) {
    var th = themes[slug] || "lime";
    return "--app-tone: var(--" + th + "); --app-ink: " + (th === "navy" ? "#fff" : "var(--ink)");
  }
  function kindLabel(item) { return item.k === "app" ? "App" : item.k === "area" ? "Area" : ""; }
  function resultHtml(item, query, id) {
    var path = item.k === "app" ? "Feature Atlas" : [item.an].concat(item.b || []).join(" › ");
    var snip = snippet(item, query);
    return '<a class="atlas-result" role="option" id="' + id + '" aria-selected="false" href="' + escapeHtml(item.u) + '" style="' + toneStyle(item.a) + '">' +
      '<span class="atlas-result-icon" aria-hidden="true">' + escapeHtml((item.c || "").split("-")[0]) + "</span>" +
      '<span class="atlas-result-body"><span class="atlas-result-title">' + highlight(item.n, query) + (kindLabel(item) ? ' <small class="atlas-coord">' + kindLabel(item) + "</small>" : "") + "</span>" +
      '<span class="atlas-result-path">' + escapeHtml(path) + "</span>" +
      (snip ? '<span class="atlas-result-snippet">' + highlight(snip, query) + "</span>" : "") + "</span>" +
      '<span class="atlas-result-go" aria-hidden="true">↵</span></a>';
  }
  function renderResults(container, results, query, prefix) {
    if (!query.trim()) { container.innerHTML = '<p class="atlas-results-empty">Enter a feature, a task you want done, or an app name.</p>'; return; }
    if (!results.length) {
      container.innerHTML = '<div class="atlas-results-empty"><p>Nothing matches “' + escapeHtml(query) + '” yet.</p><button type="button" data-ask-open data-ask-seed="' + escapeHtml(query) + '">Ask the Atlas instead</button></div>';
      return;
    }
    var groups = [], byApp = {};
    results.forEach(function (item) {
      if (!byApp[item.an]) { byApp[item.an] = []; groups.push(item.an); }
      byApp[item.an].push(item);
    });
    var n = 0;
    container.innerHTML = groups.map(function (name) {
      return '<div class="atlas-results-group" role="group" aria-label="' + escapeHtml(name) + '"><p class="atlas-results-label">' + escapeHtml(name) + "</p>" +
        byApp[name].map(function (item) { return resultHtml(item, query, prefix + "-" + n++); }).join("") + "</div>";
    }).join("");
  }
  // Arrow-key selection shared by the palette and the hero search.
  function bindListNav(input, container) {
    var active = -1;
    function options() { return $$(".atlas-result", container); }
    function setActive(i) {
      var list = options();
      if (!list.length) { active = -1; input.removeAttribute("aria-activedescendant"); return; }
      active = (i + list.length) % list.length;
      list.forEach(function (el, idx) { el.setAttribute("aria-selected", String(idx === active)); });
      input.setAttribute("aria-activedescendant", list[active].id);
      list[active].scrollIntoView({ block: "nearest" });
    }
    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") { event.preventDefault(); setActive(active + 1); }
      else if (event.key === "ArrowUp") { event.preventDefault(); setActive(active - 1); }
      else if (event.key === "Enter") {
        var list = options();
        var target = list[active > -1 ? active : 0];
        if (target) { event.preventDefault(); window.location.href = target.getAttribute("href"); }
      }
    });
    return { reset: function () { active = -1; setActive(0); } };
  }

  // ---------------------------------------------------------------- palette
  var palette = $("#atlas-palette");
  var paletteInput = $("#atlas-palette-input");
  var paletteResults = $("[data-palette-results]");
  var paletteNav = palette && bindListNav(paletteInput, paletteResults);
  function openPalette(seed) {
    if (!palette || palette.open) return;
    closeRail();
    palette.showModal();
    if (typeof seed === "string") paletteInput.value = seed;
    paletteInput.focus();
    paletteInput.select();
    runPalette();
  }
  function runPalette() {
    var q = paletteInput.value;
    if (!q.trim()) { renderResults(paletteResults, [], "", "pr"); return; }
    loadIndex().then(function (items) {
      if (paletteInput.value !== q) return;
      renderResults(paletteResults, search(items, q, 40), q, "pr");
      paletteNav.reset();
    }).catch(function () { paletteResults.innerHTML = '<p class="atlas-results-empty">Search isn’t working at the moment. You can browse the apps instead.</p>'; });
  }
  if (palette) {
    paletteInput.addEventListener("input", runPalette);
    palette.addEventListener("click", function (event) { if (event.target === palette) palette.close(); });
    $("[data-palette-form]").addEventListener("submit", function (event) { event.preventDefault(); });
  }

  // ---------------------------------------------------------------- hero search (Atlas home)
  var heroForm = $("[data-hero-search]");
  if (heroForm) {
    var heroInput = $("#atlas-hero-input");
    var heroResults = $("[data-hero-results]");
    var heroNav = bindListNav(heroInput, heroResults);
    var runHero = function () {
      var q = heroInput.value;
      var show = Boolean(q.trim());
      heroResults.hidden = !show;
      heroInput.setAttribute("aria-expanded", String(show));
      if (!show) return;
      loadIndex().then(function (items) {
        if (heroInput.value !== q) return;
        renderResults(heroResults, search(items, q, 12), q, "hr");
        heroNav.reset();
      }).catch(function () { heroResults.innerHTML = '<p class="atlas-results-empty">Search isn’t working at the moment.</p>'; });
    };
    heroInput.addEventListener("input", runHero);
    heroInput.addEventListener("focus", function () { loadIndex().catch(function () {}); if (heroInput.value.trim()) runHero(); });
    heroForm.addEventListener("submit", function (event) { event.preventDefault(); });
    document.addEventListener("click", function (event) { if (!heroForm.contains(event.target)) { heroResults.hidden = true; heroInput.setAttribute("aria-expanded", "false"); } });
    heroInput.addEventListener("keydown", function (event) { if (event.key === "Escape") { heroResults.hidden = true; heroInput.setAttribute("aria-expanded", "false"); } });
    var seeded = new URLSearchParams(window.location.search).get("q");
    if (seeded) { heroInput.value = seeded; runHero(); heroInput.focus({ preventScroll: true }); }
  }

  // ---------------------------------------------------------------- keyboard shortcuts
  document.addEventListener("keydown", function (event) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (palette && palette.open) palette.close();
      else if (heroForm && !typing && window.scrollY < 400) $("#atlas-hero-input").focus();
      else openPalette();
      return;
    }
    if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
      if (askDialog && askDialog.open) return;
      event.preventDefault();
      if (heroForm && window.scrollY < 400) $("#atlas-hero-input").focus();
      else openPalette();
    }
    if (event.key === "Escape" && rail && rail.dataset.open === "true") closeRail(true);
  });

  // ---------------------------------------------------------------- rail tree
  var rail = $("[data-rail]");
  var railToggle = $("[data-rail-toggle]");
  function buildTree(nodes) {
    return nodes.map(function (node) {
      var kids = node.c && node.c.length;
      return '<li class="atlas-node' + (kids ? " has-kids" : "") + '"><a href="' + escapeHtml(node.u) + '">' + escapeHtml(node.n) + "</a>" +
        (kids ? '<button class="atlas-twisty" type="button" aria-expanded="false" aria-label="Expand ' + escapeHtml(node.n) + '"></button><ul hidden>' + buildTree(node.c) + "</ul>" : "") + "</li>";
    }).join("");
  }
  var treeCache = {};
  function loadTree(src) {
    if (!treeCache[src]) treeCache[src] = fetch(src).then(function (r) { if (!r.ok) throw new Error("tree " + r.status); return r.json(); }).catch(function (e) { delete treeCache[src]; throw e; });
    return treeCache[src];
  }
  function toggleBranch(button) {
    var li = button.closest("li");
    var list = li && li.querySelector(":scope > ul");
    if (!list) return;
    var open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    var label = button.getAttribute("aria-label") || "";
    button.setAttribute("aria-label", label.replace(/^(Expand|Collapse)/, open ? "Collapse" : "Expand"));
    list.hidden = !open;
    if (open && list.dataset.treeSrc && !list.dataset.loaded) {
      list.dataset.loading = "true";
      loadTree(list.dataset.treeSrc).then(function (areas) {
        if (list.dataset.treeArea) {
          var area = areas[Number(list.dataset.treeArea)];
          list.innerHTML = buildTree((area && area.c) || []);
          list.dataset.loaded = "true";
          return;
        }
        list.innerHTML = areas.map(function (area) {
          return '<li class="atlas-node atlas-area has-kids"><a href="' + escapeHtml(area.u) + '">' + escapeHtml(area.n) + '</a><button class="atlas-twisty" type="button" aria-expanded="false" aria-label="Expand ' + escapeHtml(area.n) + '"></button><ul hidden>' + buildTree(area.c || []) + "</ul></li>";
        }).join("");
        list.dataset.loaded = "true";
      }).catch(function () {
        list.innerHTML = '<li class="atlas-node"><a href="' + escapeHtml(li.querySelector("a").getAttribute("href")) + '">Open the app map</a></li>';
      }).then(function () { delete list.dataset.loading; });
    }
  }
  var lastRailFocus = null;
  function openRail() {
    if (!rail) return;
    lastRailFocus = document.activeElement;
    rail.dataset.open = "true";
    railToggle && railToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    var current = rail.querySelector("[aria-current]") || rail.querySelector("a");
    window.setTimeout(function () { current && current.focus({ preventScroll: false }); }, 60);
  }
  function closeRail(returnFocus) {
    if (!rail || rail.dataset.open !== "true") return;
    rail.dataset.open = "false";
    railToggle && railToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (returnFocus && lastRailFocus) lastRailFocus.focus();
  }
  if (rail) {
    rail.addEventListener("click", function (event) {
      var twisty = event.target.closest(".atlas-twisty");
      if (twisty) { event.preventDefault(); toggleBranch(twisty); }
    });
    // Keep the current page visible inside a long rail.
    var here = rail.querySelector(".atlas-node > a[aria-current]") || rail.querySelector(".is-current");
    if (here && window.matchMedia("(min-width: 1024px)").matches) {
      var top = here.getBoundingClientRect().top - rail.getBoundingClientRect().top;
      if (top > rail.clientHeight * 0.6) rail.scrollTop = top - rail.clientHeight / 3;
    }
    railToggle && railToggle.addEventListener("click", function () { rail.dataset.open === "true" ? closeRail(true) : openRail(); });
    $$("[data-rail-close]").forEach(function (b) { b.addEventListener("click", function () { closeRail(true); }); });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", function (e) { if (e.matches) closeRail(false); });
  }

  // ---------------------------------------------------------------- on-this-page highlight
  var tocLinks = $$(".atlas-toc a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var sections = tocLinks.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); }).filter(Boolean);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(function (s) { io.observe(s); });
  }

  // ---------------------------------------------------------------- Ask the Atlas
  var askDialog = $("#atlas-ask");
  var askLog = $("[data-ask-log]");
  var askForm = $("[data-ask-form]");
  var askInput = $("#atlas-ask-input");
  var askSuggest = $("[data-ask-suggestions]");
  var askSend = askForm && askForm.querySelector(".atlas-ask-send");
  var mode = "ai";
  var busy = false;
  var conversation = [];

  function store() { try { sessionStorage.setItem(STORE_KEY, JSON.stringify({ mode: mode, conversation: conversation.slice(-ASK_MAX_TURNS * 2) })); } catch (e) { /* storage unavailable */ } }
  function restore() {
    try {
      var saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null");
      if (!saved) return;
      if (saved.mode === "quick" || saved.mode === "ai") setMode(saved.mode, true);
      (saved.conversation || []).forEach(function (turn) {
        if (turn.role === "user") addUser(turn.content, true);
        else if (turn.role === "assistant") addBot(renderMarkdown(turn.content), true);
      });
      conversation = saved.conversation || [];
      if (conversation.length) askSuggest.hidden = true;
    } catch (e) { /* ignore */ }
  }
  function setMode(next, silent) {
    mode = next;
    $$("[data-ask-mode]").forEach(function (b) { b.setAttribute("aria-checked", String(b.dataset.askMode === mode)); });
    askInput && (askInput.placeholder = mode === "ai" ? "Does The CRM Platform have…" : "Describe what you want to do");
    if (!silent) store();
  }
  function scrollLog() { askLog.scrollTo({ top: askLog.scrollHeight, behavior: reducedMotion.matches ? "auto" : "smooth" }); }
  function addUser(text, quiet) {
    var el = document.createElement("div");
    el.className = "atlas-msg atlas-msg-user";
    el.textContent = text;
    askLog.appendChild(el);
    if (!quiet) scrollLog();
  }
  function addBot(html, quiet, extraClass) {
    var el = document.createElement("div");
    el.className = "atlas-msg atlas-msg-bot" + (extraClass ? " " + extraClass : "");
    el.innerHTML = html;
    askLog.appendChild(el);
    if (!quiet) scrollLog();
    return el;
  }
  function addNote(text) {
    var el = document.createElement("div");
    el.className = "atlas-msg atlas-msg-note";
    el.textContent = text;
    askLog.appendChild(el);
    scrollLog();
  }
  function typing() {
    var el = document.createElement("div");
    el.className = "atlas-msg atlas-msg-bot atlas-typing";
    el.setAttribute("aria-label", "The Atlas is typing");
    el.innerHTML = "<i></i><i></i><i></i>";
    askLog.appendChild(el);
    scrollLog();
    return el;
  }

  // Safe markdown-lite: escape first, then allow bold, code, lists, and vetted links.
  function safeHref(url) {
    url = String(url || "").trim();
    if (/^\/(?!\/)/.test(url)) return url;
    if (/^https:\/\/(www\.)?example\.com\//i.test(url)) return url.replace(/^https:\/\/(www\.)?example\.com/i, "");
    if (/^https:\/\/[^\s"'<>]+$/i.test(url)) return url;
    return "";
  }
  function inline(text) {
    var out = escapeHtml(text);
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, label, url) {
      var href = safeHref(url.replace(/&amp;/g, "&"));
      if (!href) return label;
      var external = /^https:/.test(href);
      return '<a href="' + escapeHtml(href) + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + label + "</a>";
    });
    out = out.replace(/(^|[\s(])(\/feature-atlas\/[a-z0-9\-/]*)/g, function (m, pre, path) { return pre + '<a href="' + path + '">' + path + "</a>"; });
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>");
    return out;
  }
  // The model can leave file-citation markers ("fileciteturn0file1", often wrapped in private-use
  // characters) in its answer; they mean nothing to a visitor, so drop them before rendering.
  function stripCitations(text) {
    return String(text || "")
      .replace(/[\uE000-\uF8FF]/g, "")
      .replace(/\s*(?:file)?cite(?:turn\d+(?:file|search|view|news)\d+)+/gi, "")
      .replace(/[ \t]+([.,;:!?)])/g, "$1");
  }
  function renderMarkdown(text) {
    var blocks = stripCitations(text).replace(/\r/g, "").split(/\n{2,}/);
    return blocks.map(function (block) {
      var lines = block.split("\n").filter(function (l) { return l.trim(); });
      // Markdown headings ("# Short answer") render as a bold lead line, not literal hashes.
      lines = lines.map(function (l) { var h = l.match(/^\s*#{1,6}\s+(.*)$/); return h ? "**" + h[1].replace(/\*\*/g, "") + "**" : l; });
      if (lines.length && lines.every(function (l) { return /^\s*[-*•]\s+/.test(l); })) return "<ul>" + lines.map(function (l) { return "<li>" + inline(l.replace(/^\s*[-*•]\s+/, "")) + "</li>"; }).join("") + "</ul>";
      if (lines.length && lines.every(function (l) { return /^\s*\d+[.)]\s+/.test(l); })) return "<ol>" + lines.map(function (l) { return "<li>" + inline(l.replace(/^\s*\d+[.)]\s+/, "")) + "</li>"; }).join("") + "</ol>";
      return lines.length ? "<p>" + lines.map(inline).join("<br>") + "</p>" : "";
    }).join("");
  }

  // Local answer from the search index (Quick search mode and AI fallback).
  function localAnswer(question) {
    return loadIndex().then(function (items) {
      var hits = search(items, question, 12).filter(function (i) { return i.k !== "area"; }).slice(0, 5);
      if (!hits.length) {
        return { html: "<p>The Atlas has no match for that yet. Try different wording, browse the apps on the left, or <a href=\"" + SUPPORT_URL + "\" target=\"_blank\" rel=\"noopener noreferrer\">ask our team</a>.</p>", text: "The Atlas has no match for that yet." };
      }
      var apps = [];
      hits.forEach(function (h) { if (apps.indexOf(h.an) < 0) apps.push(h.an); });
      var lead = "<p><strong>" + (hits.length === 1 ? "This is the closest match" : "These are the closest matches") + "</strong> in " + escapeHtml(apps.slice(0, 3).join(", ")) + (apps.length > 3 ? " and more" : "") + ":</p>";
      var cards = '<div class="atlas-msg-hits">' + hits.map(function (h) {
        var path = h.k === "app" ? "App" : [h.an].concat(h.b || []).join(" › ");
        var line = h.e || h.d || "";
        return '<a class="atlas-msg-hit" href="' + escapeHtml(h.u) + '"><b>' + escapeHtml(h.n) + "</b><small>" + escapeHtml(path) + "</small>" + (line ? "<span>" + escapeHtml(line) + "</span>" : "") + "</a>";
      }).join("") + "</div>";
      var text = "Closest matches: " + hits.map(function (h) { return h.n + " (" + h.an + ") " + h.u; }).join("; ");
      return { html: lead + cards, text: text };
    }).catch(function () {
      return { html: "<p>Search isn’t working at the moment. Browse the apps in the Atlas, or <a href=\"" + SUPPORT_URL + "\" target=\"_blank\" rel=\"noopener noreferrer\">ask our team</a>.</p>", text: "Search isn’t working at the moment." };
    });
  }

  function askAgent(message) {
    var controller = "AbortController" in window ? new AbortController() : null;
    var timer = window.setTimeout(function () { controller && controller.abort(); }, ASK_TIMEOUT_MS);
    var history = conversation.slice(-ASK_MAX_TURNS).map(function (t) { return { role: t.role, content: t.content }; });
    return fetch(ASK_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      credentials: "same-origin",
      signal: controller ? controller.signal : undefined,
      body: JSON.stringify({ message: message, mode: "answer", channel: "feature-atlas", conversation: history })
    }).then(function (response) {
      if (!response.ok) throw new Error("status " + response.status);
      return response.json();
    }).then(function (data) {
      if (!data || data.success === false || typeof data.answer !== "string" || !data.answer.trim()) throw new Error("empty answer");
      return data;
    }).finally(function () { window.clearTimeout(timer); });
  }

  function send(raw) {
    var message = String(raw || "").trim().slice(0, 2000);
    if (!message || busy) return;
    busy = true;
    askSend && (askSend.disabled = true);
    askSuggest.hidden = true;
    addUser(message);
    var pending = typing();
    var finish = function () { pending.remove(); busy = false; askSend && (askSend.disabled = false); store(); };

    if (mode === "quick") {
      localAnswer(message).then(function (res) {
        finish();
        addBot(res.html);
        conversation.push({ role: "user", content: message }, { role: "assistant", content: res.text });
        store();
      });
      return;
    }
    askAgent(message).then(function (data) {
      finish();
      var el = addBot(renderMarkdown(data.answer));
      if (data.shouldEscalate) {
        var a = document.createElement("a");
        a.className = "atlas-msg-escalate";
        a.href = SUPPORT_URL;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "Contact our team →";
        el.appendChild(a);
        scrollLog();
      }
      conversation.push({ role: "user", content: message }, { role: "assistant", content: data.answer });
      store();
    }).catch(function () {
      localAnswer(message).then(function (res) {
        finish();
        addNote("The AI assistant can’t be reached at the moment, so this is what the Atlas search turned up.");
        addBot(res.html);
        conversation.push({ role: "user", content: message }, { role: "assistant", content: res.text });
        store();
      });
    });
  }

  function openAsk(seed) {
    if (!askDialog) return;
    if (palette && palette.open) palette.close();
    closeRail(false);
    if (!askDialog.open) askDialog.showModal();
    loadIndex().catch(function () {});
    if (seed) { askInput.value = seed; autoGrow(); }
    window.setTimeout(function () { askInput.focus(); }, 30);
  }
  function autoGrow() { askInput.style.height = "auto"; askInput.style.height = Math.min(askInput.scrollHeight, 140) + "px"; }
  if (askDialog) {
    restore();
    askForm.addEventListener("submit", function (event) { event.preventDefault(); var v = askInput.value; askInput.value = ""; autoGrow(); send(v); });
    askInput.addEventListener("input", autoGrow);
    askInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && !event.shiftKey && !event.isComposing) { event.preventDefault(); askForm.requestSubmit ? askForm.requestSubmit() : askForm.dispatchEvent(new Event("submit")); }
    });
    askDialog.addEventListener("click", function (event) {
      if (event.target === askDialog) askDialog.close();
      var chip = event.target.closest("[data-ask-suggest]");
      if (chip) send(chip.textContent);
      var modeButton = event.target.closest("[data-ask-mode]");
      if (modeButton) setMode(modeButton.dataset.askMode);
      if (event.target.closest("[data-ask-close]")) askDialog.close();
    });
    $$("[data-ask-mode]").forEach(function (b, i, all) {
      b.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        var next = all[(i + (event.key === "ArrowRight" ? 1 : all.length - 1)) % all.length];
        setMode(next.dataset.askMode); next.focus();
      });
    });
  }

  // Delegated openers work for markup rendered later (search results, etc.).
  document.addEventListener("click", function (event) {
    var opener = event.target.closest("[data-ask-open]");
    if (opener) { event.preventDefault(); openAsk(opener.dataset.askSeed || ""); return; }
    var paletteOpener = event.target.closest("[data-palette-open]");
    if (paletteOpener) { event.preventDefault(); openPalette(); }
  });

  // Fetch the index on intent (hover, focus, or touch near search) rather than on
  // every page view, so readers who never search do not download it.
  var warm = function () { loadIndex().catch(function () {}); };
  $$("[data-palette-open], [data-ask-open], #atlas-hero-input").forEach(function (el) {
    ["pointerenter", "focus", "touchstart"].forEach(function (type) { el.addEventListener(type, warm, { once: true, passive: true }); });
  });
})();
