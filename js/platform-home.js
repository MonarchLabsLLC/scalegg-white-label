(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const switchboard = document.querySelector(".suite-switchboard");
  const apps = switchboard ? Array.from(switchboard.querySelectorAll(".suite-app")) : [];

  if (!switchboard || !apps.length || reducedMotion.matches) return;

  let activeIndex = 0;
  let cycleTimer;

  function highlightNext() {
    apps.forEach((app, index) => app.classList.toggle("is-highlighted", index === activeIndex));
    activeIndex = (activeIndex + 1) % apps.length;
  }

  function startCycle() {
    if (cycleTimer || document.hidden) return;
    highlightNext();
    cycleTimer = window.setInterval(highlightNext, 1700);
  }

  function stopCycle() {
    window.clearInterval(cycleTimer);
    cycleTimer = undefined;
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopCycle();
    else startCycle();
  });

  switchboard.addEventListener("pointerenter", stopCycle);
  switchboard.addEventListener("pointerleave", startCycle);
  startCycle();
})();
