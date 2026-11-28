// Compare pages: By app / By solution switch, "only what's missing" filter,
// and the competitor plan picker that recalculates the yearly savings.
(function () {
  "use strict";

  const money = (value) => "$" + Math.round(Math.abs(value)).toLocaleString("en-US");

  function setView(scope, view) {
    scope.querySelectorAll("[data-cmp-view]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.cmpView === view));
    });
    scope.querySelectorAll("[data-cmp-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.cmpPanel !== view;
    });
    try { window.localStorage.setItem("scaleCompareView", view); } catch (error) { /* storage unavailable */ }
  }

  document.querySelectorAll("[data-cmp-scope]").forEach((scope) => {
    let saved = null;
    try { saved = window.localStorage.getItem("scaleCompareView"); } catch (error) { saved = null; }
    if (saved === "app" || saved === "solution") setView(scope, saved);

    scope.querySelectorAll("[data-cmp-view]").forEach((button) => {
      button.addEventListener("click", () => setView(scope, button.dataset.cmpView));
    });

    const missing = scope.querySelector("[data-cmp-missing]");
    if (missing) {
      missing.addEventListener("change", () => {
        scope.classList.toggle("cmp-only-missing", missing.checked);
      });
    }
  });

  document.querySelectorAll("[data-cmp-pricing]").forEach((pricing) => {
    const scaleAnnual = Number(pricing.dataset.scaleAnnual);
    const name = pricing.dataset.competitor;
    const savings = pricing.querySelector("[data-cmp-savings]");
    // The closing "Why The CRM Platform wins" section follows the same plan choice.
    const close = document.querySelector("[data-cmp-close]");
    const scopes = close ? [pricing, close] : [pricing];

    function choose(button) {
      pricing.querySelectorAll("[data-cmp-plan]").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      const annual = Number(button.dataset.annual);
      const diff = annual - scaleAnnual;
      const set = (selector, text) => scopes.forEach((scope) => scope.querySelectorAll(selector).forEach((node) => { node.textContent = text; }));

      if (close) {
        close.querySelectorAll("[data-cmp-close-mode]").forEach((node) => { node.hidden = node.dataset.cmpCloseMode !== (diff >= 0 ? "save" : "more"); });
        set("[data-cmp-close-amount]", money(Math.max(diff, 0)));
        set("[data-cmp-close-total]", money(annual + Number(close.dataset.addon || 0)));
      }

      set("[data-cmp-plan-name]", button.dataset.name);
      set("[data-cmp-plan-annual]", money(annual));
      set("[data-cmp-plan-sub]", button.dataset.sub);
      set("[data-cmp-plan-note]", button.dataset.note);
      // Mirrors savingsCopy() in scripts/build-compare-pages.js. When the plan
      // costs less than The CRM Platform, lead with what The CRM Platform adds, not the price gap.
      set("[data-cmp-savings-amount]", diff >= 0 ? money(diff) : pricing.dataset.missing);
      set("[data-cmp-savings-label]", diff >= 0 ? "You save every year" : "The CRM Platform adds");
      set("[data-cmp-savings-detail]", diff >= 0
        ? `with The CRM Platform instead of ${name} ${button.dataset.name}`
        : `capabilities ${name} doesn’t include, with all ${pricing.dataset.apps} apps and ${pricing.dataset.credits} AI credits a month`);
      if (savings) savings.dataset.direction = diff >= 0 ? "save" : "more";

      const max = Math.max(annual, scaleAnnual);
      const comp = pricing.querySelector('[data-cmp-bar="competitor"]');
      const scale = pricing.querySelector('[data-cmp-bar="scale"]');
      if (comp) comp.style.setProperty("--w", `${Math.max(4, (annual / max) * 100)}%`);
      if (scale) scale.style.setProperty("--w", `${Math.max(4, (scaleAnnual / max) * 100)}%`);
    }

    pricing.querySelectorAll("[data-cmp-plan]").forEach((button) => {
      button.addEventListener("click", () => choose(button));
    });
  });
})();
