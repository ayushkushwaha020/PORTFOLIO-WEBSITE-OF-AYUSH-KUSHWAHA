(() => {
  "use strict";

  const root = document.documentElement;
  const sections = Array.from(document.querySelectorAll(".slide"));
  const navDots = Array.from(document.querySelectorAll(".nav-dot"));
  let isNavigating = false;
  let isLoading = false;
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
    if (index < 0 || index >= sections.length || isNavigating || isLoading) return;
    isNavigating = true;
    isLoading = true;

    // Mark target slide as loading
    const target = sections[index];
    target.classList.add("slide-loading");

    setCurrentSection(index);
    // Instant scroll to prevent scroll events firing mid-transition
    document.documentElement.scrollTop = target.offsetTop;
    document.body.scrollTop = target.offsetTop;

    // isLoading stays true until activateField unlocks the slide
    // isNavigating stays true until the slide is fully loaded
  }

  function unlockSlide(index) {
    const slide = sections[index];
    if (slide) slide.classList.remove("slide-loading");
    isLoading = false;
    isNavigating = false;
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
      if (isNavigating || isLoading) return;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const idx = sectionIndexFromScroll();
        if (idx !== getCurrentIndex()) {
          navigateTo(idx);
        }
      }, 150);
    },
    { passive: true }
  );

  // Current year
  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  // ============================================================
  // 3D Particle System (Three.js)
  // ============================================================

  const canvases = Array.from(document.querySelectorAll(".particle-canvas"));
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fields = new Map();
  let activeField = null;
  let rafId = 0;

  // Project-specific silhouette generators (normalized coordinates -1 to 1)
  const silhouetteGenerators = {
    0: () => {
      // Intro: AK monogram circle
      const pts = [];
      const r = 1;
      for (let i = 0; i < 1200; i++) {
        const t = (i / 1200) * Math.PI * 2;
        const noise = (Math.random() - 0.5) * 0.05;
        pts.push({ x: Math.cos(t) * r * (1 + noise), y: Math.sin(t) * r * (1 + noise), z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    1: () => {
      // PR-CoPilot: PR / diff hunk shape (bracket + lines)
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.3) {
          pts.push({ x: -0.8 + t * 0.6 / 0.3, y: 0.6, z: (Math.random() - 0.5) * 0.2 });
        } else if (t < 0.6) {
          pts.push({ x: -0.8, y: 0.6 - (t - 0.3) * 1.2 / 0.3, z: (Math.random() - 0.5) * 0.2 });
        } else {
          pts.push({ x: -0.2 + (t - 0.6) * 0.8 / 0.4, y: -0.6, z: (Math.random() - 0.5) * 0.2 });
        }
      }
      return pts;
    },
    2: () => {
      // DX TECHIES: person + detection box
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.4) {
          pts.push({ x: (Math.random() - 0.5) * 0.6, y: -0.8 + t * 1.2 / 0.4, z: (Math.random() - 0.5) * 0.2 });
        } else if (t < 0.7) {
          pts.push({ x: -0.5 + (t - 0.4) * 1 / 0.3, y: -0.2, z: (Math.random() - 0.5) * 0.2 });
          pts.push({ x: 0.5 - (t - 0.4) * 1 / 0.3, y: -0.2, z: (Math.random() - 0.5) * 0.2 });
        } else {
          pts.push({ x: (Math.random() - 0.5) * 0.4, y: 0.4 + (t - 0.7) * 0.8 / 0.3, z: (Math.random() - 0.5) * 0.2 });
        }
      }
      return pts;
    },
    3: () => {
      // StudyOS: open book
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.5) {
          pts.push({ x: -0.8 + t * 1.6 / 0.5, y: -0.5, z: (Math.random() - 0.5) * 0.2 });
        } else {
          pts.push({ x: (t - 0.5) * 1.6 / 0.5 - 0.8, y: 0.5, z: (Math.random() - 0.5) * 0.2 });
        }
      }
      return pts;
    },
    4: () => {
      // OverlayAgent: browser window
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.25) {
          pts.push({ x: -0.8 + t * 1.6 / 0.25, y: 0.7, z: (Math.random() - 0.5) * 0.2 });
        } else if (t < 0.5) {
          pts.push({ x: 0.8, y: 0.7 - (t - 0.25) * 1.4 / 0.25, z: (Math.random() - 0.5) * 0.2 });
        } else if (t < 0.75) {
          pts.push({ x: 0.8 - (t - 0.5) * 1.6 / 0.25, y: -0.7, z: (Math.random() - 0.5) * 0.2 });
        } else {
          pts.push({ x: -0.8, y: -0.7 + (t - 0.75) * 1.4 / 0.25, z: (Math.random() - 0.5) * 0.2 });
        }
      }
      return pts;
    },
    5: () => {
      // Timberfall: pine tree
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        const h = t * 1.4;
        const w = (1 - t) * 0.9;
        pts.push({ x: (Math.random() - 0.5) * w * 2, y: -0.7 + h, z: (Math.random() - 0.5) * 0.2 });
      }
      pts.push({ x: 0, y: 0.7, z: 0 });
      return pts;
    },
    6: () => {
      // Scaffold-HexaBastion: hexagon
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random() * Math.PI * 2;
        const r = 0.8;
        pts.push({ x: Math.cos(t) * r, y: Math.sin(t) * r, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    7: () => {
      // Deep Vein: crystal / voxel
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.3) {
          pts.push({ x: -0.4 + t * 0.8 / 0.3, y: -0.6, z: (Math.random() - 0.5) * 0.2 });
        } else if (t < 0.6) {
          pts.push({ x: 0.4 - (t - 0.3) * 0.8 / 0.3, y: 0.6, z: (Math.random() - 0.5) * 0.2 });
        } else {
          pts.push({ x: (t - 0.6) * 1.6 / 0.4 - 0.8, y: 0, z: (Math.random() - 0.5) * 0.2 });
        }
      }
      return pts;
    },
    8: () => {
      // Tide & Salvage: wave / vessel
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        const x = (t - 0.5) * 1.6;
        const y = Math.sin(t * Math.PI * 4) * 0.5 - 0.3;
        pts.push({ x, y, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    9: () => {
      // Every Last Grain: corn stalk
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        pts.push({ x: (Math.random() - 0.5) * 0.4, y: -0.7 + t * 1.4, z: (Math.random() - 0.5) * 0.2 });
      }
      pts.push({ x: 0, y: 0.7, z: 0 });
      pts.push({ x: -0.3, y: 0.3, z: 0 });
      pts.push({ x: 0.3, y: 0.3, z: 0 });
      return pts;
    },
    10: () => {
      // RIFT: blocky worlds (grid)
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const x = Math.floor(Math.random() * 8) / 7 * 1.6 - 0.8;
        const y = Math.floor(Math.random() * 8) / 7 * 1.6 - 0.8;
        pts.push({ x, y, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    11: () => {
      // Contact: envelope / at symbol
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.4) {
          pts.push({ x: -0.8 + t * 1.6 / 0.4, y: -0.5, z: (Math.random() - 0.5) * 0.2 });
        } else if (t < 0.6) {
          pts.push({ x: 0.8 - (t - 0.4) * 1.6 / 0.2, y: 0.5, z: (Math.random() - 0.5) * 0.2 });
        } else {
          pts.push({ x: Math.cos((t - 0.6) * Math.PI * 2 / 0.4) * 0.5, y: Math.sin((t - 0.6) * Math.PI * 2 / 0.4) * 0.3, z: (Math.random() - 0.5) * 0.2 });
        }
      }
      return pts;
    },
  };

  function createField(canvas) {
    const section = canvas.closest(".slide");
    const index = parseInt(section.dataset.index, 10);
    const generate = silhouetteGenerators[index] || silhouetteGenerators[0];
    const rawPoints = generate();

    // Responsive particle count
    let target = window.innerWidth < 768 ? 600 : 1200;
    if (navigator.connection && navigator.connection.saveData) target = Math.round(target * 0.4);
    target = clamp(target, 300, rawPoints.length);

    // Sample points
    const points = [];
    const step = Math.ceil(rawPoints.length / target);
    for (let i = 0; i < rawPoints.length; i += step) {
      points.push(rawPoints[i]);
    }

    // Scale to canvas size
    const scale = Math.min(canvas.clientWidth, canvas.clientHeight) * 0.35;
    const cx = canvas.clientWidth / 2;
    const cy = canvas.clientHeight / 2;

    const positions = new Float32Array(points.length * 3);
    const origins = new Float32Array(points.length * 3);
    const velocities = new Float32Array(points.length * 3);
    const sizes = new Float32Array(points.length);
    const colors = new Float32Array(points.length * 3);

    const sectionStyles = getComputedStyle(section);
    const accent = sectionStyles.getPropertyValue("--accent").trim() || "#ffffff";
    const ink = sectionStyles.getPropertyValue("--ink").trim() || "#ffffff";

    // Parse accent color
    const accentColor = new THREE.Color(accent);
    const inkColor = new THREE.Color(ink);

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const ox = cx + p.x * scale;
      const oy = cy + p.y * scale;
      const oz = p.z * scale * 0.5;

      origins[i * 3] = ox;
      origins[i * 3 + 1] = oy;
      origins[i * 3 + 2] = oz;
      positions[i * 3] = ox;
      positions[i * 3 + 1] = oy;
      positions[i * 3 + 2] = oz;
      velocities[i * 3] = 0;
      velocities[i * 3 + 1] = 0;
      velocities[i * 3 + 2] = 0;
      sizes[i] = Math.random() * 2 + 1;

      // Color mix between accent and ink
      const c = new THREE.Color().copy(accentColor).lerp(inkColor, Math.random() * 0.4);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 2,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });

    const scene = new THREE.Scene();
    const pointsMesh = new THREE.Points(geometry, material);
    scene.add(pointsMesh);

    const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = scale * 2.5;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    let mouseX = 0;
    let mouseY = 0;
    let hasMouse = false;

    function getPointerNorm(x, y) {
      const rect = canvas.getBoundingClientRect();
      const nx = ((x - rect.left) / rect.width) * 2 - 1;
      const ny = -((y - rect.top) / rect.height) * 2 + 1;
      return { x: nx, y: ny };
    }

    canvas.addEventListener("pointermove", (e) => {
      if (reduceMotionQuery.matches) return;
      const n = getPointerNorm(e.clientX, e.clientY);
      mouseX = n.x;
      mouseY = n.y;
      hasMouse = true;
    }, { passive: true });

    canvas.addEventListener("pointerleave", () => {
      hasMouse = false;
    }, { passive: true });

    canvas.addEventListener("pointerdown", (e) => {
      if (reduceMotionQuery.matches) return;
      const n = getPointerNorm(e.clientX, e.clientY);
      mouseX = n.x;
      mouseY = n.y;
      hasMouse = true;
      applyScatter(n.x, n.y, 0.12);
    }, { passive: true });

    function applyScatter(mx, my, strength) {
      const radius = 0.8;
      for (let i = 0; i < points.length; i++) {
        const dx = positions[i * 3] / scale - mx * 1.5;
        const dy = positions[i * 3 + 1] / scale - my * 1.5;
        const distSq = dx * dx + dy * dy;
        if (distSq < radius * radius) {
          const dist = Math.sqrt(distSq) || 0.0001;
          const falloff = 1 - dist / radius;
          const force = strength * falloff * falloff;
          velocities[i * 3] += (dx / dist) * force * scale;
          velocities[i * 3 + 1] += (dy / dist) * force * scale;
        }
      }
    }

    function scatterAll() {
      if (reduceMotionQuery.matches) return;
      for (let i = 0; i < points.length; i++) {
        const angle = Math.random() * Math.PI * 2;
        const force = 0.05 + Math.random() * 0.1;
        velocities[i * 3] += Math.cos(angle) * force * scale;
        velocities[i * 3 + 1] += Math.sin(angle) * force * scale;
        velocities[i * 3 + 2] += (Math.random() - 0.5) * 0.05 * scale;
      }
    }

    function reset() {
      for (let i = 0; i < points.length; i++) {
        positions[i * 3] = origins[i * 3];
        positions[i * 3 + 1] = origins[i * 3 + 1];
        positions[i * 3 + 2] = origins[i * 3 + 2];
        velocities[i * 3] = 0;
        velocities[i * 3 + 1] = 0;
        velocities[i * 3 + 2] = 0;
      }
    }

    function setReduced(reduced) {
      if (reduced) {
        material.opacity = 0.4;
        material.size = 1;
        hasMouse = false;
      } else {
        material.opacity = 0.9;
        material.size = 2;
      }
    }

    return {
      scene,
      camera,
      renderer,
      geometry,
      material,
      positions,
      origins,
      velocities,
      sizes,
      pointsCount: points.length,
      scale,
      cx,
      cy,
      mouseX: () => mouseX,
      mouseY: () => mouseY,
      hasMouse: () => hasMouse,
      applyScatter,
      scatterAll,
      reset,
      setReduced,
      update(dt) {
        const gravity = 900;
        const stiffness = 45;
        const damping = 8;
        let active = 0;

        for (let i = 0; i < points.length; i++) {
          const dx = origins[i * 3] - positions[i * 3];
          const dy = origins[i * 3 + 1] - positions[i * 3 + 1];
          const dz = origins[i * 3 + 2] - positions[i * 3 + 2];

          // Spring toward origin
          velocities[i * 3] += dx * stiffness * dt;
          velocities[i * 3 + 1] += dy * stiffness * dt;
          velocities[i * 3 + 2] += dz * stiffness * dt;

          // Gravity
          velocities[i * 3 + 1] += gravity * dt;

          // Damping
          velocities[i * 3] *= 1 - damping * dt;
          velocities[i * 3 + 1] *= 1 - damping * dt;
          velocities[i * 3 + 2] *= 1 - damping * dt;

          // Apply
          positions[i * 3] += velocities[i * 3] * dt;
          positions[i * 3 + 1] += velocities[i * 3 + 1] * dt;
          positions[i * 3 + 2] += velocities[i * 3 + 2] * dt;

          const moveDist = Math.sqrt(
            (positions[i * 3] - origins[i * 3]) ** 2 +
            (positions[i * 3 + 1] - origins[i * 3 + 1]) ** 2 +
            (positions[i * 3 + 2] - origins[i * 3 + 2]) ** 2
          );

          if (moveDist < 0.5 && Math.abs(velocities[i * 3]) + Math.abs(velocities[i * 3 + 1]) < 2) {
            positions[i * 3] = origins[i * 3];
            positions[i * 3 + 1] = origins[i * 3 + 1];
            positions[i * 3 + 2] = origins[i * 3 + 2];
            velocities[i * 3] = 0;
            velocities[i * 3 + 1] = 0;
            velocities[i * 3 + 2] = 0;
          } else {
            active++;
          }
        }

        geometry.attributes.position.needsUpdate = true;
        return active > 0;
      },
      draw() {
        renderer.render(scene, camera);
      },
      resize() {
        const rect = canvas.getBoundingClientRect();
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
        renderer.setSize(rect.width, rect.height);
      },
      destroy() {
        renderer.dispose();
        geometry.dispose();
        material.dispose();
      },
    };
  }

  // Create fields lazily when slide becomes visible
  const fieldMap = new Map();

  function getField(canvas) {
    if (!fieldMap.has(canvas)) {
      fieldMap.set(canvas, createField(canvas));
    }
    return fieldMap.get(canvas);
  }

  function activateField(canvas) {
    const field = getField(canvas);
    activeField = field;
    field.setReduced(reduceMotionQuery.matches);
    field.resize(); // Ensure canvas is properly sized when activated
    if (reduceMotionQuery.matches) {
      field.reset();
      field.draw();
      // Slide is "loaded" immediately for reduced motion
      const slideIndex = parseInt(canvas.closest(".slide").dataset.index, 10);
      unlockSlide(slideIndex);
    } else {
      field.draw();
      if (field.pointsCount > 0) requestFieldFrame();
      // Mark slide as loaded once particles have initialized (minimum 500ms so user sees loading state)
      const slideIndex = parseInt(canvas.closest(".slide").dataset.index, 10);
      setTimeout(() => {
        unlockSlide(slideIndex);
      }, 500);
    }
  }

  function deactivateField(canvas) {
    const field = fieldMap.get(canvas);
    if (field && field === activeField) {
      activeField = null;
      if (!reduceMotionQuery.matches) cancelFieldFrame();
    }
  }

  let frameRequested = false;
  function requestFieldFrame() {
    if (frameRequested || !activeField) return;
    frameRequested = true;
    rafId = requestAnimationFrame(tick);
  }
  function cancelFieldFrame() {
    frameRequested = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  let lastTime = 0;
  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000 || 1 / 60, 1 / 30);
    lastTime = now;

    if (activeField) {
      const stillActive = activeField.update(dt);
      activeField.draw();
      if (!stillActive && !activeField.hasMouse()) {
        cancelFieldFrame();
      } else {
        requestFieldFrame();
      }
    } else {
      cancelFieldFrame();
    }
  }

  // IntersectionObserver: activate particle field on visible slide
  if ("IntersectionObserver" in window) {
    const canvasObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const canvas = entry.target;
        if (entry.isIntersecting) {
          activateField(canvas);
        } else {
          deactivateField(canvas);
        }
      }
    }, { rootMargin: "100px 0px" });
    canvases.forEach((c) => canvasObserver.observe(c));
  } else {
    canvases.forEach((c) => activateField(c));
  }

  // contentvisibilityautostatechange: pause/resume Three.js when browser skips off-screen content
  canvases.forEach((canvas) => {
    canvas.addEventListener("contentvisibilityautostatechange", (event) => {
      const field = fieldMap.get(canvas);
      if (!field) return;
      if (event.skipped) {
        if (field === activeField) {
          activeField = null;
          cancelFieldFrame();
        }
      } else {
        if (reduceMotionQuery.matches) {
          field.reset();
          field.draw();
        } else {
          field.draw();
          if (field.pointsCount > 0) requestFieldFrame();
          activeField = field;
        }
      }
    });
  });

  // Resize handlers
  window.addEventListener("resize", () => {
    canvases.forEach((c) => {
      const field = fieldMap.get(c);
      if (field) field.resize();
    });
  });

  // Reduced motion handler
  reduceMotionQuery.addEventListener("change", (e) => {
    canvases.forEach((c) => {
      const field = fieldMap.get(c);
      if (field) field.setReduced(e.matches);
    });
    if (e.matches) {
      cancelFieldFrame();
      canvases.forEach((c) => {
        const field = fieldMap.get(c);
        if (field) field.reset();
        field.draw();
      });
    } else {
      canvases.forEach((c) => {
        const field = fieldMap.get(c);
        if (field) field.draw();
      });
    }
  });
})();
