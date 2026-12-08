(() => {
  "use strict";

  const root = document.documentElement;
  const sections = Array.from(document.querySelectorAll(".slide"));
  const navDots = Array.from(document.querySelectorAll(".nav-dot"));
  let isNavigating = false;

  root.classList.add("js");

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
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

    // Scroll precisely to the section top so it occupies the full viewport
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

      // Only treat as vertical swipe if mostly vertical
      if (Math.abs(dy) > 40 && Math.abs(dy) > dx * 1.5) {
        const currentIndex = getCurrentIndex();
        if (dy > 0) {
          // Swiped up -> next slide
          navigateTo(Math.min(currentIndex + 1, sections.length - 1));
        } else {
          // Swiped down -> previous slide
          navigateTo(Math.max(currentIndex - 1, 0));
        }
      }
    },
    { passive: true }
  );

  // Current year
  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
