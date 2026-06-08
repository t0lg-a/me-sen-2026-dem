(function () {
  "use strict";

  var btn = document.querySelector("[data-vh-demo]");
  var out = document.querySelector("[data-vh-count]");
  if (!btn || !out) return;

  var clicks = 0;
  btn.addEventListener("click", function () {
    clicks += 1;
    out.textContent = clicks + (clicks === 1 ? " click" : " clicks");
  });
})();
