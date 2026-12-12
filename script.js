(function () {
  "use strict";

  // Public Umami website ID. Leave empty to disable analytics.
  var umamiWebsiteId = "9730377d-ecb4-4cbd-9528-0d19d1376975";
  if (umamiWebsiteId && location.hostname === "xuliu.luminx.cn") {
    var tracker = document.createElement("script");
    tracker.async = true;
    tracker.src = "https://cloud.umami.is/script.js";
    tracker.dataset.websiteId = umamiWebsiteId;
    tracker.dataset.excludeSearch = "true";
    tracker.dataset.excludeHash = "true";
    tracker.dataset.doNotTrack = "true";
    document.head.appendChild(tracker);
  }

  var header = document.getElementById("site-header");
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("primary-menu");
  var menuLinks = menu ? menu.querySelectorAll("a[href^='#']") : [];

  function setHeaderState() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 16);
    }
  }

  function closeMenu() {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
    menu.classList.remove("is-open");
  }

  function toggleMenu() {
    if (!toggle || !menu) return;
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    menu.classList.toggle("is-open", !isOpen);
  }

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  if (toggle) toggle.addEventListener("click", toggleMenu);
  Array.prototype.forEach.call(menuLinks, function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu && menu.classList.contains("is-open")) {
      closeMenu();
      if (toggle) toggle.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 980) closeMenu();
  });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var sections = document.querySelectorAll("main section[id]:not(#top)");
  var navSectionLinks = document.querySelectorAll(".nav-menu a[href^='#']:not(.nav-contact)");

  if ("IntersectionObserver" in window) {
    var activeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Array.prototype.forEach.call(navSectionLinks, function (link) {
          var isActive = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", isActive);
          if (isActive) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, {
      rootMargin: "-28% 0px -62% 0px",
      threshold: 0
    });

    Array.prototype.forEach.call(sections, function (section) {
      activeObserver.observe(section);
    });

    var revealItems = document.querySelectorAll(".reveal");
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.08
    });

    Array.prototype.forEach.call(revealItems, function (item) {
      if (item.getBoundingClientRect().top > window.innerHeight * 0.82) {
        item.classList.add("reveal-pending");
        revealObserver.observe(item);
      }
    });
  }
})();
