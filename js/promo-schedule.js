/* Launch promos and countdowns are not used in this build. Intentionally a no-op. */
(function (root) {
  "use strict";
  var api = { current: function () { return { id: "evergreen" }; }, apply: function () {}, watch: function () {}, phaseAt: function () { return { id: "evergreen" }; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.ScalePromo = api;
})(typeof window !== "undefined" ? window : globalThis);
