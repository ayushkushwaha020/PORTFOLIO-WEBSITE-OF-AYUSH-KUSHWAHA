/**
 * Render Keep-Alive / Background Wake-Up Script
 * Pings all Render web services in the background when any project is opened,
 * throttled to once every 5 minutes per browser to avoid unnecessary traffic.
 */
(function () {
  var COOLDOWN_MS = 5 * 60 * 1000;
  var STORAGE_KEY = "ayush_render_wakeup_ts";

  var SERVICES = [
    "https://crop-harvester-simulator.onrender.com",
    "https://scaffold-hexabastion.onrender.com",
    "https://deep-vein.onrender.com",
    "https://timberfall.onrender.com",
    "https://ayu-games.onrender.com",
    "https://tide-and-salvage.onrender.com",
    "https://student-attendance-face-inference.onrender.com",
    "https://ayu-pr-pbl.onrender.com",
    "https://meesshosnap-studio.onrender.com",
    "https://anomaly-detection.onrender.com",
    "https://patient-case-taking-system.onrender.com",
    "https://vocal-vibe-audio-api.onrender.com",
    "https://vocal-vibe-ai.onrender.com",
    "https://web-companion-api.onrender.com",
    "https://autonomous-ai-workforce-api.onrender.com"
  ];

  try {
    var now = Date.now();
    var last = parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
    if (now - last < COOLDOWN_MS) return;
    localStorage.setItem(STORAGE_KEY, String(now));
  } catch (e) {
    // Ignore storage errors in restricted contexts
  }

  var currentOrigin = window.location.origin;

  function wakeAll() {
    for (var i = 0; i < SERVICES.length; i++) {
      var url = SERVICES[i];
      if (url === currentOrigin) continue;
      try {
        fetch(url, { mode: "no-cors", keepalive: true }).catch(function () {});
      } catch (e) {}
    }
  }

  if (document.readyState === "complete") {
    wakeAll();
  } else {
    window.addEventListener("load", wakeAll, { once: true });
  }
})();
