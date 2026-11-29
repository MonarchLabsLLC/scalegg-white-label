/* Outreach Agent: hero motion graphic.
 *
 * A screen-recording style demo built from HTML, CSS and this file only.
 * The markup shell (frame, stage row, text alternative) is in
 * /outreach-agent/index.html; this file fills the frame, plays the
 * six stages, and keeps the tabs in sync.
 *
 * TABS: the one list to edit before publishing. Each tab must be true:
 *   mode "app"  = the story inside Outreach Agent itself (true for every customer).
 *   mode "chat" = the same story asked from the customer's own AI tool. That tool
 *                 connects over the app's MCP server (the workspace owner turns it on
 *                 in Settings > Team > AI tools), reads the workspace and prepares
 *                 changes; every change waits for a person, and it can never approve
 *                 or send email. No native plugin or marketplace listing is implied.
 * `note` is the small line under the frame. Set `show: false` to hide a tab.
 */
(function () {
  "use strict";

  /* Tab order: the three AI tools first, then the app itself.
     glyph is our own neutral mark (no logo artwork). skin picks the window drawn in frame(). */
  var TABS = [
    { id: "grok", label: "Grok Bot / Cursor", glyph: "◐", skin: "grok", mode: "chat", accent: "#8b7cf6", show: true,
      note: "Grok Bot / Cursor links up with Outreach Agent through MCP after the workspace owner enables it under Settings → Team → AI tools." },
    { id: "codex", label: "ChatGPT (Codex)", glyph: "◎", skin: "codex", mode: "chat", accent: "#10a37f", show: true,
      note: "ChatGPT (Codex) links up with Outreach Agent through MCP after the workspace owner enables it under Settings → Team → AI tools." },
    { id: "claude-code", label: "Claude Code", glyph: ">_", skin: "claude", mode: "chat", accent: "#d9673f", show: true,
      note: "Claude Code links up with Outreach Agent through MCP after the workspace owner enables it under Settings → Team → AI tools." },
    { id: "app", label: "Outreach Agent", glyph: "OA", skin: "app", mode: "app", accent: "#e331b6", show: true,
      note: "This runs in the app itself, so every customer gets it, whether or not an AI tool is connected." },
    { id: "superpowers", label: "The CRM Platform Superpowers", glyph: "S+", skin: "codex", mode: "chat", accent: "#6f4bd8", show: false,
      note: "Delivered by The CRM Platform Superpowers connector." }
  ];

  var STAGES = ["Learns your business", "Takes your leads", "Writes each email", "You approve", "Sends from your mailbox", "Handles replies"];

  /* Story beats. Types: ask (typed request), say (assistant line), step (spinner then check),
     card (result block, html), head (app section title), press (app approve click).
     In the AI-tool tabs every step is a real tool on the Outreach Agent MCP server
     (apps/web/src/features/suite/server/agent/tools.ts): read tools and prepare_* proposals.
     The AI tool can never approve, edit or send an email. */
  var CHAT = [
    [
      { t: "ask", text: "Review my outreach setup for cobaltroute.example.com." },
      { t: "step", label: "get_setup_status", meta: "website read · 2 mailboxes" },
      { t: "step", label: "get_offer", meta: "worded by you" },
      { t: "say", text: "Outreach Agent pulled this from your website. Edit any of it in the app and the emails follow." },
      { t: "card", html: kv([["Sells", "Route planning for cleaning crews"], ["Best customer", "Cleaning companies, 5 to 50 staff"], ["Free offer", "A route check of one week of jobs, back in two days"]]) }
    ],
    [
      { t: "ask", text: "Put today's Lead Finder leads into the Cleaning crews campaign." },
      { t: "step", label: "list_leads", meta: "36 from Lead Finder · 31 verified · 3 risky" },
      { t: "step", label: "list_campaigns", meta: "Cleaning crews" },
      { t: "step", label: "prepare_add_leads_to_campaign", meta: "34 leads · waits for your OK" },
      { t: "say", html: "<b>Waiting on your approval.</b> 34 leads, each with a real detail to open on. 2 are held back since their address is only a guess." },
      { t: "card", html: leadTable(true) }
    ],
    [
      { t: "ask", text: "Pull up the first emails in the Outbox." },
      { t: "step", label: "list_outbox", meta: "34 first emails waiting" },
      { t: "say", text: "Each lead gets three short emails from Outreach Agent. This is the first one, for Maya:" },
      { t: "card", html: draft(false) }
    ],
    [
      { t: "ask", text: "Approve everything and send it." },
      { t: "say", html: "I can’t. <b>Approving and sending are yours to do</b> in the Outbox, where each email sits beside the findings behind it." },
      { t: "card", html: '<div class="oad-cta"><span>Outbox · 34 waiting for you</span><span class="oad-keys"><kbd>A</kbd> approve <kbd>E</kbd> edit <kbd>R</kbd> reject</span></div>' }
    ],
    [
      { t: "ask", text: "How is sending going?" },
      { t: "step", label: "get_sending_status", meta: "running" },
      { t: "step", label: "list_mailboxes", meta: "2 connected" },
      { t: "say", text: "Once approved, emails leave from your own mailboxes on weekdays, during each lead’s office hours." },
      { t: "card", html: boxes() }
    ],
    [
      { t: "ask", text: "Do any replies need me?" },
      { t: "step", label: "list_conversations", meta: "5 replies sorted" },
      { t: "card", html: replies() },
      { t: "ask", text: "Move Maya over to CRM." },
      { t: "step", label: "prepare_hand_off_lead", meta: "waits for your OK" },
      { t: "say", html: "<b>Waiting on your approval.</b> Approve it in Outreach Agent and Maya goes to CRM along with the full thread." }
    ]
  ];

  var APP = [
    [
      { t: "head", text: "Your company" },
      { t: "step", label: "Read your website", meta: "cobaltroute.example.com" },
      { t: "step", label: "Write up what you sell", meta: "buyers, pains, objections" },
      { t: "step", label: "Suggest free offers", meta: "3 ideas, from real findings" },
      { t: "card", html: kv([["Sells", "Route planning for cleaning crews"], ["Best customer", "Cleaning companies, 5 to 50 staff"], ["Your offer", "A route check of one week of jobs, back in two days"]]) }
    ],
    [
      { t: "head", text: "Leads · sent from Lead Finder" },
      { t: "step", label: "Take in 36 leads", meta: "with their findings" },
      { t: "step", label: "Check every address", meta: "only verified and risky are written to" },
      { t: "step", label: "Check do-not-contact", meta: "nobody blocked slips through" },
      { t: "card", html: leadTable(false) }
    ],
    [
      { t: "head", text: "Writing · Maya Ortiz" },
      { t: "step", label: "Pick the strongest finding", meta: "books by phone only" },
      { t: "step", label: "Write three short emails", meta: "first one under 75 words" },
      { t: "step", label: "Run the send check", meta: "fixed rules, no AI" },
      { t: "card", html: draft(false) }
    ],
    [
      { t: "head", text: "Outbox · 34 waiting for you" },
      { t: "card", html: draft(true) },
      { t: "press" },
      { t: "card", html: '<div class="oad-ok">Approved. Scheduled for Tuesday, 9:40 in Maya’s office hours.</div>' }
    ],
    [
      { t: "head", text: "Sending" },
      { t: "step", label: "Warm up new mailboxes", meta: "before real volume" },
      { t: "step", label: "Pace each mailbox", meta: "inside its daily limit" },
      { t: "card", html: boxes() }
    ],
    [
      { t: "head", text: "Conversations" },
      { t: "step", label: "Match each reply", meta: "to the email it answers" },
      { t: "step", label: "Sort it and draft your answer", meta: "into the Outbox" },
      { t: "card", html: replies() },
      { t: "card", html: '<div class="oad-ok">Maya handed to CRM, with the whole thread as a note.</div>' }
    ]
  ];

  function kv(rows) {
    return '<dl class="oad-kv">' + rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>";
  }
  function leadTable(more) {
    var rows = [
      ["Sparrow Clean Co.", "Maya Ortiz, Owner", "Books by phone only", "Verified"],
      ["Tidewell Cleaning", "Theo Grant, Operations", "No online quote form", "Verified"],
      ["Brightside Office Care", "Lena Park, GM", "Serves 6 towns from one office", "Risky"]
    ];
    return '<table class="oad-table"><thead><tr><th>Company</th><th>Person</th><th>Opens with</th><th>Address</th></tr></thead><tbody>' +
      rows.map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + '</td><td><span class="oad-tag ' + (r[3] === "Risky" ? "is-risky" : "is-ok") + '">' + r[3] + "</span></td></tr>"; }).join("") +
      "</tbody></table>" + (more ? '<p class="oad-more">31 more</p>' : "");
  }
  function draft(withButtons) {
    return '<div class="oad-mail"><p class="oad-mail-to">To Maya Ortiz · Sparrow Clean Co. <span>Email 1 of 3</span></p>' +
      '<p class="oad-mail-subj">Routes at Sparrow Clean</p>' +
      "<p>Hi Maya, I saw that Sparrow takes bookings by phone only. We help cleaning companies plan each day’s routes.</p>" +
      "<p>Want a free route check of one week of your jobs? You’d have it back in two days.</p>" +
      '<p class="oad-mail-foot">Opt-out line and postal address added below</p>' +
      (withButtons ? '<div class="oad-btns"><span class="oad-btn oad-approve">Approve <kbd>A</kbd></span><span class="oad-btn">Edit <kbd>E</kbd></span><span class="oad-btn">Reject <kbd>R</kbd></span></div>' : "") +
      "</div>";
  }
  function boxes() {
    return '<div class="oad-boxes"><div><b>sam@cobaltroute-mail.example.com</b><span>18 of 30 sent today</span><span class="oad-tag is-ok">Ready</span></div>' +
      '<div><b>ana@cobaltroute-mail.example.com</b><span>Warmup, day 9</span><span class="oad-tag">Warming up</span></div></div>';
  }
  function replies() {
    return '<ul class="oad-replies"><li><b>Maya Ortiz</b><span>“Yes, send the route check.”</span><span class="oad-tag is-hot">Said yes</span></li>' +
      '<li><b>Theo Grant</b><span>“What does it cost after that?”</span><span class="oad-tag">Question</span></li>' +
      '<li><b>Lena Park</b><span>“Please take me off your list.”</span><span class="oad-tag is-stop">Opt-out</span></li></ul>';
  }

  /* Window chrome for each skin. Drawn here in HTML and CSS: general layout and colour
     mood of each tool, our own glyphs, no logo files. The screen and input are the same in all. */
  var CONNECTED = '<span class="oad-conn"><i aria-hidden="true"></i>Outreach Agent<em>Connected</em></span>';
  var SCREEN = '<div class="oad-screen"></div>';
  function composer(ph, extra) {
    return '<div class="oad-input"><span class="oad-input-text"></span><span class="oad-caret"></span><span class="oad-input-ph">' + ph + "</span>" + (extra || "") + '<span class="oad-send"></span></div>';
  }
  function lights() { return '<span class="oad-lights" aria-hidden="true"><i></i><i></i><i></i></span>'; }
  function frame(t) {
    if (t.skin === "grok") {
      var bots = [["Rook", "Working on your outreach", "Now", "#8b7cf6", true], ["Penn", "Two invoices are overdue", "8:12", "#f2a93b"], ["Vale", "Crew schedule is ready", "7:40", "#3fbf7f"], ["Juno", "Weekly report drafted", "Mon", "#e0566b"]];
      return '<div class="oad-side">' + lights() + '<p class="oad-search">Search</p><p class="oad-side-h">Bots</p><ul class="oad-bots">' +
        bots.map(function (b) { return '<li' + (b[4] ? ' class="is-on"' : "") + '><span class="oad-av" style="--c:' + b[3] + '"></span><b>' + b[0] + "<small>" + b[2] + "</small></b><span>" + b[1] + "</span></li>"; }).join("") +
        '</ul></div><div class="oad-main"><div class="oad-bar"><span class="oad-who"><span class="oad-av" style="--c:#8b7cf6"></span>Rook</span></div>' + SCREEN +
        composer("Message Rook…", CONNECTED) + '</div><aside class="oad-panel"><div class="oad-mini"><i></i><i></i><i></i></div><p class="oad-cap">Rook’s screen</p>' +
        '<p class="oad-side-h">Routines</p><ul class="oad-routines"><li><b>Morning outreach check</b><span>Weekdays at 8:00</span></li><li><b>Reply check</b><span>Every 2 hours</span></li></ul>' +
        '<p class="oad-side-h">Connected apps</p><p class="oad-app-line"><b>Outreach Agent</b><span>Connected · MCP</span></p></aside>';
    }
    if (t.skin === "codex") {
      return '<div class="oad-side"><p class="oad-side-title"><span class="oad-glyph">◎</span></p><ul class="oad-menu"><li>New chat</li><li>Search chats</li><li>Codex</li><li>Apps</li></ul><p class="oad-side-h">Chats</p><ul class="oad-menu"><li class="is-on">Outreach for Cobalt Route</li><li>Quarterly plan</li><li>Fix the invoice export</li></ul></div>' +
        '<div class="oad-main"><div class="oad-bar"><span>ChatGPT <span class="oad-caretdown" aria-hidden="true"></span></span><span class="oad-share">Share</span></div>' + SCREEN +
        composer("Ask anything", CONNECTED) + "</div>";
    }
    if (t.skin === "claude") {
      return '<div class="oad-main"><div class="oad-bar">' + lights() + '<span class="oad-term-title">cobalt-route — claude</span></div>' +
        '<div class="oad-welcome"><b>✻ Claude Code</b><span>cwd: ~/cobalt-route</span></div>' + SCREEN +
        composer("", "") + '<p class="oad-status"><span>? for shortcuts</span>' + CONNECTED + "</p></div>";
    }
    return '<div class="oad-side"><p class="oad-side-title">Outreach Agent</p><ul class="oad-side-app"><li>Today</li><li>Outbox</li><li>Conversations</li><li>Leads</li><li>Campaigns</li><li>Your company</li></ul></div>' +
      '<div class="oad-main"><div class="oad-bar"><span>Cobalt Route · outreach</span></div>' + SCREEN + composer("", "") + "</div>";
  }

  var root = document.querySelector("[data-oa-demo]");
  if (!root) return;
  var frameEl = root.querySelector(".oad-frame");
  var tabsEl = root.querySelector(".oad-tabs");
  var stageBtns = Array.prototype.slice.call(root.querySelectorAll(".oad-stage"));
  var noteEl = root.querySelector(".oad-note");
  var pauseBtn = root.querySelector(".oad-pause");
  var screen, inputEl;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var tabs = TABS.filter(function (t) { return t.show; });
  var tab = tabs[0];
  var stage = 0;
  var run = 0;            // bumps on every jump, cancelling the old timeline
  var userPaused = false;
  var userPicked = false; // once a visitor picks a tab, the demo stays on it
  var visible = false;
  var timer = null;
  var waiters = [];

  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function playing() { return visible && !userPaused && !document.hidden && !reduce.matches; }

  /* A pausable wait: time only runs while the demo is playing. */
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

  function node(beat) {
    var el = document.createElement("div");
    el.className = "oad-beat oad-" + beat.t;
    if (beat.t === "ask") el.innerHTML = '<p class="oad-bubble"></p>';
    else if (beat.t === "say") el.innerHTML = "<p>" + (beat.html ? beat.html : esc(beat.text)) + "</p>";
    else if (beat.t === "step" && tab.mode === "chat") el.innerHTML = '<span class="oad-tick" aria-hidden="true"></span><b><small>outreach-agent</small>' + beat.label + "</b><span>" + beat.meta + "</span>";
    else if (beat.t === "step") el.innerHTML = '<span class="oad-tick" aria-hidden="true"></span><b>' + beat.label + "</b><span>" + beat.meta + "</span>";
    else if (beat.t === "card") el.innerHTML = beat.html;
    else if (beat.t === "head") el.innerHTML = "<p>" + beat.text + "</p>";
    return el;
  }

  var SIDE = ["Your company", "Leads", "Outbox", "Outbox", "Today", "Conversations"];
  function setProgress(i, frac) {
    Array.prototype.forEach.call(root.querySelectorAll(".oad-side-app li"), function (li) { li.classList.toggle("is-on", li.textContent === SIDE[i]); });
    stageBtns.forEach(function (b, n) {
      b.classList.toggle("is-active", n === i);
      b.classList.toggle("is-done", n < i);
      b.setAttribute("aria-current", n === i ? "step" : "false");
      b.style.setProperty("--oad-fill", n < i ? 1 : n === i ? frac : 0);
    });
  }

  function staticStage(i) {
    screen.innerHTML = "";
    (tab.mode === "app" ? APP : CHAT)[i].forEach(function (beat) {
      if (beat.t === "press") return;
      var el = node(beat);
      if (beat.t === "ask") el.querySelector(".oad-bubble").textContent = beat.text;
      el.classList.add("is-in", "is-done");
      screen.appendChild(el);
    });
    setProgress(i, 1);
  }

  async function play(i) {
    var myRun = ++run;
    stage = i;
    screen.innerHTML = "";
    if (inputEl) inputEl.textContent = "";
    var beats = (tab.mode === "app" ? APP : CHAT)[i];
    var total = beats.length, done = 0;
    setProgress(i, 0.04);
    kick();
    for (var b = 0; b < beats.length; b++) {
      var beat = beats[b];
      if (myRun !== run) return;
      if (beat.t === "press") {
        var btn = screen.querySelector(".oad-approve");
        if (btn) btn.classList.add("is-pressed");
        if (!(await wait(700, myRun))) return;
        done++; setProgress(i, done / total);
        continue;
      }
      if (beat.t === "ask") {
        // Type into the composer, then "send" it into the thread.
        for (var c = 1; c <= beat.text.length; c++) {
          if (inputEl) inputEl.textContent = beat.text.slice(0, c);
          if (!(await wait(c === 1 ? 260 : 26, myRun))) return;
        }
        if (!(await wait(320, myRun))) return;
        if (inputEl) inputEl.textContent = "";
      }
      var el = node(beat);
      if (beat.t === "ask") el.querySelector(".oad-bubble").textContent = beat.text;
      screen.appendChild(el);
      void el.offsetWidth;
      el.classList.add("is-in");
      if (beat.t === "step") {
        if (!(await wait(820, myRun))) return;
        el.classList.add("is-done");
        if (!(await wait(260, myRun))) return;
      } else {
        if (!(await wait(beat.t === "card" ? 1300 : 800, myRun))) return;
      }
      done++; setProgress(i, done / total);
    }
    if (!(await wait(2600, myRun))) return;
    var next = (i + 1) % STAGES.length;
    // After the last stage, move on to the next tab unless the visitor chose one.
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
    root.dataset.mode = t.mode;
    root.dataset.skin = t.skin;
    frameEl.dataset.skin = t.skin;
    frameEl.innerHTML = frame(t);
    screen = frameEl.querySelector(".oad-screen");
    inputEl = frameEl.querySelector(".oad-input-text");
    if (noteEl) noteEl.textContent = t.note;
    Array.prototype.forEach.call(tabsEl.children, function (b) {
      var on = b.dataset.tab === t.id;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    go(stage);
  }

  // Tabs from the data array.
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

  root.classList.add("is-live");
  // Reduced motion starts on the last stage as a still frame; motion starts at stage one.
  stage = reduce.matches ? STAGES.length - 1 : 0;
  selectTab(tab);
})();
