/*! @9thbit-llc/sm-urb-design galtzo-header v0.2.0 | MIT License (Galtzo header public artifact) */
(function () {
  var STORAGE_KEY = "theme";

  function readMode() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "light" || stored === "dark") return stored;
    } catch (_) {}
    return "system";
  }

  function applyDoc(doc, mode) {
    if (!doc || !doc.documentElement) return;
    if (mode === "light" || mode === "dark") {
      doc.documentElement.setAttribute("data-theme", mode);
    } else {
      doc.documentElement.removeAttribute("data-theme");
    }
  }

  function syncIframe(mode) {
    var nav = document.getElementById("nav");
    if (!nav || !nav.contentDocument) return;
    try {
      applyDoc(nav.contentDocument, mode);
    } catch (_) {}
  }

  function updateButtons(mode) {
    var btns = document.querySelectorAll("[data-galtzo-theme-choice]");
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      var active = btn.getAttribute("data-galtzo-theme-choice") === mode;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    }
  }

  function setMode(mode) {
    try {
      if (mode === "light" || mode === "dark") {
        window.localStorage.setItem(STORAGE_KEY, mode);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_) {}
    applyDoc(document, mode);
    syncIframe(mode);
    updateButtons(mode);
  }

  function init() {
    var mode = readMode();
    applyDoc(document, mode);
    syncIframe(mode);
    updateButtons(mode);

    var btns = document.querySelectorAll("[data-galtzo-theme-choice]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        var choice = ev.currentTarget.getAttribute("data-galtzo-theme-choice");
        if (choice === "system" || choice === "light" || choice === "dark") {
          setMode(choice);
        }
      });
    }

    var nav = document.getElementById("nav");
    if (nav) {
      nav.addEventListener("load", function () {
        syncIframe(readMode());
      });
    }

    window.addEventListener("storage", function (ev) {
      if (ev.key === STORAGE_KEY || ev.key === null) {
        var next = readMode();
        applyDoc(document, next);
        syncIframe(next);
        updateButtons(next);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
