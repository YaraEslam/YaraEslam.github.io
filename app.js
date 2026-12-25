/* Yara Islam - portfolio. Small helpers only: mobile menu, scroll spy, copy buttons, portrait swap. */
(function () {
  "use strict";

  /* ---- mobile menu ---- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("mobile-menu");

  function setMenu(open) {
    if (!toggle || !menu) return;
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(!menu.classList.contains("is-open"));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    document.addEventListener("click", function (e) {
      if (!menu.classList.contains("is-open")) return;
      if (menu.contains(e.target) || toggle.contains(e.target)) return;
      setMenu(false);
    });
  }

  /* ---- sticky nav shadow ---- */
  var nav = document.querySelector(".nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("is-stuck", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- scroll spy ---- */
  var links = [].slice.call(document.querySelectorAll("[data-nav-link]"));
  var sections = [].slice.call(document.querySelectorAll("section[id]"));

  function markActive(id) {
    links.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", on);
      if (on) {
        a.setAttribute("aria-current", "true");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var visible = {};
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting
            ? entry.intersectionRatio
            : 0;
        });
        var best = null;
        var bestRatio = 0;
        sections.forEach(function (s) {
          var r = visible[s.id] || 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = s.id;
          }
        });
        if (!best) {
          // nothing overlapping: use the last section above the fold
          var offset = (nav ? nav.offsetHeight : 0) + 24;
          sections.forEach(function (s) {
            if (s.getBoundingClientRect().top - offset <= 0) best = s.id;
          });
        }
        if (best) markActive(best);
      },
      { rootMargin: "-" + ((nav ? nav.offsetHeight : 60) + 10) + "px 0px -55% 0px", threshold: [0, 0.1, 0.3, 0.6, 1] }
    );
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---- copy buttons ---- */
  [].slice.call(document.querySelectorAll("[data-copy]")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () {
        btn.classList.add("is-done");
        var label = btn.getAttribute("aria-label") || "Copy";
        btn.setAttribute("aria-label", "Copied");
        setTimeout(function () {
          btn.classList.remove("is-done");
          btn.setAttribute("aria-label", label);
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (err) {}
        document.body.removeChild(ta);
      }
    });
  });

  /* ---- portrait: use images/portrait.jpg when it exists ---- */
  var portrait = document.querySelector(".portrait");
  var photo = document.getElementById("portrait-photo");
  if (portrait && photo) {
    var probe = new Image();
    probe.onload = function () {
      photo.src = probe.src;
      portrait.classList.add("has-photo");
    };
    probe.src = "images/portrait.jpg";
  }
})();
