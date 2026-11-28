/* Video Library (/videos/). See docs/video-library.md.
   - Plays a video in place: nothing loads from YouTube until the poster is clicked.
   - Switches videos without a full page load. Every link is a real page, so the
     library still works if this script does not run.
   - Opens and closes the "Choose a video" list on phones. */
(function () {
  "use strict";
  var stage = document.querySelector("[data-vl-stage]");
  var rail = document.querySelector("[data-vl-rail]");
  if (!stage || !rail) return;

  var ID_PATTERN = /^[\w-]{11}$/;
  var picker = rail.querySelector("[data-vl-picker]");
  var pickerName = rail.querySelector("[data-vl-picker-name]");
  var nav = rail.querySelector(".vl-nav");
  var request = 0;
  document.documentElement.classList.add("vl-js");

  function play(player) {
    var id = player.getAttribute("data-youtube-id");
    if (!ID_PATTERN.test(id || "")) return;
    var frame = document.createElement("div");
    frame.className = "vl-frame";
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
    iframe.title = player.getAttribute("data-title") || "Video";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    frame.appendChild(iframe);
    player.replaceWith(frame);
    iframe.focus();
  }

  function setOpen(open) {
    rail.classList.toggle("is-open", open);
    if (picker) picker.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function markCurrent(slug) {
    rail.querySelectorAll("a[data-vl-slug]").forEach(function (link) {
      if (link.getAttribute("data-vl-slug") === slug) {
        link.setAttribute("aria-current", "page");
        if (pickerName) pickerName.textContent = link.querySelector(".vl-item-name").textContent;
        keepInView(link);
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Scroll only the list, never the page.
  function keepInView(link) {
    if (!nav || nav.scrollHeight <= nav.clientHeight) return;
    var top = link.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    if (top < 48 || top > nav.clientHeight - 88) nav.scrollTop += top - nav.clientHeight / 2;
  }

  function show(url, push) {
    var mine = ++request;
    stage.classList.add("is-loading");
    fetch(url, { credentials: "same-origin" })
      .then(function (response) {
        if (!response.ok) throw new Error(String(response.status));
        return response.text();
      })
      .then(function (html) {
        if (mine !== request) return;
        var doc = new DOMParser().parseFromString(html, "text/html");
        var next = doc.querySelector("[data-vl-stage]");
        if (!next) throw new Error("no stage");
        stage.innerHTML = next.innerHTML;
        stage.setAttribute("data-vl-slug", next.getAttribute("data-vl-slug"));
        stage.classList.remove("is-loading");
        document.title = doc.title;
        if (push) history.pushState({ vl: true }, "", url);
        markCurrent(next.getAttribute("data-vl-slug"));
        setOpen(false);
        var top = stage.getBoundingClientRect().top;
        if (top < 72 || top > window.innerHeight * 0.5) window.scrollTo({ top: window.scrollY + top - 96, behavior: "auto" });
        var title = stage.querySelector(".vl-title");
        if (title && push) title.focus({ preventScroll: true });
      })
      .catch(function () {
        if (mine === request) location.href = url;
      });
  }

  document.addEventListener("click", function (event) {
    var poster = event.target.closest("[data-vl-player] .video-card-poster");
    if (poster) { play(poster.closest("[data-vl-player]")); return; }

    if (picker && event.target.closest("[data-vl-picker]")) { setOpen(!rail.classList.contains("is-open")); return; }

    var link = event.target.closest("a[data-vl-link]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!window.fetch || !window.DOMParser || !history.pushState) return;
    event.preventDefault();
    if (link.pathname === location.pathname) { setOpen(false); return; }
    show(link.href, true);
  });

  window.addEventListener("popstate", function () { show(location.href, false); });

  var current = rail.querySelector('a[aria-current="page"]');
  if (current) keepInView(current);
})();
