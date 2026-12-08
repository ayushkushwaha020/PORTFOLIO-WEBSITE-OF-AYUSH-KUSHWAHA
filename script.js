(() => {
  "use strict";

  const root = document.documentElement;
  const sections = Array.from(document.querySelectorAll(".slide"));
  const navDots = Array.from(document.querySelectorAll(".nav-dot"));
  let isNavigating = false;
  let scrollTimer = null;

  root.classList.add("js");

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function sectionIndexFromScroll() {
    const vh = window.innerHeight || 1;
    return clamp(Math.round(window.scrollY / vh), 0, sections.length - 1);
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

  // Set initial current section based on scroll position
  setCurrentSection(sectionIndexFromScroll());

  function navigateTo(index) {
    if (index < 0 || index >= sections.length || isNavigating) return;
    isNavigating = true;
    setCurrentSection(index);
    window.scrollTo({ top: sections[index].offsetTop, behavior: "smooth" });
    setTimeout(() => {
      isNavigating = false;
    }, 800);
  }

  // Keyboard navigation: one slide per key press
  window.addEventListener("keydown", function (event) {
    const editable =
      event.target.tagName === "INPUT" ||
      event.target.tagName === "TEXTAREA" ||
      event.target.isContentEditable;
    if (editable) return;

    const currentIndex = getCurrentIndex();
    let nextIndex = currentIndex;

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

  // Touch swipe support for slide navigation
  let touchStartY = 0;
  let touchStartX = 0;

  document.addEventListener(
    "touchstart",
    function (event) {
      touchStartY = event.changedTouches[0].screenY;
      touchStartX = event.changedTouches[0].screenX;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    function (event) {
      const touchEndY = event.changedTouches[0].screenY;
      const touchEndX = event.changedTouches[0].screenX;
      const dy = touchStartY - touchEndY;
      const dx = Math.abs(touchStartX - touchEndX);

      if (Math.abs(dy) > 40 && Math.abs(dy) > dx * 1.5) {
        const currentIndex = getCurrentIndex();
        if (dy > 0) {
          navigateTo(Math.min(currentIndex + 1, sections.length - 1));
        } else {
          navigateTo(Math.max(currentIndex - 1, 0));
        }
      }
    },
    { passive: true }
  );

  // Scroll handler: update current section based on scroll position
  window.addEventListener(
    "scroll",
    function () {
      if (isNavigating) return;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const idx = sectionIndexFromScroll();
        if (idx !== getCurrentIndex()) {
          setCurrentSection(idx);
        }
      }, 150);
    },
    { passive: true }
  );

  // Current year
  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
