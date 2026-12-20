/*
 * NaikLabs easter egg. A NaikLabs project, naiklabs.dev
 *
 * On load: a short NaikLabs note in the browser console.
 * Type "utv" anywhere (not in a form field), or tap the element in
 * data-tap 5 times within 2 seconds, for a small surprise.
 *
 * Configure on the script tag:
 *   <script src="/naiklabs-egg.js" defer
 *           data-name="Spectre"
 *           data-story="A ghost, and the spectrum of light it hides in."
 *           data-surprise="confetti | fish"
 *           data-tap="h1"></script>
 *
 * No dependencies, no network calls, no storage, no tracking.
 * Everything is wrapped so a failure here can never break the app.
 * Safe to delete: nothing else depends on this file.
 */
(function () {
  "use strict";
  try {
    var el = document.currentScript || {};
    var data = el.dataset || {};
    var name = data.name || document.title || "This project";
    var story = data.story || "";
    var surprise = data.surprise === "fish" ? "fish" : "confetti";
    var tapSelector = data.tap || "h1";

    var CLARET = "#670E36";
    var BLUE = "#95BFE5";

    try {
      console.log(
        "%cNaikLabs%c\n" + name + (story ? " \u00b7 " + story : "") + "\nnaiklabs.dev\nUp the Villa.",
        "font:700 20px/1.4 system-ui,sans-serif;color:" + CLARET,
        "font:12px/1.6 system-ui,sans-serif"
      );
    } catch (e) {}

    var playing = false;

    function overlay() {
      var o = document.createElement("div");
      o.setAttribute("aria-hidden", "true");
      o.style.cssText =
        "position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:2147483647";
      document.body.appendChild(o);
      return o;
    }

    function finish(o, ms) {
      setTimeout(function () {
        try { o.remove(); } catch (e) {}
        playing = false;
      }, ms);
    }

    function note(o) {
      var n = document.createElement("div");
      n.textContent = "NaikLabs \u00b7 " + name;
      n.style.cssText =
        "position:absolute;left:50%;bottom:24px;transform:translateX(-50%);" +
        "padding:8px 14px;border-radius:8px;font:600 14px/1.4 system-ui,sans-serif;" +
        "color:#fff;background:" + CLARET + ";box-shadow:0 2px 10px rgba(0,0,0,.25)";
      o.appendChild(n);
    }

    function confetti(o) {
      var w = window.innerWidth, h = window.innerHeight;
      for (var i = 0; i < 90; i++) {
        var p = document.createElement("div");
        var size = 6 + Math.random() * 6;
        p.style.cssText =
          "position:absolute;top:-20px;left:" + Math.random() * w + "px;width:" + size +
          "px;height:" + size * 0.6 + "px;border-radius:1px;background:" + (i % 2 ? CLARET : BLUE);
        o.appendChild(p);
        var drift = (Math.random() - 0.5) * 240;
        var spin = (Math.random() - 0.5) * 1080;
        p.animate(
          [
            { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
            { transform: "translate(" + drift + "px," + (h + 40) + "px) rotate(" + spin + "deg)", opacity: 0.9 }
          ],
          { duration: 2200 + Math.random() * 900, delay: Math.random() * 300, easing: "cubic-bezier(.2,.6,.4,1)", fill: "forwards" }
        );
      }
    }

    function fish(o) {
      var svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="120" height="90">' +
        '<g stroke="#8a6a12" stroke-width="2" stroke-linecap="round">' +
        '<line x1="55" y1="8" x2="55" y2="0"/><line x1="35" y1="14" x2="29" y2="7"/><line x1="75" y1="14" x2="81" y2="7"/>' +
        '<line x1="55" y1="82" x2="55" y2="90"/><line x1="35" y1="76" x2="29" y2="83"/><line x1="75" y1="76" x2="81" y2="83"/>' +
        '<line x1="22" y1="45" x2="14" y2="45"/></g>' +
        '<path d="M18 45 L0 30 L4 45 L0 60 Z" fill="' + BLUE + '"/>' +
        '<circle cx="55" cy="45" r="36" fill="#F2C14E" stroke="#8a6a12" stroke-width="2"/>' +
        '<circle cx="75" cy="36" r="7" fill="#fff"/><circle cx="77" cy="36" r="3.5" fill="#222"/>' +
        '<path d="M86 52 q5 3 0 6" fill="none" stroke="' + CLARET + '" stroke-width="3" stroke-linecap="round"/>' +
        "</svg>";
      var f = document.createElement("div");
      f.innerHTML = svg;
      f.style.cssText = "position:absolute;left:0;top:" + (window.innerHeight / 2 - 45) + "px";
      o.appendChild(f);
      var w = window.innerWidth;
      f.animate(
        [
          { transform: "translate(-140px,0)" },
          { transform: "translate(" + w * 0.33 + "px,-18px)" },
          { transform: "translate(" + w * 0.66 + "px,18px)" },
          { transform: "translate(" + (w + 20) + "px,0)" }
        ],
        { duration: 3000, easing: "ease-in-out", fill: "forwards" }
      );
    }

    function play() {
      if (playing || !document.body) return;
      playing = true;
      try {
        var o = overlay();
        var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (still || typeof o.animate !== "function") {
          note(o);
        } else if (surprise === "fish") {
          fish(o);
        } else {
          confetti(o);
        }
        finish(o, 3400);
      } catch (e) {
        playing = false;
      }
    }

    var typed = "";
    document.addEventListener(
      "keydown",
      function (e) {
        try {
          var t = e.target;
          if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ""))) return;
          if (e.metaKey || e.ctrlKey || e.altKey || !e.key || e.key.length !== 1) return;
          typed = (typed + e.key.toLowerCase()).slice(-3);
          if (typed === "utv") {
            typed = "";
            play();
          }
        } catch (err) {}
      },
      true
    );

    var taps = [];
    document.addEventListener(
      "pointerup",
      function (e) {
        try {
          if (e.pointerType === "mouse") return;
          if (!e.target || !e.target.closest || !e.target.closest(tapSelector)) return;
          var now = Date.now();
          taps = taps.filter(function (t) { return now - t < 2000; });
          taps.push(now);
          if (taps.length >= 5) {
            taps = [];
            play();
          }
        } catch (err) {}
      },
      true
    );

    window.naiklabsEgg = play;
  } catch (e) {}
})();
