/* Homepage hero media slot. See docs/homepage-hero-video.md.
   With no data-video-src the poster (real product screens) stays as it is and
   this script does nothing. Set data-video-src on .home-hero-media to a YouTube
   URL or id, a Video (or other https) embed URL, or an .mp4/.webm file,
   and the 16:9 screen gets a real play button that loads the player in place. */
(function () {
  "use strict";

  var root = document.querySelector(".home-hero-media[data-video-src]");
  if (!root) return;
  var raw = (root.getAttribute("data-video-src") || "").trim();
  if (!raw) return;

  var screen = root.querySelector(".hhm-screen");
  if (!screen) return;
  var title = root.getAttribute("data-video-title") || "Introducing The CRM Platform";
  var duration = root.getAttribute("data-video-duration") || "";

  function youTubeId(value) {
    if (/^[\w-]{11}$/.test(value)) return value;
    var match = value.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i);
    return match ? match[1] : "";
  }

  function withParam(url, key, value) {
    if (new RegExp("[?&]" + key + "=").test(url)) return url;
    return url + (url.indexOf("?") === -1 ? "?" : "&") + key + "=" + value;
  }

  // Resolve the source once so a bad value never shows a play button.
  var source = null;
  var ytId = youTubeId(raw);
  if (ytId) {
    source = { kind: "iframe", src: "https://www.youtube-nocookie.com/embed/" + ytId + "?autoplay=1&rel=0&modestbranding=1&playsinline=1" };
  } else if (/^https:\/\/[^\s]+\.(mp4|webm)(\?[^\s]*)?$/i.test(raw) || /^\/[^\s]+\.(mp4|webm)(\?[^\s]*)?$/i.test(raw)) {
    source = { kind: "video", src: raw };
  } else if (/^https:\/\/[^\s]+$/i.test(raw)) {
    source = { kind: "iframe", src: withParam(raw, "autoplay", "1") };
  }
  if (!source) return;

  var label = "Play video: " + title + (duration ? " (" + duration + ")" : "");
  var play = document.createElement("button");
  play.type = "button";
  play.className = "hhm-play";
  play.setAttribute("aria-label", label);
  play.innerHTML = '<span class="hhm-play-badge"><span class="hhm-play-icon" aria-hidden="true"></span><span class="hhm-play-title"></span>' +
    (duration ? '<span class="hhm-play-time"></span>' : "") + "</span>";
  play.querySelector(".hhm-play-title").textContent = title;
  if (duration) play.querySelector(".hhm-play-time").textContent = duration;

  // The play button now owns the screen, so take the poster out of the tab order.
  var posterFrame = screen.querySelector(".shot-frame");
  if (posterFrame) { posterFrame.setAttribute("tabindex", "-1"); posterFrame.setAttribute("aria-hidden", "true"); }
  screen.appendChild(play);
  root.classList.add("has-video");

  play.addEventListener("click", function () {
    var player = document.createElement("div");
    player.className = "hhm-player";
    var media;
    if (source.kind === "video") {
      media = document.createElement("video");
      media.src = source.src;
      media.controls = true;
      media.autoplay = true;
      media.playsInline = true;
      media.setAttribute("title", title);
    } else {
      media = document.createElement("iframe");
      media.src = source.src;
      media.title = title;
      media.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
      media.allowFullscreen = true;
      media.referrerPolicy = "strict-origin-when-cross-origin";
    }
    player.appendChild(media);
    play.remove();
    screen.appendChild(player);
    root.classList.add("is-playing");
    if (media.focus) media.focus({ preventScroll: true });
  });
})();
