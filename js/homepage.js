(function () {
  "use strict";

  const root = document.querySelector("[data-work-modes]");
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll('[role="tab"][data-mode]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"][data-panel]'));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function selectMode(mode, focusTab) {
    tabs.forEach((tab) => {
      const selected = tab.dataset.mode === mode;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) tab.focus();
    });

    panels.forEach((panel) => {
      const selected = panel.dataset.panel === mode;
      panel.hidden = !selected;
      panel.classList.remove("is-entering");
      if (!selected || reducedMotion.matches) return;
      window.requestAnimationFrame(() => panel.classList.add("is-entering"));
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectMode(tab.dataset.mode, false));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
      selectMode(tabs[nextIndex].dataset.mode, true);
    });
  });

  selectMode(tabs.find((tab) => tab.getAttribute("aria-selected") === "true")?.dataset.mode || tabs[0].dataset.mode, false);

  document.querySelectorAll("[data-video-embed]").forEach((embed) => {
    const button = embed.querySelector("[data-video-play]");
    const frame = embed.querySelector("iframe[data-src]");
    if (!button || !frame) return;
    button.addEventListener("click", () => {
      frame.src = frame.dataset.src;
      frame.hidden = false;
      button.hidden = true;
    }, { once: true });
  });
})();
