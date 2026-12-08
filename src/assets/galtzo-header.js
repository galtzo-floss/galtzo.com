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

  // Narrow screens collapse the nav and theme switch behind a menu button.
  // CSS only collapses once this has run, so the menu stays usable without JS.
  function initMenu() {
    var header = document.querySelector(".galtzo-header");
    var toggle = header && header.querySelector(".galtzo-header-menu-toggle");
    var menu = header && header.querySelector(".galtzo-header-menu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      header.classList.toggle("is-menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    header.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && header.classList.contains("is-menu-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    menu.addEventListener("click", function (ev) {
      if (ev.target.closest && ev.target.closest("a")) setOpen(false);
    });
    document.addEventListener("click", function (ev) {
      if (!header.contains(ev.target)) setOpen(false);
    });
    header.classList.add("has-menu-toggle");
  }

  function init() {
    initMenu();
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
