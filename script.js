(() => {
  "use strict";

  const root = document.documentElement;
  const sections = Array.from(document.querySelectorAll(".section"));
  const navDots = Array.from(document.querySelectorAll(".nav-dot"));
  let isNavigating = false;
  let scrollEndTimer = null;
  let themeRaf = null;

  root.classList.add("js");

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function parseRgb(color) {
    if (!color || color === "transparent") return [0, 0, 0];
    const div = document.createElement("div");
    div.style.color = color;
    document.body.appendChild(div);
    const computed = getComputedStyle(div).color;
    document.body.removeChild(div);
    const m = computed.match(/\d+/g);
    if (!m || m.length < 3) return [0, 0, 0];
    return [Number(m[0]), Number(m[1]), Number(m[2])];
  }

  function interpolateRgb(color1, color2, t) {
    const c1 = parseRgb(color1);
    const c2 = parseRgb(color2);
    return (
      "rgb(" +
      Math.round(c1[0] + (c2[0] - c1[0]) * t) +
      ", " +
      Math.round(c1[1] + (c2[1] - c1[1]) * t) +
      ", " +
      Math.round(c1[2] + (c2[2] - c1[2]) * t) +
      ")"
    );
  }

  function updateThemeColors() {
    const vh = window.innerHeight || 1;
    const scrollY = window.scrollY;
    const rawIndex = scrollY / vh;
    const sectionIndex = Math.floor(rawIndex);
    const progress = clamp(rawIndex - sectionIndex, 0, 1);
    const lastIndex = sections.length - 1;
    const c1 = sections[Math.min(sectionIndex, lastIndex)];
    const c2 = sections[Math.min(sectionIndex + 1, lastIndex)];

    if (!c1 || !c2) return;

    const bg1 = getComputedStyle(c1).getPropertyValue("--bg").trim() || "#f1ede3";
    const bg2 = getComputedStyle(c2).getPropertyValue("--bg").trim() || "#f1ede3";
    const interpolatedBg = interpolateRgb(bg1, bg2, progress);
    root.style.setProperty("--theme-bg", interpolatedBg);
    document.body.style.backgroundColor = interpolatedBg;

    const a1 = getComputedStyle(c1).getPropertyValue("--accent").trim() || "#fff";
    const a2 = getComputedStyle(c2).getPropertyValue("--accent").trim() || "#fff";
    root.style.setProperty("--theme-accent", interpolateRgb(a1, a2, progress));
  }

  function scheduleThemeUpdate() {
    if (themeRaf) return;
    themeRaf = requestAnimationFrame(() => {
      themeRaf = null;
      updateThemeColors();
    });
  }

  function setCurrentSection(index) {
    sections.forEach((sec, i) => {
      const isCurrent = i === index;
      sec.classList.toggle("section--current", isCurrent);
      sec.toggleAttribute("aria-current", isCurrent);
    });
    navDots.forEach((dot, i) => {
      dot.toggleAttribute("aria-current", i === index);
    });
  }

  function getCurrentIndex() {
    return sections.findIndex((sec) => sec.classList.contains("section--current"));
  }

  // IntersectionObserver: mark current when >50% visible (not during JS navigation)
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isNavigating) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            const index = sections.indexOf(entry.target);
            if (index !== -1) setCurrentSection(index);
          }
        });
      },
      { threshold: 0.5 }
    );
    sections.forEach((sec) => observer.observe(sec));
  } else {
    setCurrentSection(0);
  }

  function navigateTo(index) {
    if (index < 0 || index >= sections.length || isNavigating) return;
    isNavigating = true;
    setCurrentSection(index);
    window.scrollTo({ top: sections[index].offsetTop, behavior: "auto" });
    setTimeout(function () {
      isNavigating = false;
    }, 250);
  }

  // Keyboard navigation: one section per key press
  window.addEventListener("keydown", function (event) {
    var editable =
      event.target.tagName === "INPUT" ||
      event.target.tagName === "TEXTAREA" ||
      event.target.isContentEditable;
    if (editable) return;

    var currentIndex = getCurrentIndex();
    var nextIndex = currentIndex;

    if (event.key === "ArrowDown" || event.key === "PageDown") {
      event.preventDefault();
      nextIndex = Math.min(currentIndex + 1, sections.length - 1);
    } else if (event.key === "ArrowUp" || event.key === "PageUp") {
      event.preventDefault();
      nextIndex = Math.max(currentIndex - 1, 0);
    } else if (event.key === "Home") {
      event.preventDefault();
      nextIndex = 0;
    } else if (event.key === "End") {
      event.preventDefault();
      nextIndex = sections.length - 1;
    } else {
      return;
    }

    if (nextIndex !== currentIndex) {
      navigateTo(nextIndex);
    }
  });

  // Nav dot clicks
  navDots.forEach(function (dot, index) {
    dot.addEventListener("click", function (event) {
      event.preventDefault();
      navigateTo(index);
    });
  });

  // Scroll-end snap: after wheel/touch scrolling stops, snap to nearest section
  // Only snap if meaningfully off-center (>60px) to avoid fighting small misalignments
  function snapToNearest() {
    var scrollY = window.scrollY;
    var vpH = window.innerHeight;
    var center = scrollY + vpH / 2;

    var nearest = sections[0];
    var minDist = Infinity;

    sections.forEach(function (sec) {
      var rect = sec.getBoundingClientRect();
      var secCenter = scrollY + rect.top + rect.height / 2;
      var dist = Math.abs(secCenter - center);
      if (dist < minDist) {
        minDist = dist;
        nearest = sec;
      }
    });

    var index = sections.indexOf(nearest);
    if (index !== -1 && minDist > 60) {
      isNavigating = true;
      setCurrentSection(index);
      window.scrollTo({ top: sections[index].offsetTop, behavior: "smooth" });
      setTimeout(function () {
        isNavigating = false;
      }, 800);
    }
  }

  window.addEventListener(
    "scroll",
    function () {
      if (isNavigating) return;
      clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(snapToNearest, 300);
      scheduleThemeUpdate();
    },
    { passive: true }
  );

  // Initial theme paint
  updateThemeColors();

  // Current year
  var year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
