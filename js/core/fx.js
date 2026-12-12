/**
 * Cinematic Interactive FX Engine for The Call Interactive:
 * - Adaptive per-game stage color theming (smooth CSS @property transitions + canvas RGB lerp)
 * - Silky 60fps physics-lerp pointer-tracking 3D tilt + holographic spotlight glare ([data-tilt])
 * - Smooth scroll reveal observer ([data-reveal])
 * - Animated numeric telemetry counters ([data-counter])
 * - Luminous ambient ember & constellation canvas behind Home Hero
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  const isCoarsePointer =
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  const DEFAULT_THEME = {
    accent: "#FF5238",
    accent2: "#FFB02E",
    glow: "rgba(255, 82, 56, 0.30)",
    glow2: "rgba(255, 176, 46, 0.16)",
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

  /**
   * Silky physics-lerp 3D tilt: interpolates rotateX/rotateY and glare position
   * smoothly across animation frames so motion feels weightful and never snaps.
   */
  function initTilt(container) {
    if (isCoarsePointer) return;
    const scope = container || document;
    const elements = scope.querySelectorAll("[data-tilt]");

    elements.forEach((el) => {
      if (el.dataset.tiltBound === "1") return;
      el.dataset.tiltBound = "1";

      const maxTilt = Number(el.dataset.tiltMax) || 6;
      const state = {
        curX: 0,
        curY: 0,
        tgtX: 0,
        tgtY: 0,
        curMx: 50,
        curMy: 50,
        tgtMx: 50,
        tgtMy: 50,
        hovering: false,
        rafId: null
      };

      function step() {
        const ease = state.hovering ? 0.14 : 0.1;
        state.curX += (state.tgtX - state.curX) * ease;
        state.curY += (state.tgtY - state.curY) * ease;
        state.curMx += (state.tgtMx - state.curMx) * 0.18;
        state.curMy += (state.tgtMy - state.curMy) * 0.18;

        el.style.setProperty("--mx", `${state.curMx.toFixed(1)}%`);
        el.style.setProperty("--my", `${state.curMy.toFixed(1)}%`);

        const settled =
          !state.hovering &&
          Math.abs(state.curX) < 0.03 &&
          Math.abs(state.curY) < 0.03;

        if (settled) {
          state.curX = 0;
          state.curY = 0;
          el.style.transform = "";
          el.classList.remove("is-tilting");
          state.rafId = null;
          return;
        }

        el.style.transform = `perspective(1100px) rotateX(${state.curX.toFixed(2)}deg) rotateY(${state.curY.toFixed(2)}deg) translateZ(0)`;
        state.rafId = requestAnimationFrame(step);
      }

      function ensureLoop() {
        if (!state.rafId) {
          state.rafId = requestAnimationFrame(step);
        }
      }

      el.addEventListener(
        "pointerenter",
        () => {
          state.hovering = true;
          el.classList.add("is-tilting");
          ensureLoop();
        },
        { passive: true }
      );

      el.addEventListener(
        "pointermove",
        (evt) => {
          const rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = Math.max(0, Math.min(1, (evt.clientX - rect.left) / rect.width));
          const y = Math.max(0, Math.min(1, (evt.clientY - rect.top) / rect.height));
          state.tgtY = (x - 0.5) * (maxTilt * 2);
          state.tgtX = (0.5 - y) * (maxTilt * 2);
          state.tgtMx = x * 100;
          state.tgtMy = y * 100;
          state.hovering = true;
          el.classList.add("is-tilting");
          ensureLoop();
        },
        { passive: true }
      );

      el.addEventListener(
        "pointerleave",
        () => {
          state.hovering = false;
          state.tgtX = 0;
          state.tgtY = 0;
          ensureLoop();
        },
        { passive: true }
      );
    });
  }

  function animateCounter(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    const raw = (el.textContent || "").trim();
    const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;

    const target = Number(match[1]);
    const suffix = match[2] || "";
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
    const padTwo = match[1].length === 2 && match[1].startsWith("0");
    const duration = 850;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      let formatted = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      if (padTwo && formatted.length < 2) {
        formatted = "0" + formatted;
      }
      el.textContent = formatted + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = raw;
      }
    }

    requestAnimationFrame(tick);
  }

  function initReveal(container) {
    const scope = container || document;
    const items = scope.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (typeof IntersectionObserver === "undefined") {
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
            entry.target.querySelectorAll("[data-counter]").forEach(animateCounter);
            if (entry.target.hasAttribute("data-counter")) {
              animateCounter(entry.target);
            }
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach((el) => {
      if (el.classList.contains("is-revealed")) return;
      observer.observe(el);
    });

    scope.querySelectorAll("[data-counter]").forEach((el) => {
      if (!el.closest("[data-reveal]")) {
        animateCounter(el);
      }
    });
  }

  function initAmbientCanvas(canvasId) {
    const canvas = document.getElementById(canvasId || "hero-ambient-canvas");
    if (!canvas || canvasRunning) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvasRunning = true;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: 0.5, y: 0.5, curX: 0.5, curY: 0.5 };

    const COUNT = 56;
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
          r: 1.1 + Math.random() * 2.4,
          vx: (Math.random() - 0.5) * 0.28,
          vy: -0.18 - Math.random() * 0.36,
          alpha: 0.22 + Math.random() * 0.52,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    resize();
    seed();

    window.addEventListener("resize", resize);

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
      if (!document.hidden && window.scrollY < height + 300) {
        frame += 0.016;
        pointer.curX += (pointer.x - pointer.curX) * 0.06;
        pointer.curY += (pointer.y - pointer.curY) * 0.06;

        for (let c = 0; c < 3; c += 1) {
          currentRgb[c] += (targetRgb[c] - currentRgb[c]) * 0.05;
        }
        const r = Math.round(currentRgb[0]);
        const g = Math.round(currentRgb[1]);
        const b = Math.round(currentRgb[2]);

        ctx.clearRect(0, 0, width, height);

        const offsetX = (pointer.curX - 0.5) * 26;
        const offsetY = (pointer.curY - 0.5) * 18;

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -16) {
            p.y = height + 16;
            p.x = Math.random() * width;
          }
          if (p.x < -16) p.x = width + 16;
          if (p.x > width + 16) p.x = -16;

          const twinkle = 0.62 + 0.38 * Math.sin(frame * 2.2 + p.phase);
          const drawX = p.x + offsetX * (p.r * 0.38);
          const drawY = p.y + offsetY * (p.r * 0.38);

          // Soft halo for larger luminous embers
          if (p.r > 2.2) {
            ctx.beginPath();
            ctx.arc(drawX, drawY, p.r * 3.4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(p.alpha * twinkle * 0.16).toFixed(3)})`;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(drawX, drawY, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(p.alpha * twinkle).toFixed(3)})`;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j += 1) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 13000) {
              const lineAlpha = (1 - distSq / 13000) * 0.12;
              ctx.beginPath();
              ctx.moveTo(drawX, drawY);
              ctx.lineTo(
                p2.x + offsetX * (p2.r * 0.38),
                p2.y + offsetY * (p2.r * 0.38)
              );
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
