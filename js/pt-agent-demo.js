/* Premium Templates: "For your agent" motion graphic (/premium-templates/#for-your-agent).
 *
 * Same engine and window parts as the Outreach Agent demo (js/oa-hero-demo.js,
 * css/oa-hero-demo.css), with a template preview pane on the right of every window.
 * The markup shell (tabs, frame, stage row, text alternative) is in
 * /premium-templates/index.html; this file fills the frame and plays the five stages.
 *
 * TABS: the one list to edit. glyph is our own neutral mark (no logo artwork); skin picks the
 * window drawn in frame(). Every tab tells the same true story: the member copies the
 * "For your agent" prompt in Pages, pastes it into their agent, and the agent fetches
 * the template through the prompt's private link (valid 24 hours) and builds from it.
 */
(function () {
  "use strict";

  var TABS = [
    { id: "grok", label: "Grokbot (Cursor)", glyph: "◐", skin: "grok", accent: "#8b7cf6", bot: "Rook",
      note: "Shown in Grokbot (Cursor). Drop the prompt into any agent that can open a link, or download the files and give them to it." },
    { id: "claude", label: "Claude Code desktop", glyph: "✻", skin: "claudedesk", accent: "#d9673f", bot: "Claude",
      note: "Shown in Claude Code desktop. Drop the prompt into any agent that can open a link, or download the files and give them to it." },
    { id: "codex", label: "ChatGPT (Codex) Desktop", glyph: "◎", skin: "codex", accent: "#10a37f", bot: "Codex",
      note: "Shown in ChatGPT (Codex) Desktop. Drop the prompt into any agent that can open a link, or download the files and give them to it." }
  ];

  var STAGES = ["Copy the prompt", "Paste it in", "It reads the template", "It builds your pages", "Preview and ship"];

  var PROMPT = "Use this Pages template to build my funnel: Lumen Coaching Funnel (5 steps). Leave the layout and design as they are. Rewrite each step to fit my 6-week sleep program. Template files: app.example.com/api/public/agent-export/7f3a… (private link, 24 hours)";

  /* Story beats. Types: note (muted line), ask (typed request), say (assistant line),
     step (spinner then check), card (html), pv (set the preview pane: library, copied, blank, 1-5, done). */
  var BEATS = [
    [
      { t: "pv", v: "library" },
      { t: "note", text: "In Pages: Premium Funnels → Lumen Coaching Funnel → For your agent" },
      { t: "pv", v: "copied", wait: 1600 },
      { t: "note", text: "The prompt is copied, along with a private link covering all five steps." }
    ],
    [
      { t: "pv", v: "copied" },
      { t: "ask", text: PROMPT }
    ],
    [
      { t: "pv", v: "blank" },
      { t: "step", label: "Open the template link", meta: "5 pages · HTML · DESIGN.md" },
      { t: "step", label: "Read DESIGN.md", meta: "colors, fonts, spacing, rules" },
      { t: "say", html: "Understood. <b>Five pages</b>: opt-in, sales, checkout, upsell and thank-you. The design stays untouched, and I’ll write fresh copy for your sleep program." }
    ],
    [
      { t: "step", label: "Write app/page.tsx", meta: "opt-in" },
      { t: "pv", v: "1" },
      { t: "step", label: "Write app/sales/page.tsx", meta: "sales page" },
      { t: "pv", v: "2" },
      { t: "step", label: "Write app/checkout/page.tsx", meta: "checkout" },
      { t: "pv", v: "3" },
      { t: "step", label: "Write upsell and thank-you", meta: "2 pages" },
      { t: "pv", v: "4" }
    ],
    [
      { t: "step", label: "Start the preview", meta: "localhost:3000" },
      { t: "pv", v: "done" },
      { t: "say", html: "<b>The funnel is built.</b> It keeps the premium design, with each step written around your offer. Should I deploy it?" },
      { t: "card", html: '<ul class="pad-pages"><li>Opt-in</li><li>Sales</li><li>Checkout</li><li>Upsell</li><li>Thank-you</li></ul>' }
    ]
  ];
  /* The preview the stage starts from when a visitor jumps to it (and the still frame for reduced motion). */
  var START_PV = ["library", "copied", "blank", "blank", "4"];
  var END_PV = ["copied", "copied", "blank", "4", "done"];

  function lights() { return '<span class="oad-lights" aria-hidden="true"><i></i><i></i><i></i></span>'; }
  function composer(ph) {
    return '<div class="oad-input"><span class="oad-input-text"></span><span class="oad-caret"></span><span class="oad-input-ph">' + ph + '</span><span class="oad-send"></span></div>';
  }
  var SCREEN = '<div class="oad-screen"></div>';

  /* The template preview: a small browser. Its page is the template being built. */
  function preview() {
    return '<aside class="pad-pv" data-pv="library"><div class="pad-pv-bar"><span class="pad-pv-dots"><i></i><i></i><i></i></span><span class="pad-pv-url"></span></div>' +
      '<div class="pad-pv-body">' +
        '<div class="pad-lib"><p class="pad-lib-crumb">Premium Funnels</p><div class="pad-lib-card"><span class="pad-lib-thumb"></span><b>Lumen Coaching Funnel</b><small>5 steps · Coaching</small></div>' +
          '<span class="pad-lib-btn">For your agent ▾</span>' +
          '<ul class="pad-lib-menu"><li class="is-hot">Copy prompt for your agent</li><li>Download funnel (.zip)</li><li>Download HTML</li></ul>' +
          '<span class="pad-lib-toast">✓ Prompt copied</span></div>' +
        '<div class="pad-blank"><span class="pad-spin"></span>Waiting for the first page…</div>' +
        '<div class="pad-site">' +
          '<ol class="pad-steps"><li data-n="1">Opt-in</li><li data-n="2">Sales</li><li data-n="3">Checkout</li><li data-n="4">Upsell</li><li data-n="4">Thanks</li></ol>' +
          '<div class="pad-s pad-nav" data-n="1"><b>☾ Lumen Sleep</b><span>Program</span><span>Stories</span><em>Join</em></div>' +
          '<div class="pad-s pad-hero" data-n="1"><div><small>Free 6-week plan</small><h4>Sleep through the night in six weeks.</h4><p>A gentle, coach-led program for busy people who wake at 3 a.m.</p><em>Get the free sleep plan</em></div><span class="pad-moon"></span></div>' +
          '<div class="pad-s pad-feats" data-n="2"><span><b>Week 1</b>Reset your rhythm</span><span><b>Week 3</b>Quiet the mind</span><span><b>Week 6</b>Wake rested</span></div>' +
          '<div class="pad-s pad-quote" data-n="3"><p>“First full night in two years.”</p><small>Dana R., program member</small></div>' +
          '<div class="pad-s pad-cta" data-n="4"><b>Start tonight for $49</b><em>Join the program</em></div>' +
        '</div>' +
      '</div><span class="pad-live">● Live preview</span></aside>';
  }

  function frame(t) {
    if (t.skin === "grok") {
      var bots = [["Rook", "Building your funnel", "Now", "#8b7cf6", true], ["Penn", "Two invoices are overdue", "8:12", "#f2a93b"], ["Vale", "Crew schedule is ready", "7:40", "#3fbf7f"], ["Juno", "Weekly report drafted", "Mon", "#e0566b"]];
      return '<div class="oad-side">' + lights() + '<p class="oad-search">Search</p><p class="oad-side-h">Bots</p><ul class="oad-bots">' +
        bots.map(function (b) { return "<li" + (b[4] ? ' class="is-on"' : "") + '><span class="oad-av" style="--c:' + b[3] + '"></span><b>' + b[0] + "<small>" + b[2] + "</small></b><span>" + b[1] + "</span></li>"; }).join("") +
        '</ul></div><div class="oad-main"><div class="oad-bar"><span class="oad-who"><span class="oad-av" style="--c:#8b7cf6"></span>Rook</span></div>' + SCREEN +
        composer("Message Rook…") + "</div>" + preview();
    }
    if (t.skin === "codex") {
      return '<div class="oad-side"><p class="oad-side-title"><span class="oad-glyph">◎</span></p><ul class="oad-menu"><li>New chat</li><li>Search chats</li><li class="is-on">Codex</li><li>Apps</li></ul><p class="oad-side-h">Tasks</p><ul class="oad-menu"><li class="is-on">Sleep program funnel</li><li>Fix the invoice export</li><li>Quarterly plan</li></ul></div>' +
        '<div class="oad-main"><div class="oad-bar"><span>Codex <span class="oad-caretdown" aria-hidden="true"></span></span><span class="oad-share">sleep-funnel</span></div>' + SCREEN +
        composer("Ask Codex anything") + "</div>" + preview();
    }
    /* Claude Code Desktop: sessions on the left, the conversation, the preview pane on the right. */
    return '<div class="oad-side">' + lights() + '<p class="pad-new">＋ New session</p><p class="oad-side-h">Sessions</p><ul class="oad-menu"><li class="is-on">Sleep program funnel</li><li>Landing page tweaks</li><li>Blog import</li></ul><p class="pad-repo">~/sleep-funnel</p></div>' +
      '<div class="oad-main"><div class="oad-bar"><span><span class="pad-claude">✻</span> Sleep program funnel</span><span class="oad-share">main</span></div>' + SCREEN +
      composer("Reply to Claude…") + "</div>" + preview();
  }

  var root = document.querySelector("[data-pt-agent-demo]");
  if (!root) return;
  var frameEl = root.querySelector(".oad-frame");
  var tabsEl = root.querySelector(".oad-tabs");
  var stageBtns = Array.prototype.slice.call(root.querySelectorAll(".oad-stage"));
  var noteEl = root.querySelector(".oad-note");
  var pauseBtn = root.querySelector(".oad-pause");
  var screen, inputEl, pvEl;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var tabs = TABS;
  var tab = tabs[0];
  var stage = 0;
  var run = 0;
  var userPaused = false;
  var userPicked = false;
  var visible = false;
  var timer = null;
  var waiters = [];

  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function playing() { return visible && !userPaused && !document.hidden && !reduce.matches; }

  function wait(ms, myRun) {
    return new Promise(function (resolve) {
      var left = ms, start = 0;
      var w = { tick: function () {
        if (myRun !== run) { drop(); resolve(false); return; }
        if (!playing()) { start = 0; return; }
        var now = performance.now();
        if (start) left -= now - start;
        start = now;
        if (left <= 0) { drop(); resolve(true); }
      } };
      function drop() { var k = waiters.indexOf(w); if (k > -1) waiters.splice(k, 1); }
      waiters.push(w);
      w.tick();
      kick();
    });
  }
  function pump() {
    waiters.slice().forEach(function (w) { w.tick(); });
    timer = waiters.length ? requestAnimationFrame(pump) : null;
  }
  function kick() { if (!timer) timer = requestAnimationFrame(pump); }

  function setPreview(v) {
    if (!pvEl) return;
    var level = v === "done" ? 5 : /^\d$/.test(v) ? Number(v) : 0;
    pvEl.dataset.pv = v === "library" || v === "copied" || v === "blank" ? v : "site";
    pvEl.classList.toggle("is-copied", v === "copied");
    pvEl.classList.toggle("is-done", v === "done");
    pvEl.querySelector(".pad-pv-url").textContent = v === "library" || v === "copied" ? "app.example.com/editor" : "localhost:3000";
    Array.prototype.forEach.call(pvEl.querySelectorAll("[data-n]"), function (el) { el.classList.toggle("is-on", Number(el.dataset.n) <= level); });
  }

  function node(beat) {
    var el = document.createElement("div");
    el.className = "oad-beat oad-" + beat.t;
    if (beat.t === "ask") el.innerHTML = '<p class="oad-bubble"></p>';
    else if (beat.t === "say") el.innerHTML = '<p><span class="pad-who">' + tab.bot + "</span>" + beat.html + "</p>";
    else if (beat.t === "note") el.innerHTML = "<p>" + esc(beat.text) + "</p>";
    else if (beat.t === "step") el.innerHTML = '<span class="oad-tick" aria-hidden="true"></span><b>' + beat.label + "</b><span>" + beat.meta + "</span>";
    else if (beat.t === "card") el.innerHTML = beat.html;
    return el;
  }

  function setProgress(i, frac) {
    stageBtns.forEach(function (b, n) {
      b.classList.toggle("is-active", n === i);
      b.classList.toggle("is-done", n < i);
      b.setAttribute("aria-current", n === i ? "step" : "false");
      b.style.setProperty("--oad-fill", n < i ? 1 : n === i ? frac : 0);
    });
  }

  function staticStage(i) {
    screen.innerHTML = "";
    BEATS[i].forEach(function (beat) {
      if (beat.t === "pv") return;
      var el = node(beat);
      if (beat.t === "ask") el.querySelector(".oad-bubble").textContent = beat.text;
      el.classList.add("is-in", "is-done");
      screen.appendChild(el);
    });
    setPreview(END_PV[i]);
    setProgress(i, 1);
  }

  async function play(i) {
    var myRun = ++run;
    stage = i;
    screen.innerHTML = "";
    if (inputEl) inputEl.textContent = "";
    setPreview(START_PV[i]);
    var beats = BEATS[i];
    var total = beats.length, done = 0;
    setProgress(i, 0.04);
    kick();
    for (var b = 0; b < beats.length; b++) {
      var beat = beats[b];
      if (myRun !== run) return;
      if (beat.t === "pv") {
        if (beat.wait && !(await wait(beat.wait, myRun))) return;
        setPreview(beat.v);
        if (!(await wait(beat.v === "library" ? 700 : 500, myRun))) return;
        done++; setProgress(i, done / total);
        continue;
      }
      if (beat.t === "ask") {
        for (var c = 1; c <= beat.text.length; c += 2) {
          if (inputEl) inputEl.textContent = beat.text.slice(0, c);
          if (!(await wait(c === 1 ? 260 : 18, myRun))) return;
        }
        if (inputEl) inputEl.textContent = beat.text;
        if (!(await wait(420, myRun))) return;
        if (inputEl) inputEl.textContent = "";
      }
      var el = node(beat);
      if (beat.t === "ask") el.querySelector(".oad-bubble").textContent = beat.text;
      screen.appendChild(el);
      void el.offsetWidth;
      el.classList.add("is-in");
      if (beat.t === "step") {
        if (!(await wait(900, myRun))) return;
        el.classList.add("is-done");
        if (!(await wait(240, myRun))) return;
      } else {
        if (!(await wait(beat.t === "card" ? 1400 : 1100, myRun))) return;
      }
      done++; setProgress(i, done / total);
    }
    if (!(await wait(2400, myRun))) return;
    var next = (i + 1) % STAGES.length;
    if (next === 0 && !userPicked) { stage = 0; selectTab(tabs[(tabs.indexOf(tab) + 1) % tabs.length]); return; }
    play(next);
  }

  function go(i) {
    if (reduce.matches) { run++; stage = i; staticStage(i); return; }
    play(i);
  }

  function selectTab(t) {
    tab = t;
    root.style.setProperty("--oad-accent", t.accent);
    root.dataset.skin = t.skin;
    frameEl.dataset.skin = t.skin;
    frameEl.innerHTML = frame(t);
    screen = frameEl.querySelector(".oad-screen");
    inputEl = frameEl.querySelector(".oad-input-text");
    pvEl = frameEl.querySelector(".pad-pv");
    if (noteEl) noteEl.textContent = t.note;
    Array.prototype.forEach.call(tabsEl.children, function (b) {
      var on = b.dataset.tab === t.id;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    go(stage);
  }

  tabsEl.innerHTML = "";
  tabs.forEach(function (t, n) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.dataset.tab = t.id;
    b.innerHTML = '<span class="oad-mark" aria-hidden="true">' + esc(t.glyph) + "</span>" + esc(t.label);
    b.addEventListener("click", function () { userPicked = true; selectTab(t); });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      var next = tabs[(n + d + tabs.length) % tabs.length];
      userPicked = true;
      selectTab(next);
      tabsEl.querySelector('[data-tab="' + next.id + '"]').focus();
    });
    tabsEl.appendChild(b);
  });

  stageBtns.forEach(function (b, n) { b.addEventListener("click", function () { userPicked = true; go(n); }); });

  if (pauseBtn) pauseBtn.addEventListener("click", function () {
    userPaused = !userPaused;
    pauseBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
    pauseBtn.querySelector("span").textContent = userPaused ? "Play" : "Pause";
    root.classList.toggle("is-paused", userPaused);
    kick();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; kick(); }, { threshold: 0.25 }).observe(root);
  } else visible = true;
  document.addEventListener("visibilitychange", kick);
  reduce.addEventListener && reduce.addEventListener("change", function () { go(stage); });

  /* Test hook: ?pad-stage=N&pad-tab=id shows that stage as a still frame (used for screenshots). */
  var q = new URLSearchParams(location.search);
  var qTab = q.get("pad-tab"), qStage = q.get("pad-stage");
  if (qTab) { tab = tabs.filter(function (x) { return x.id === qTab; })[0] || tab; userPicked = true; }

  root.classList.add("is-live");
  stage = reduce.matches ? STAGES.length - 1 : 0;
  if (qStage !== null && /^[0-4]$/.test(qStage)) {
    stage = Number(qStage);
    root.style.setProperty("--oad-accent", tab.accent);
    root.dataset.skin = tab.skin;
    frameEl.dataset.skin = tab.skin;
    frameEl.innerHTML = frame(tab);
    screen = frameEl.querySelector(".oad-screen");
    inputEl = frameEl.querySelector(".oad-input-text");
    pvEl = frameEl.querySelector(".pad-pv");
    if (noteEl) noteEl.textContent = tab.note;
    Array.prototype.forEach.call(tabsEl.children, function (b) { b.setAttribute("aria-selected", b.dataset.tab === tab.id ? "true" : "false"); });
    run++;
    staticStage(stage);
    return;
  }
  selectTab(tab);
})();
