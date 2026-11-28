// "The CRM Platform in 30 seconds" brand spot (css/brand-spot.css, scripts/add-brand-spot.js).
// - Plays muted, once, when at least half of it is on screen; pauses if it scrolls away.
// - "Watch with sound" (or a click on the video) restarts it from the top with sound and controls.
// - data-brand-spot-end="25" stops it early on the clean logo frame. Paid pages use this so
//   the spot's "Get Started, It's Free" end card never shows next to a paid order form.
// - No autoplay with reduced motion or Data Saver; the poster and the button stay.
(() => {
  const frames = document.querySelectorAll("[data-brand-spot]");
  if (!frames.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const FADE = 0.6;

  frames.forEach((frame) => {
    const video = frame.querySelector("video");
    const button = frame.querySelector("[data-brand-spot-sound]");
    const label = frame.querySelector("[data-brand-spot-label]");
    if (!video || !button) return;

    const endAt = parseFloat(frame.getAttribute("data-brand-spot-end")) || 0;
    const setState = (state) => frame.setAttribute("data-state", state);
    const state = () => frame.getAttribute("data-state") || "idle";
    const setLabel = (text) => { if (label) label.textContent = text; };

    const finish = () => {
      video.pause();
      if (endAt) video.currentTime = endAt;
      video.controls = false;
      video.muted = true;
      video.volume = 1;
      setState("done");
      setLabel("Watch again with sound");
    };

    const watchWithSound = () => {
      setState("user");
      video.muted = false;
      video.volume = 1;
      video.controls = true;
      video.currentTime = 0;
      const playing = video.play();
      if (playing) playing.catch(() => {});
    };

    video.addEventListener("ended", finish);
    video.addEventListener("timeupdate", () => {
      if (!endAt || state() === "done") return;
      const left = endAt - video.currentTime;
      if (left <= 0) {
        finish();
      } else if (left < FADE && !video.muted) {
        video.volume = Math.max(0, left / FADE);
      }
    });

    button.addEventListener("click", watchWithSound);
    video.addEventListener("click", (event) => {
      if (state() === "user") return;
      event.preventDefault();
      watchWithSound();
    });

    if (reduceMotion || saveData || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const current = state();
        if (current === "user" || current === "done") return;
        if (entry.isIntersecting) {
          video.muted = true;
          const playing = video.play();
          // Only an untouched spot becomes a preview: a tap on "Watch with sound" while the
          // muted play() is still loading must not be flipped back to preview mode.
          if (playing) playing.then(() => { if (state() === "idle") setState("preview"); }).catch(() => {});
        } else if (current === "preview") {
          video.pause();
        }
      });
    }, { threshold: 0.5 });
    observer.observe(frame);
  });
})();
