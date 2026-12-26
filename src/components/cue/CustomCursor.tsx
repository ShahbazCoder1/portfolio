"use client";
// Precision Telemetry Reticle & Spring Morph Cursor
// Damped harmonic spring follower, velocity squash-and-stretch, CAD corner
// bracket lock, context-aware pill labels, tapering canvas trail, and click ripples.

import { useEffect, useRef } from "react";

type TrailPoint = {
  x: number;
  y: number;
  life: number;
};

type Ripple = {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  maxR: number;
  accent: boolean;
};

type CursorMode = "default" | "interactive" | "card" | "text" | "ascii" | "heatmap";

const SNAP_SELECTOR =
  ".mgt-item, .mode-btn, .af-tg, .cpx-ib, .md-raw-link, .section-more, .cpx-it";
const CARD_SELECTOR = ".stuff-card, .writing-link";
const INTERACTIVE_SELECTOR =
  'a[href], button, [role="button"], [role="menuitem"], summary';

function detectTarget(el: Element | null): {
  mode: CursorMode;
  target: HTMLElement | null;
  label: string;
} {
  if (!el) return { mode: "default", target: null, label: "" };

  const asciiCanvas = el.closest(".af-mark canvas") as HTMLElement | null;
  if (asciiCanvas) {
    return { mode: "ascii", target: asciiCanvas, label: "SCRAMBLE" };
  }

  const ghDay = el.closest(".gh-day") as HTMLElement | null;
  if (ghDay) {
    return { mode: "heatmap", target: ghDay, label: "" };
  }

  const snapEl = el.closest(SNAP_SELECTOR) as HTMLElement | null;
  if (snapEl) {
    if (snapEl.matches(".mode-btn")) {
      return { mode: "interactive", target: snapEl, label: "MODE" };
    }
    if (snapEl.matches(".af-tg")) {
      return { mode: "interactive", target: snapEl, label: "THEME" };
    }
    if (snapEl.matches(".cpx-ib")) {
      return { mode: "interactive", target: snapEl, label: "EXPORT" };
    }
    if (snapEl.matches(".md-raw-link")) {
      return { mode: "interactive", target: snapEl, label: "RAW" };
    }
    if (snapEl.matches(".mgt-item")) {
      return { mode: "interactive", target: snapEl, label: "" };
    }
    return { mode: "interactive", target: snapEl, label: "VIEW →" };
  }

  const cardEl = el.closest(CARD_SELECTOR) as HTMLElement | null;
  if (cardEl) {
    const isLink = cardEl.tagName === "A";
    return {
      mode: "card",
      target: cardEl,
      label: isLink ? "OPEN ↗" : ""
    };
  }

  const interactiveEl = el.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
  if (interactiveEl) {
    const isExternal =
      interactiveEl.tagName === "A" &&
      interactiveEl.getAttribute("target") === "_blank";
    const isMail =
      interactiveEl.tagName === "A" &&
      (interactiveEl.getAttribute("href") || "").startsWith("mailto:");
    return {
      mode: "interactive",
      target: interactiveEl,
      label: isMail ? "EMAIL" : isExternal ? "OPEN ↗" : "GO →"
    };
  }

  if (el.closest(".md-pre, p, h1, h2, h3, h4, li, code, pre, input, textarea")) {
    const inTextField = Boolean(el.closest(".md-pre, input, textarea"));
    if (inTextField) {
      return { mode: "text", target: null, label: "" };
    }
  }

  return { mode: "default", target: null, label: "" };
}

export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const bracketsRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

    if (!finePointer?.matches || reducedMotion?.matches) {
      return;
    }

    const root = rootRef.current;
    const canvas = canvasRef.current;
    const core = coreRef.current;
    const ring = ringRef.current;
    const brackets = bracketsRef.current;
    const labelEl = labelRef.current;
    if (!root || !canvas || !core || !ring || !brackets || !labelEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    document.documentElement.classList.add("has-custom-cursor");

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let vw = window.innerWidth;
    let vh = window.innerHeight;

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();

    // Pointer & spring simulation state
    const S = {
      visible: false,
      pressed: false,
      mode: "default" as CursorMode,
      label: "",
      target: null as HTMLElement | null,
      // Raw pointer position
      mx: -200,
      my: -200,
      // Spring follower for momentum ring
      rx: -200,
      ry: -200,
      vrx: 0,
      vry: 0,
      // Spring box for CAD corner brackets
      bx: -200,
      by: -200,
      bw: 36,
      bh: 36,
      vbx: 0,
      vby: 0,
      vbw: 0,
      vbh: 0,
      // Target box
      tbx: -200,
      tby: -200,
      tbw: 36,
      tbh: 36,
      // Trailing label spring
      lx: -200,
      ly: -200,
      vlx: 0,
      vly: 0,
      // Velocity trail + ripples
      trail: [] as TrailPoint[],
      ripples: [] as Ripple[],
      lastAddX: -999,
      lastAddY: -999,
      lastTime: 0,
      raf: 0,
      speed: 0,
      angle: 0,
      bracketOpacity: 0,
      ringOpacity: 1,
      scaleClick: 1
    };

    function setVisualMode(mode: CursorMode, target: HTMLElement | null, label: string) {
      if (S.mode !== mode) {
        S.mode = mode;
        root?.setAttribute("data-cursor-mode", mode);
      }
      S.target = target;
      if (S.label !== label) {
        S.label = label;
        if (labelEl) {
          labelEl.textContent = label;
          labelEl.classList.toggle("is-on", Boolean(label) && S.visible);
        }
      }
    }

    function updateHoverFromPoint(x: number, y: number) {
      const hit = document.elementFromPoint(x, y);
      const info = detectTarget(hit);
      setVisualMode(info.mode, info.target, info.label);
    }

    function startLoop() {
      if (!S.raf) {
        S.lastTime = 0;
        S.raf = requestAnimationFrame(frame);
      }
    }

    function springStep(
      val: number,
      vel: number,
      target: number,
      k: number,
      c: number,
      dt: number
    ): [number, number] {
      const h = dt / 2;
      let x = val;
      let v = vel;
      for (let i = 0; i < 2; i++) {
        const a = k * (target - x) - c * v;
        v += a * h;
        x += v * h;
      }
      return [x, v];
    }

    function frame(now: number) {
      if (!ctx || !core || !ring || !brackets || !labelEl || !root) {
        S.raf = 0;
        return;
      }

      const dt = Math.min(1 / 30, (now - (S.lastTime || now)) / 1000 || 1 / 60);
      S.lastTime = now;

      // Update ring spring target (slight magnetic pull toward small snapped controls)
      let ringTargetX = S.mx;
      let ringTargetY = S.my;
      if (S.mode === "interactive" && S.target && S.target.matches(SNAP_SELECTOR)) {
        const rect = S.target.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        ringTargetX = S.mx + (cx - S.mx) * 0.18;
        ringTargetY = S.my + (cy - S.my) * 0.18;
      } else if (S.mode === "heatmap" && S.target) {
        const rect = S.target.getBoundingClientRect();
        ringTargetX = rect.left + rect.width / 2;
        ringTargetY = rect.top + rect.height / 2;
      }

      [S.rx, S.vrx] = springStep(S.rx, S.vrx, ringTargetX, 290, 26, dt);
      [S.ry, S.vry] = springStep(S.ry, S.vry, ringTargetY, 290, 26, dt);

      const speed = Math.hypot(S.vrx, S.vry);
      S.speed = speed;
      if (speed > 28) {
        S.angle = Math.atan2(S.vry, S.vrx);
      }

      // Compute bracket box target
      let targetBracketAlpha = 0;
      if (
        S.visible &&
        S.target &&
        (S.mode === "interactive" || S.mode === "card" || S.mode === "heatmap")
      ) {
        const rect = S.target.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const pad = S.mode === "heatmap" ? 2.5 : S.mode === "card" ? 4 : 5;
          S.tbx = rect.left + rect.width / 2;
          S.tby = rect.top + rect.height / 2;
          S.tbw = Math.min(vw - 12, rect.width + pad * 2);
          S.tbh = Math.min(vh - 12, rect.height + pad * 2);
          targetBracketAlpha = 1;
        }
      } else {
        S.tbx = S.rx;
        S.tby = S.ry;
        S.tbw = 24;
        S.tbh = 24;
      }

      [S.bx, S.vbx] = springStep(S.bx, S.vbx, S.tbx, 380, 32, dt);
      [S.by, S.vby] = springStep(S.by, S.vby, S.tby, 380, 32, dt);
      [S.bw, S.vbw] = springStep(S.bw, S.vbw, S.tbw, 380, 32, dt);
      [S.bh, S.vbh] = springStep(S.bh, S.vbh, S.tbh, 380, 32, dt);

      S.bracketOpacity += (targetBracketAlpha - S.bracketOpacity) * Math.min(1, dt * 16);

      const targetRingAlpha =
        S.visible && (S.mode === "default" || S.mode === "ascii") ? 1 : 0;
      S.ringOpacity += (targetRingAlpha - S.ringOpacity) * Math.min(1, dt * 15);

      const targetScaleClick = S.pressed ? 0.78 : 1;
      S.scaleClick += (targetScaleClick - S.scaleClick) * Math.min(1, dt * 24);

      // Trailing context pill label
      const labelOffsetX = S.mx > vw - 140 ? -18 : 22;
      const labelOffsetY = S.my > vh - 70 ? -24 : 22;
      [S.lx, S.vlx] = springStep(S.lx, S.vlx, S.mx + labelOffsetX, 240, 24, dt);
      [S.ly, S.vly] = springStep(S.ly, S.vly, S.my + labelOffsetY, 240, 24, dt);

      // Apply GPU transforms
      core.style.transform = `translate3d(${S.mx.toFixed(2)}px, ${S.my.toFixed(2)}px, 0) translate(-50%, -50%) scale(${S.scaleClick.toFixed(3)})`;

      const stretch =
        S.mode === "default" ? Math.min(0.46, speed / 2100) : 0;
      const sx = (1 + stretch) * (S.pressed ? 0.84 : 1);
      const sy = (1 - stretch * 0.62) * (S.pressed ? 0.84 : 1);
      const ringSize =
        S.mode === "ascii" ? 56 : S.mode === "interactive" ? 40 : 30;
      const deg = (S.angle * 180) / Math.PI;
      ring.style.width = `${ringSize}px`;
      ring.style.height = `${ringSize}px`;
      ring.style.opacity = S.ringOpacity.toFixed(3);
      ring.style.transform = `translate3d(${S.rx.toFixed(2)}px, ${S.ry.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${deg.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;

      brackets.style.width = `${Math.max(12, S.bw).toFixed(2)}px`;
      brackets.style.height = `${Math.max(12, S.bh).toFixed(2)}px`;
      brackets.style.opacity = S.bracketOpacity.toFixed(3);
      brackets.style.transform = `translate3d(${S.bx.toFixed(2)}px, ${S.by.toFixed(2)}px, 0) translate(-50%, -50%)`;

      const alignRight = S.mx > vw - 140;
      labelEl.style.transform = `translate3d(${S.lx.toFixed(2)}px, ${S.ly.toFixed(2)}px, 0) translate(${alignRight ? "-100%" : "0"}, -50%)`;
      labelEl.classList.toggle("is-on", Boolean(S.label) && S.visible);

      // Draw canvas motion trail + click ripples
      ctx.clearRect(0, 0, vw, vh);
      const isDark = document.documentElement.dataset.theme === "dark";
      const trailRgb = isDark ? "242,242,244" : "17,17,19";
      const accentRgb = isDark ? "104,120,255" : "61,80,232";

      // Age & prune trail
      for (let i = S.trail.length - 1; i >= 0; i--) {
        S.trail[i].life -= dt * 3.8;
        if (S.trail[i].life <= 0) S.trail.splice(i, 1);
      }

      if (S.trail.length > 2) {
        const fastMix = Math.min(1, Math.max(0, (speed - 280) / 1100));
        for (let i = 1; i < S.trail.length; i++) {
          const p0 = S.trail[i - 1];
          const p1 = S.trail[i];
          const alpha = Math.max(0, Math.min(1, p1.life));
          const useAccent = fastMix > 0.28 || S.mode === "ascii";
          const rgb = useAccent ? accentRgb : trailRgb;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(${rgb}, ${(alpha * (isDark ? 0.34 : 0.22)).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.75, alpha * (useAccent ? 2.4 : 1.7));
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }

      // Draw click shockwave ripples
      for (let i = S.ripples.length - 1; i >= 0; i--) {
        const rp = S.ripples[i];
        rp.age += dt;
        const p = rp.age / rp.maxAge;
        if (p >= 1) {
          S.ripples.splice(i, 1);
          continue;
        }
        const eased = 1 - Math.pow(1 - p, 3);
        const radius = 5 + rp.maxR * eased;
        const alpha = (1 - p) * (rp.accent ? 0.65 : 0.42);
        const rgb = rp.accent ? accentRgb : trailRgb;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4 * (1 - p * 0.6);
        ctx.stroke();
      }

      // Sleep rAF when completely settled to save CPU
      const stillMoving =
        Math.hypot(S.vrx, S.vry) > 0.35 ||
        Math.hypot(ringTargetX - S.rx, ringTargetY - S.ry) > 0.3 ||
        Math.hypot(S.vbx, S.vby) > 0.4 ||
        Math.hypot(S.tbx - S.bx, S.tby - S.by) > 0.35 ||
        Math.abs(S.vbw) + Math.abs(S.vbh) > 0.4 ||
        Math.abs(S.tbw - S.bw) + Math.abs(S.tbh - S.bh) > 0.35 ||
        Math.hypot(S.vlx, S.vly) > 0.4 ||
        Math.abs(targetBracketAlpha - S.bracketOpacity) > 0.01 ||
        Math.abs(targetRingAlpha - S.ringOpacity) > 0.01 ||
        Math.abs(targetScaleClick - S.scaleClick) > 0.005 ||
        S.trail.length > 0 ||
        S.ripples.length > 0;

      S.raf = stillMoving ? requestAnimationFrame(frame) : 0;
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const wasHidden = !S.visible;
      S.visible = true;
      S.mx = e.clientX;
      S.my = e.clientY;
      root.classList.add("is-visible");

      if (wasHidden) {
        S.rx = S.bx = S.lx = e.clientX;
        S.ry = S.by = S.ly = e.clientY;
        S.vrx = S.vry = S.vbx = S.vby = 0;
      }

      // Push trail sample only when pointer moved meaningfully
      if (Math.hypot(e.clientX - S.lastAddX, e.clientY - S.lastAddY) > 4) {
        S.trail.push({ x: e.clientX, y: e.clientY, life: 1 });
        if (S.trail.length > 18) S.trail.shift();
        S.lastAddX = e.clientX;
        S.lastAddY = e.clientY;
      }

      const info = detectTarget(e.target as Element | null);
      setVisualMode(info.mode, info.target, info.label);
      startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      S.pressed = true;
      root.classList.add("is-pressed");
      S.ripples.push({
        x: e.clientX,
        y: e.clientY,
        age: 0,
        maxAge: 0.48,
        maxR: S.mode === "interactive" || S.mode === "card" ? 34 : 26,
        accent: S.mode !== "default" && S.mode !== "text"
      });
      if (S.ripples.length > 5) S.ripples.shift();
      startLoop();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      S.pressed = false;
      root.classList.remove("is-pressed");
      startLoop();
    };

    const onPointerLeave = () => {
      S.visible = false;
      S.pressed = false;
      root.classList.remove("is-visible", "is-pressed");
      labelEl.classList.remove("is-on");
      S.target = null;
      startLoop();
    };

    const onScroll = () => {
      if (!S.visible) return;
      updateHoverFromPoint(S.mx, S.my);
      startLoop();
    };

    const onBlur = () => {
      onPointerLeave();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("blur", onBlur);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(S.raf);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("blur", onBlur);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="cc-root"
      data-cursor-mode="default"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="cc-canvas" />
      <div ref={bracketsRef} className="cc-brackets">
        <span className="cc-c cc-tl" />
        <span className="cc-c cc-tr" />
        <span className="cc-c cc-bl" />
        <span className="cc-c cc-br" />
      </div>
      <div ref={ringRef} className="cc-ring" />
      <div ref={coreRef} className="cc-core" />
      <div ref={labelRef} className="cc-label" />
    </div>
  );
}
