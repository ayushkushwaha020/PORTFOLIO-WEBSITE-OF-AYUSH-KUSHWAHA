(() => {
  "use strict";

  const root = document.documentElement;
  const sections = Array.from(document.querySelectorAll(".slide"));
  const navDots = Array.from(document.querySelectorAll(".nav-dot"));

  root.classList.add("js");

  function clamp(value, min, max) {
    return Math.min(max, Math.min(min, max));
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

  // Update current section on scroll
  let scrollTimer = null;
  window.addEventListener("scroll", function () {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const idx = sectionIndexFromScroll();
      setCurrentSection(idx);
    }, 100);
  }, { passive: true });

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
      sections[nextIndex].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // Nav dot clicks
  navDots.forEach(function (dot, index) {
    dot.addEventListener("click", function (event) {
      event.preventDefault();
      sections[index].scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Touch swipe support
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
          const next = Math.min(currentIndex + 1, sections.length - 1);
          if (next !== currentIndex) sections[next].scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          const next = Math.max(currentIndex - 1, 0);
          if (next !== currentIndex) sections[next].scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    { passive: true }
  );

  // Current year
  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  // ============================================================
  // 3D Particle System (Three.js) - one per slide
  // ============================================================

  const canvases = Array.from(document.querySelectorAll(".particle-canvas"));
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fieldMap = new Map();
  const activeFields = new Set();
  let frameRequested = false;
  let rafId = 0;

  const silhouetteGenerators = {
    0: () => { // Intro: AK monogram circle
      const pts = [];
      for (let i = 0; i < 1200; i++) {
        const t = (i / 1200) * Math.PI * 2;
        const noise = (Math.random() - 0.5) * 0.05;
        pts.push({ x: Math.cos(t) * (1 + noise), y: Math.sin(t) * (1 + noise), z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    1: () => { // PR-CoPilot
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.3) pts.push({ x: -0.8 + t * 2, y: 0.6, z: (Math.random() - 0.5) * 0.2 });
        else if (t < 0.6) pts.push({ x: -0.8, y: 0.6 - t * 4, z: (Math.random() - 0.5) * 0.2 });
        else pts.push({ x: -0.2 + t * 2, y: -0.6, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    2: () => { // DX TECHIES
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.4) pts.push({ x: (Math.random() - 0.5) * 1.2, y: -0.8 + t * 3, z: (Math.random() - 0.5) * 0.2 });
        else if (t < 0.7) pts.push({ x: -0.5 + t * 3.33, y: -0.2, z: (Math.random() - 0.5) * 0.2 });
        else pts.push({ x: (Math.random() - 0.5) * 0.8, y: 0.4 + t * 2.67, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    3: () => { // StudyOS: book
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.5) pts.push({ x: -0.8 + t * 3.2, y: -0.5, z: (Math.random() - 0.5) * 0.2 });
        else pts.push({ x: (t - 0.5) * 3.2 - 0.8, y: 0.5, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    4: () => { // OverlayAgent: browser frame
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.25) pts.push({ x: -0.8 + t * 6.4, y: 0.7, z: (Math.random() - 0.5) * 0.2 });
        else if (t < 0.5) pts.push({ x: 0.8, y: 0.7 - t * 5.6, z: (Math.random() - 0.5) * 0.2 });
        else if (t < 0.75) pts.push({ x: 0.8 - t * 6.4, y: -0.7, z: (Math.random() - 0.5) * 0.2 });
        else pts.push({ x: -0.8, y: -0.7 + t * 5.6, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    5: () => { // Timberfall: pine tree
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        const h = t * 1.4;
        const w = (1 - t) * 1.8;
        pts.push({ x: (Math.random() - 0.5) * w, y: -0.7 + h, z: (Math.random() - 0.5) * 0.2 });
      }
      pts.push({ x: 0, y: 0.7, z: 0 });
      return pts;
    },
    6: () => { // Scaffold-HexaBastion: hexagon
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random() * Math.PI * 2;
        pts.push({ x: Math.cos(t) * 0.8, y: Math.sin(t) * 0.8, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    7: () => { // Deep Vein: crystal
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.3) pts.push({ x: -0.4 + t * 2.67, y: -0.6, z: (Math.random() - 0.5) * 0.2 });
        else if (t < 0.6) pts.push({ x: 0.4 - t * 2.67, y: 0.6, z: (Math.random() - 0.5) * 0.2 });
        else pts.push({ x: (t - 0.6) * 4 - 0.8, y: 0, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    8: () => { // Tide & Salvage: wave
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        const x = (t - 0.5) * 1.6;
        const y = Math.sin(t * Math.PI * 4) * 0.5 - 0.3;
        pts.push({ x, y, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    9: () => { // Every Last Grain: corn stalk
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        pts.push({ x: (Math.random() - 0.5) * 0.8, y: -0.7 + t * 1.4, z: (Math.random() - 0.5) * 0.2 });
      }
      pts.push({ x: 0, y: 0.7, z: 0 }, { x: -0.3, y: 0.3, z: 0 }, { x: 0.3, y: 0.3, z: 0 });
      return pts;
    },
    10: () => { // RIFT: blocky grid
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const x = Math.floor(Math.random() * 8) / 7 * 1.6 - 0.8;
        const y = Math.floor(Math.random() * 8) / 7 * 1.6 - 0.8;
        pts.push({ x, y, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
    11: () => { // Contact: envelope
      const pts = [];
      for (let i = 0; i < 800; i++) {
        const t = Math.random();
        if (t < 0.4) pts.push({ x: -0.8 + t * 4, y: -0.5, z: (Math.random() - 0.5) * 0.2 });
        else if (t < 0.6) pts.push({ x: 0.8 - t * 8, y: 0.5, z: (Math.random() - 0.5) * 0.2 });
        else pts.push({ x: Math.cos((t - 0.6) * Math.PI * 5) * 0.5, y: Math.sin((t - 0.6) * Math.PI * 5) * 0.3, z: (Math.random() - 0.5) * 0.2 });
      }
      return pts;
    },
  };

  function createField(canvas) {
    const section = canvas.closest(".slide");
    const index = parseInt(section.dataset.index, 10);
    const generate = silhouetteGenerators[index] || silhouetteGenerators[0];
    const rawPoints = generate();

    let target = window.innerWidth < 768 ? 600 : 1200;
    if (navigator.connection && navigator.connection.saveData) target = Math.round(target * 0.4);
    target = clamp(target, 300, rawPoints.length);

    const points = [];
    const step = Math.ceil(rawPoints.length / target);
    for (let i = 0; i < rawPoints.length; i += step) points.push(rawPoints[i]);

    const scale = Math.min(canvas.clientWidth, canvas.clientHeight) * 0.35;
    const cx = canvas.clientWidth / 2;
    const cy = canvas.clientHeight / 2;

    const positions = new Float32Array(points.length * 3);
    const origins = new Float32Array(points.length * 3);
    const velocities = new Float32Array(points.length * 3);
    const sizes = new Float32Array(points.length);
    const colors = new Float32Array(points.length * 3);

    const sectionStyles = getComputedStyle(section);
    const accentColor = new THREE.Color(sectionStyles.getPropertyValue("--accent").trim() || "#ffffff");
    const inkColor = new THREE.Color(sectionStyles.getPropertyValue("--ink").trim() || "#ffffff");

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      origins[i * 3] = cx + p.x * scale;
      origins[i * 3 + 1] = cy + p.y * scale;
      origins[i * 3 + 2] = p.z * scale * 0.5;
      positions[i * 3] = origins[i * 3];
      positions[i * 3 + 1] = origins[i * 3 + 1];
      positions[i * 3 + 2] = origins[i * 3 + 2];
      velocities[i * 3] = velocities[i * 3 + 1] = velocities[i * 3 + 2] = 0;
      sizes[i] = Math.random() * 2 + 1;
      const c = new THREE.Color().copy(accentColor).lerp(inkColor, Math.random() * 0.4);
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({ size: 2, vertexColors: true, transparent: true, opacity: 0.9, sizeAttenuation: true });
    const scene = new THREE.Scene();
    const pointsMesh = new THREE.Points(geometry, material);
    scene.add(pointsMesh);

    const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = scale * 2.5;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    let mouseX = 0, mouseY = 0, hasMouse = false;

    function getPointerNorm(x, y) {
      const rect = canvas.getBoundingClientRect();
      return { x: ((x - rect.left) / rect.width) * 2 - 1, y: -((y - rect.top) / rect.height) * 2 + 1 };
    }

    canvas.addEventListener("pointermove", (e) => {
      if (reduceMotionQuery.matches) return;
      const n = getPointerNorm(e.clientX, e.clientY);
      mouseX = n.x; mouseY = n.y; hasMouse = true;
    }, { passive: true });

    canvas.addEventListener("pointerleave", () => { hasMouse = false; }, { passive: true });

    canvas.addEventListener("pointerdown", (e) => {
      if (reduceMotionQuery.matches) return;
      const n = getPointerNorm(e.clientX, e.clientY);
      mouseX = n.x; mouseY = n.y; hasMouse = true;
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
        velocities[i * 3] = velocities[i * 3 + 1] = velocities[i * 3 + 2] = 0;
      }
    }

    function setReduced(reduced) {
      if (reduced) { material.opacity = 0.4; material.size = 1; hasMouse = false; }
      else { material.opacity = 0.9; material.size = 2; }
    }

    return {
      scene, camera, renderer, geometry, material, positions, origins, velocities, sizes,
      pointsCount: points.length, mouseX: () => mouseX, mouseY: () => mouseY, hasMouse: () => hasMouse,
      applyScatter, scatterAll, reset, setReduced,
      update(dt) {
        const gravity = 900, stiffness = 45, damping = 8;
        let active = 0;
        for (let i = 0; i < points.length; i++) {
          const dx = origins[i * 3] - positions[i * 3];
          const dy = origins[i * 3 + 1] - positions[i * 3 + 1];
          const dz = origins[i * 3 + 2] - positions[i * 3 + 2];
          velocities[i * 3] += dx * stiffness * dt;
          velocities[i * 3 + 1] += dy * stiffness * dt;
          velocities[i * 3 + 2] += dz * stiffness * dt;
          velocities[i * 3 + 1] += gravity * dt;
          velocities[i * 3] *= 1 - damping * dt;
          velocities[i * 3 + 1] *= 1 - damping * dt;
          velocities[i * 3 + 2] *= 1 - damping * dt;
          positions[i * 3] += velocities[i * 3] * dt;
          positions[i * 3 + 1] += velocities[i * 3 + 1] * dt;
          positions[i * 3 + 2] += velocities[i * 3 + 2] * dt;
          const moveDist = Math.sqrt((positions[i * 3] - origins[i * 3]) ** 2 + (positions[i * 3 + 1] - origins[i * 3 + 1]) ** 2 + (positions[i * 3 + 2] - origins[i * 3 + 2]) ** 2);
          if (moveDist < 0.5 && Math.abs(velocities[i * 3]) + Math.abs(velocities[i * 3 + 1]) < 2) {
            positions[i * 3] = origins[i * 3];
            positions[i * 3 + 1] = origins[i * 3 + 1];
            positions[i * 3 + 2] = origins[i * 3 + 2];
            velocities[i * 3] = velocities[i * 3 + 1] = velocities[i * 3 + 2] = 0;
          } else active++;
        }
        geometry.attributes.position.needsUpdate = true;
        return active > 0;
      },
      draw() { renderer.render(scene, camera); },
      resize() {
        const rect = canvas.getBoundingClientRect();
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
        renderer.setSize(rect.width, rect.height);
      },
      destroy() { renderer.dispose(); geometry.dispose(); material.dispose(); },
    };
  }

  function getField(canvas) {
    if (!fieldMap.has(canvas)) fieldMap.set(canvas, createField(canvas));
    return fieldMap.get(canvas);
  }

  function activateField(canvas) {
    const field = getField(canvas);
    activeFields.add(field);
    field.setReduced(reduceMotionQuery.matches);
    field.resize();
    if (reduceMotionQuery.matches) { field.reset(); field.draw(); }
    else { field.draw(); if (field.pointsCount > 0) requestFrame(); }
  }

  function deactivateField(canvas) {
    const field = fieldMap.get(canvas);
    if (field) activeFields.delete(field);
  }

  function requestFrame() {
    if (frameRequested) return;
    frameRequested = true;
    rafId = requestAnimationFrame(tick);
  }
  function cancelFrame() {
    frameRequested = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  let lastTime = 0;
  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000 || 1 / 60, 1 / 30);
    lastTime = now;
    let anyActive = false;
    for (const field of activeFields) {
      const stillActive = field.update(dt);
      field.draw();
      if (stillActive || field.hasMouse()) anyActive = true;
    }
    if (anyActive) requestFrame(); else cancelFrame();
  }

  // IntersectionObserver: activate particles on visible slide
  if ("IntersectionObserver" in window) {
    const canvasObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const canvas = entry.target;
        if (entry.isIntersecting) activateField(canvas);
        else deactivateField(canvas);
      }
    }, { rootMargin: "100px 0px" });
    canvases.forEach((c) => canvasObserver.observe(c));
  } else {
    canvases.forEach((c) => activateField(c));
  }

  // Resize handlers
  window.addEventListener("resize", () => {
    canvases.forEach((c) => { const f = fieldMap.get(c); if (f) f.resize(); });
  });

  // Reduced motion handler
  reduceMotionQuery.addEventListener("change", (e) => {
    canvases.forEach((c) => {
      const f = fieldMap.get(c);
      if (f) f.setReduced(e.matches);
    });
    if (e.matches) {
      cancelFrame();
      canvases.forEach((c) => { const f = fieldMap.get(c); if (f) { f.reset(); f.draw(); } });
    } else {
      canvases.forEach((c) => { const f = fieldMap.get(c); if (f) f.draw(); });
    }
  });
})();
