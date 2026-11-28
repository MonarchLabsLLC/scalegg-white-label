/* Homepage hero rotor: moves the headline word and the app screen together.
   A true loop: a copy of the cards sits on each side, so the last card shows to
   the left of the first and the strip keeps rolling forward past the end. Once
   it lands on a copy it jumps, unseen, to the matching real card.
   Auto-advances, pauses on hover or focus, and any app name jumps straight to
   its screen. With reduced motion it stays put until someone clicks. */
(function () {
  "use strict";
  var root = document.querySelector("[data-home-rotor]");
  var word = document.querySelector("[data-rotor-word]");
  if (!root || !word) return;

  var track = root.querySelector(".home-rotor-track");
  var originals = Array.prototype.slice.call(track.querySelectorAll(".home-rotor-slide"));
  var tabs = Array.prototype.slice.call(root.querySelectorAll(".home-rotor-tab"));
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var count = originals.length;
  var position = 0;
  var timer = null;
  var DELAY = 3800;

  function makeCopy(slide, i) {
    var copy = slide.cloneNode(true);
    copy.classList.remove("is-active");
    copy.setAttribute("data-slide", i);
    copy.setAttribute("aria-hidden", "true");
    copy.querySelector("img").alt = "";
    Array.prototype.forEach.call(copy.querySelectorAll("a"), function (link) { link.setAttribute("tabindex", "-1"); });
    return copy;
  }

  var before = document.createDocumentFragment();
  var after = document.createDocumentFragment();
  originals.forEach(function (slide, i) {
    slide.setAttribute("data-slide", i);
    before.appendChild(makeCopy(slide, i));
    after.appendChild(makeCopy(slide, i));
  });
  track.insertBefore(before, track.firstChild);
  track.appendChild(after);
  var slides = Array.prototype.slice.call(track.querySelectorAll(".home-rotor-slide"));

  function wrap(n) { return ((n % count) + count) % count; }

  function paint() {
    var active = position + count;
    track.style.setProperty("--index", active);
    slides.forEach(function (slide, i) {
      slide.classList.toggle("is-active", i === active);
    });
  }

  function settle() {
    if (position >= 0 && position < count) return;
    position = wrap(position);
    track.classList.add("is-jumping");
    paint();
    void track.offsetWidth;
    track.classList.remove("is-jumping");
  }

  function move(step) {
    settle();
    position += step;
    paint();
    var current = wrap(position);
    tabs.forEach(function (tab, i) {
      tab.setAttribute("aria-pressed", i === current ? "true" : "false");
    });
    revealTab(tabs[current]);
    originals.forEach(function (slide, i) {
      slide.setAttribute("aria-hidden", i === current ? "false" : "true");
    });
    var text = originals[current].getAttribute("data-word");
    if (reduced) { word.textContent = text; settle(); return; }
    word.classList.add("is-changing");
    window.setTimeout(function () {
      word.textContent = text;
      word.classList.remove("is-changing");
    }, 280);
  }

  // When the tab row is a swipe strip, scroll only the strip so the active tab stays visible.
  function revealTab(tab) {
    var row = tab && tab.closest(".home-rotor-tabs");
    if (!row || row.scrollWidth <= row.clientWidth + 1) return;
    var r = row.getBoundingClientRect();
    var t = tab.getBoundingClientRect();
    if (t.left >= r.left + 28 && t.right <= r.right - 28) return;
    var left = row.scrollLeft + (t.left - r.left) - (r.width - t.width) / 2;
    if (typeof row.scrollTo === "function") row.scrollTo({ left: left, behavior: reduced ? "auto" : "smooth" });
    else row.scrollLeft = left;
  }

  function goTo(target) {
    var step = wrap(target - position);
    if (step > count / 2) step -= count;
    move(step);
  }

  function stop() { window.clearInterval(timer); timer = null; }
  function start() {
    if (reduced || timer || document.hidden) return;
    timer = window.setInterval(function () { move(1); }, DELAY);
  }

  track.addEventListener("transitionend", function (event) {
    if (event.target === track && event.propertyName === "transform") settle();
  });

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { stop(); goTo(i); });
  });
  track.addEventListener("click", function (event) {
    var slide = event.target.closest(".home-rotor-slide");
    if (!slide || slide.classList.contains("is-active")) return;
    stop();
    goTo(Number(slide.getAttribute("data-slide")));
  });

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });

  var startX = null;
  root.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; stop(); }, { passive: true });
  root.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var moved = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(moved) > 40) move(moved < 0 ? 1 : -1);
    start();
  }, { passive: true });

  window.addEventListener("load", function () {
    slides.forEach(function (slide) { slide.querySelector("img").loading = "eager"; });
  });

  track.classList.add("is-jumping");
  move(0);
  void track.offsetWidth;
  track.classList.remove("is-jumping");
  start();
})();
