/**
 * Cinematic Interactive FX Engine for The Call Interactive:
 * - Adaptive per-game stage color theming (CSS custom properties + canvas tint)
 * - 60fps pointer-tracking 3D tilt + holographic spotlight glare ([data-tilt])
 * - Scroll reveal observer ([data-reveal])
 * - Lightweight ambient ember/constellation canvas behind Home Hero
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isCoarsePointer =
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  const DEFAULT_THEME = {
    accent: "#FF5238",
    accent2: "#FFB02E",
    glow: "rgba(255, 82, 56, 0.26)",
    glow2: "rgba(255, 176, 46, 0.15)",
    rgb: "255, 82, 56"
  };

  let targetRgb = [255, 82, 56];
  let currentRgb = [255, 82, 56];
  let canvasRunning = false;
  let scrollListenerBound = false;

  function parseRgb(str) {
    const parts = String(str || "255, 82, 56")
      .split(",")
      .map((n) => Number(n.trim()));
    if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
      return parts;
    }
    return [255, 82, 56];
  }

  function applyStageTheme(theme) {
    const t = theme || DEFAULT_THEME;
    const root = document.documentElement.style;
    root.setProperty("--stage-accent", t.accent || DEFAULT_THEME.accent);
    root.setProperty("--stage-accent-2", t.accent2 || DEFAULT_THEME.accent2);
    root.setProperty("--stage-glow", t.glow || DEFAULT_THEME.glow);
    root.setProperty("--stage-glow-2", t.glow2 || DEFAULT_THEME.glow2);
    root.setProperty("--stage-rgb", t.rgb || DEFAULT_THEME.rgb);
    targetRgb = parseRgb(t.rgb || DEFAULT_THEME.rgb);
  }

  function initTilt(container) {
    if (prefersReducedMotion || isCoarsePointer) return;
    const scope = container || document;
    const elements = scope.querySelectorAll("[data-tilt]");

    elements.forEach((el) => {
      if (el.dataset.tiltBound === "1") return;
      el.dataset.tiltBound = "1";

      const maxTilt = Number(el.dataset.tiltMax) || 6;
      let rafId = null;

      function handleMove(evt) {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (evt.clientX - rect.left) / rect.width;
        const y = (evt.clientY - rect.top) / rect.height;
        const rotY = (x - 0.5) * (maxTilt * 2);
        const rotX = (0.5 - y) * (maxTilt * 2);

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
          el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
          el.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(0)`;
        });
      }

      function handleLeave() {
        if (rafId) cancelAnimationFrame(rafId);
        el.style.transform = "";
      }

      el.addEventListener("pointermove", handleMove, { passive: true });
      el.addEventListener("pointerleave", handleLeave, { passive: true });
    });
  }

  function initReveal(container) {
    const scope = container || document;
    const items = scope.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.revealDelay) || 0;
            if (delay > 0) {
              entry.target.style.transitionDelay = `${delay}ms`;
            }
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => {
      if (el.classList.contains("is-revealed")) return;
      observer.observe(el);
    });
  }

  function initAmbientCanvas(canvasId) {
    const canvas = document.getElementById(canvasId || "hero-ambient-canvas");
    if (!canvas || canvasRunning || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvasRunning = true;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: 0.5, y: 0.5 };

    const COUNT = 44;
    const particles = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 360);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      particles.length = 0;
      for (let i = 0; i < COUNT; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1 + Math.random() * 2.1,
          vx: (Math.random() - 0.5) * 0.24,
          vy: -0.14 - Math.random() * 0.3,
          alpha: 0.16 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    resize();
    seed();

    window.addEventListener("resize", () => {
      resize();
    });

    const heroRoot = document.getElementById("hero-stage-root");
    if (heroRoot) {
      heroRoot.addEventListener(
        "pointermove",
        (evt) => {
          const rect = heroRoot.getBoundingClientRect();
          if (rect.width && rect.height) {
            pointer.x = (evt.clientX - rect.left) / rect.width;
            pointer.y = (evt.clientY - rect.top) / rect.height;
          }
        },
        { passive: true }
      );
    }

    let frame = 0;
    function tick() {
      if (!document.hidden && window.scrollY < height + 260) {
        frame += 0.014;
        for (let c = 0; c < 3; c += 1) {
          currentRgb[c] += (targetRgb[c] - currentRgb[c]) * 0.045;
        }
        const r = Math.round(currentRgb[0]);
        const g = Math.round(currentRgb[1]);
        const b = Math.round(currentRgb[2]);

        ctx.clearRect(0, 0, width, height);

        const offsetX = (pointer.x - 0.5) * 18;
        const offsetY = (pointer.y - 0.5) * 14;

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;

          const twinkle = 0.65 + 0.35 * Math.sin(frame * 2 + p.phase);
          const drawX = p.x + offsetX * (p.r * 0.35);
          const drawY = p.y + offsetY * (p.r * 0.35);

          ctx.beginPath();
          ctx.arc(drawX, drawY, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(p.alpha * twinkle).toFixed(3)})`;
          ctx.fill();

          // Subtle constellation links between close particles
          for (let j = i + 1; j < particles.length; j += 1) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 11500) {
              const lineAlpha = (1 - distSq / 11500) * 0.09;
              ctx.beginPath();
              ctx.moveTo(drawX, drawY);
              ctx.lineTo(p2.x + offsetX * (p2.r * 0.35), p2.y + offsetY * (p2.r * 0.35));
              ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lineAlpha.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function initHeaderScroll() {
    if (scrollListenerBound) return;
    scrollListenerBound = true;

    function sync() {
      const header = document.getElementById("site-header");
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    }

    window.addEventListener("scroll", sync, { passive: true });
    sync();
  }

  TCI.fx = {
    DEFAULT_THEME,
    applyStageTheme,
    initTilt,
    initReveal,
    initAmbientCanvas,
    initHeaderScroll
  };
})();
