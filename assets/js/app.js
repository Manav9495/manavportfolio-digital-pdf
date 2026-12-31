/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/*!
 * Manav Tyagi — Digital Portfolio PDF · page behaviour
 * Renders the 8 A4 portfolio sheets from portfolio-data.js, mounts the
 * Lightfall WebGL2 backdrop, fits sheets to the container on desktop,
 * manages zoom (50–200%) and page-jump navigation.
 *
 * Owner: Manav Tyagi · https://manavportfolio.in
 * License: ManavPortfolio Proprietary License (see LICENSE)
 */
(function () {
  "use strict";

  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (error) {
    prefersReducedMotion = false;
  }

  // Lightfall backdrop (decorative only; skipped below 992px and hidden in print).
  try {
    if (typeof window.initLightfall === "function") {
      window.initLightfall("#cs-lightfall-bg", {
        colors: ["#ff5757", "#ff7070", "#ff3344", "#ff8a8a", "#e04848"],
        backgroundColor: "#200608",
        speed: 0.05,
        streakCount: 2,
        streakWidth: 0.45,
        twinkle: 0.25,
        backgroundGlow: 0.08,
        headGlow: 0.6,
        bloom: 0.22,
        mouseInteraction: false,
        holdToWarp: false,
        intro: !prefersReducedMotion,
        streakLength: 1.0,
        density: 0.38,
        glow: 0.75,
        depth: 0.5,
        zoom: 3.0,
        fade: 0.1,
        opacity: 0.72,
        lightMode: false,
      });
    }
  } catch (error) {
    /* backdrop is decorative — the page works without it */
  }

  var data = window.MANAV_PORTFOLIO;
  var renderer = window.PortfolioRender;
  var sheets = document.getElementById("sheets");
  if (!data || !renderer || !sheets) return;

  // A4 width at 96 dpi: 210mm = 793.7px.
  var SHEET_WIDTH = (210 / 25.4) * 96;
  var ZOOM_MIN = 0.5;
  var ZOOM_MAX = 2.0;
  var ZOOM_STEP = 0.1;
  var ZOOM_KEY = "portfolioPdfZoom";
  var userZoom = 1;

  var zoomOutBtn = document.getElementById("zoomOutBtn");
  var zoomInBtn = document.getElementById("zoomInBtn");
  var zoomResetBtn = document.getElementById("zoomResetBtn");
  var pageJump = document.getElementById("pageJump");
  var liveStatus = document.getElementById("portfolioStatus");

  function render() {
    sheets.innerHTML = renderer.renderSheetsHtml(data);
    fitSheets();
    observePages();
  }

  function fitSheets() {
    if (!window.matchMedia("(min-width: 861px)").matches) {
      sheets.style.removeProperty("--sheet-zoom");
      return;
    }
    var available = sheets.clientWidth;
    if (!available) return;
    sheets.style.setProperty("--sheet-zoom", (available / SHEET_WIDTH).toFixed(4));
  }

  function clampZoom(value) {
    var rounded = Math.round(value * 100) / 100;
    return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, rounded));
  }

  function storedZoom() {
    try {
      var saved = parseFloat(window.localStorage.getItem(ZOOM_KEY));
      return isFinite(saved) ? clampZoom(saved) : 1;
    } catch (error) {
      return 1;
    }
  }

  function announce(msg) {
    if (liveStatus) liveStatus.textContent = msg;
  }

  function applyZoom(next, shouldAnnounce) {
    userZoom = clampZoom(next);
    var pct = Math.round(userZoom * 100);
    sheets.style.setProperty("--user-zoom", String(userZoom));
    sheets.classList.toggle("is-zoomed", userZoom > 1.001);
    if (zoomResetBtn) {
      zoomResetBtn.textContent = pct + "%";
      zoomResetBtn.setAttribute("aria-label", "Zoom " + pct + "%. Activate to reset to fit width");
    }
    if (zoomOutBtn) zoomOutBtn.disabled = userZoom <= ZOOM_MIN + 0.001;
    if (zoomInBtn) zoomInBtn.disabled = userZoom >= ZOOM_MAX - 0.001;
    if (userZoom <= 1.001) sheets.scrollLeft = 0;
    try {
      window.localStorage.setItem(ZOOM_KEY, String(userZoom));
    } catch (error) {
      /* storage may be blocked */
    }
    if (shouldAnnounce) announce("Preview zoom set to " + pct + " percent.");
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener("click", function () {
      applyZoom(userZoom - ZOOM_STEP, true);
    });
  }
  if (zoomInBtn) {
    zoomInBtn.addEventListener("click", function () {
      applyZoom(userZoom + ZOOM_STEP, true);
    });
  }
  if (zoomResetBtn) {
    zoomResetBtn.addEventListener("click", function () {
      applyZoom(1, true);
    });
  }

  if (pageJump) {
    pageJump.addEventListener("change", function () {
      var target = document.getElementById(pageJump.value);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    });
  }

  var observer = null;
  function observePages() {
    if (!pageJump || typeof IntersectionObserver !== "function") return;
    if (observer) observer.disconnect();
    var sheetEls = sheets.querySelectorAll(".sheet[id]");
    observer = new IntersectionObserver(
      function (entries) {
        var best = null;
        for (var i = 0; i < entries.length; i += 1) {
          if (entries[i].isIntersecting) {
            if (!best || entries[i].intersectionRatio > best.intersectionRatio) {
              best = entries[i];
            }
          }
        }
        if (best && best.target && best.target.id) {
          pageJump.value = best.target.id;
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );
    for (var j = 0; j < sheetEls.length; j += 1) {
      observer.observe(sheetEls[j]);
    }
  }

  window.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    var target = event.target;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable)
    ) {
      return;
    }
    if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      applyZoom(userZoom + ZOOM_STEP, true);
    } else if (event.key === "-" || event.key === "_") {
      event.preventDefault();
      applyZoom(userZoom - ZOOM_STEP, true);
    } else if (event.key === "0") {
      event.preventDefault();
      applyZoom(1, true);
    }
  });

  render();
  applyZoom(storedZoom(), false);

  window.addEventListener("pageshow", function () {
    if (!sheets.querySelector(".sheet")) {
      render();
    } else {
      requestAnimationFrame(fitSheets);
    }
  });

  if (typeof ResizeObserver === "function") {
    new ResizeObserver(fitSheets).observe(sheets);
  } else {
    window.addEventListener("resize", fitSheets);
  }
})();
