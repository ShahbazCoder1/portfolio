"use client";
// Cue: Ascii Wordmark Footer Ripple (https://cuedesign.space)
// 60fps canvas glyph atlas, hover scramble shimmer, blue theme ripple.

import Link from "next/link";
import { useEffect, useRef } from "react";

export type AsciiFooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type AsciiFooterColumn = {
  title: string;
  links: AsciiFooterLink[];
};

export type AsciiFooterProps = {
  brand: string;
  title: string;
  tagline: string;
  columns: AsciiFooterColumn[];
  copyright: string;
  bottomLinks: AsciiFooterLink[];
  theme: "light" | "dark";
  onToggleTheme: () => void;
  ramp?: string;
  stretch?: number;
  transitionMs?: number;
};

type Cell = {
  x: number;
  y: number;
  cov: number;
  gi: number;
  heat: number;
  delay: number;
  seed: number;
  wait: number;
};

const LV = 24;
const ACCENT = "61,80,232";
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function AsciiFooter({
  brand,
  title,
  tagline,
  columns,
  copyright,
  bottomLinks,
  theme,
  onToggleTheme,
  ramp = " .:-=+*#%@",
  stretch = 1.32,
  transitionMs = 1450
}: AsciiFooterProps) {
  const dark = theme === "dark";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstTheme = useRef(true);

  const live = useRef({
    dark,
    ramp,
    transitionMs,
    tStart: -1,
    colT: -1e9,
    ox: 0,
    oy: 0,
    maxR: 1,
    dirty: true
  });

  useEffect(() => {
    const L = live.current;
    L.dark = dark;
    L.ramp = ramp;
    L.transitionMs = transitionMs;

    if (firstTheme.current) {
      firstTheme.current = false;
      L.colT = -1e9;
      L.dirty = true;
      return;
    }

    const cv = canvasRef.current;
    const tg = toggleRef.current;
    if (cv) {
      const cr = cv.getBoundingClientRect();
      const W = cr.width;
      const H = cr.height;
      const tr = tg
        ? tg.getBoundingClientRect()
        : ({ left: cr.right - 40, top: cr.top - 40, width: 0, height: 0 } as DOMRect);
      L.ox = tr.left + tr.width / 2 - cr.left;
      L.oy = tr.top + tr.height / 2 - cr.top;
      L.maxR =
        Math.max(
          Math.hypot(L.ox, L.oy - H),
          Math.hypot(L.ox - W, L.oy - H),
          Math.hypot(L.ox, L.oy),
          Math.hypot(L.ox - W, L.oy)
        ) + 160;
    }
    L.tStart = performance.now() + 16;
    L.colT = L.tStart;
    L.dirty = true;
  }, [dark, ramp, transitionMs]);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const L = live.current;

    let W = 0;
    let H = 0;
    let cw = 0;
    let gw = 0;
    let gh = 0;
    let cells: Cell[] = [];
    let raf = 0;
    let alive = true;
    let atlas: HTMLCanvasElement | null = null;
    let atlasFor = "";
    let px = -1e4;
    let py = -1e4;
    let inside = false;
    let last = performance.now();
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    function build() {
      if (!cv || !ctx) return;
      W = cv.clientWidth;
      H = Math.round(W * 0.25);
      if (!W) return;
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.style.height = `${H}px`;
      cw = Math.max(5, W / 185);
      const ch = cw * 1.48;

      const m = document.createElement("canvas");
      m.width = W;
      m.height = H;
      const mx = m.getContext("2d");
      if (!mx) return;
      const R = L.ramp;
      mx.font = `800 ${H / stretch}px Inter, system-ui, sans-serif`;
      const sc = W / Math.max(1, mx.measureText(brand).width);
      mx.font = `800 ${(H / stretch) * sc * 0.96}px Inter, system-ui, sans-serif`;
      let mt = mx.measureText(brand);
      const base = H * 1.02;
      const room = base - H * 0.04;
      if (mt.actualBoundingBoxAscent * stretch > room) {
        mx.font = `800 ${(((H / stretch) * sc * 0.96) * room) / (mt.actualBoundingBoxAscent * stretch)}px Inter, system-ui, sans-serif`;
        mt = mx.measureText(brand);
      }
      mx.save();
      mx.scale(1, stretch);
      mx.fillText(brand, (W - mt.width) / 2, base / stretch);
      mx.restore();

      const d = mx.getImageData(0, 0, W, H).data;
      cells = [];
      for (let y = 0; y < H; y += ch) {
        for (let x = 0; x < W; x += cw) {
          let s = 0;
          let n = 0;
          for (let yy = 0; yy < ch; yy += 2) {
            for (let xx = 0; xx < cw; xx += 2) {
              const qx = Math.floor(x + xx);
              const qy = Math.floor(y + yy);
              if (qx < W && qy < H) {
                s += d[(qy * W + qx) * 4 + 3];
                n++;
              }
            }
          }
          const cov = n ? s / n / 255 : 0;
          if (cov < 0.04) continue;
          const i = cells.length;
          const gi = Math.min(R.length - 1, Math.round(cov * (R.length - 1)));
          cells.push({
            x: x + cw / 2,
            y: y + ch / 2,
            cov,
            gi,
            heat: 0,
            delay: rnd(i) * 0.35,
            seed: rnd(i + 7),
            wait: 0
          });
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gw = Math.ceil(cw * 1.4);
      gh = Math.ceil(ch * 1.15);
      atlasFor = "";
      L.dirty = true;
    }

    function ensureAtlas() {
      const key = `${L.ramp}|${ACCENT}|${gw}`;
      if (atlas && atlasFor === key) return;
      atlasFor = key;
      const R = L.ramp;
      atlas = document.createElement("canvas");
      atlas.width = R.length * gw * dpr;
      atlas.height = (LV + 1) * gh * dpr;
      const ax = atlas.getContext("2d");
      if (!ax) return;
      ax.scale(dpr, dpr);
      ax.font = `500 ${Math.round(cw * 1.35)}px "JetBrains Mono", ui-monospace, monospace`;
      ax.textAlign = "center";
      ax.textBaseline = "middle";
      for (let r = 0; r <= LV; r++) {
        const l = Math.round(18 + ((232 - 18) * r) / (LV - 1));
        ax.fillStyle =
          r === LV ? `rgb(${ACCENT})` : `rgb(${l},${l},${Math.min(255, l + 6)})`;
        for (let k = 1; k < R.length; k++) {
          ax.fillText(R[k], k * gw + gw / 2, r * gh + gh / 2);
        }
      }
    }

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      inside = true;
      L.dirty = true;
    };

    const onLeave = () => {
      inside = false;
      px = -1e4;
      py = -1e4;
    };

    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerdown", onMove);
    cv.addEventListener("pointerleave", onLeave);

    function frame(now: number) {
      if (!alive || !ctx) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const R = L.ramp;
      const tt = L.tStart < 0 ? -1 : Math.max(0, (now - L.tStart) / L.transitionMs);
      const waving = tt >= 0 && tt <= 1;
      if (tt > 1) L.tStart = -1;
      const ring = waving ? L.maxR * (0.5 - 0.5 * Math.cos(Math.PI * tt)) : -1;

      let active = waving || inside || now - L.colT < 1050;
      const r = Math.max(115, W * 0.14);
      const t = now / 1000;

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const dist = inside ? Math.hypot(c.x - px, c.y - py) : 1e9;
        if (inside && dist < r) {
          const k = Math.max(0, 1 - dist / r);
          c.wait += dt;
          if (c.wait > c.delay * (1 - k)) {
            c.heat = Math.min(1, c.heat + dt * 6 * k);
          }
        } else {
          c.wait = 0;
          if (c.heat > 0) {
            c.heat = Math.max(0, c.heat - dt * (1.4 + c.seed * 1.6));
          }
        }
        if (c.heat > 0.001) active = true;
      }

      if (active || L.dirty) {
        L.dirty = false;
        ctx.clearRect(0, 0, W, H);
        const ct = Math.min(1, Math.max(0, (now - L.colT) / 900));
        const mixK = L.dark ? ct : 1 - ct;
        ensureAtlas();
        if (atlas) {
          const n1 = R.length - 1;
          const tick14 = t * 14;
          const tick9 = t * 9;
          const shPhase = t * 6;
          for (let i = 0; i < cells.length; i++) {
            const c = cells[i];
            let gi = c.gi;
            let rot = 0;
            let isAccent = false;
            const baseL = 152 - 96 * mixK;
            const baseA = 0.36 + 0.22 * mixK + c.cov * (0.48 - 0.1 * mixK);
            const isDark = mixK > 0.5;
            let Lv = baseL;
            let A = baseA;

            if (c.heat > 0.02) {
              if (c.heat < 0.98 || ((tick9 + c.seed * 10) | 0) % 7 === 0) {
                gi = 1 + (((tick14 + c.seed * 40) | 0) % n1);
              }
              const sw = Math.sin((c.x + c.y * 0.6) / 46 - shPhase);
              const sh = sw > 0 ? Math.pow(sw, 6) * 0.45 * c.heat : 0;
              Lv = baseL + ((isDark ? 210 : 18) - baseL) * c.heat * (1 - sh);
              A = baseA + (1 - baseA) * c.heat;
            }

            if (waving) {
              const dx = Math.hypot(c.x - L.ox, c.y - L.oy) - ring;
              if (dx > -140 && dx < 140) {
                const w = 1 - Math.abs(dx) / 140;
                const e = w * w * (3 - 2 * w);
                if (e > 0.02) {
                  rot = (c.seed - 0.5) * Math.PI * 1.4 * e;
                  gi = Math.max(1, Math.min(n1, Math.round((c.cov * 0.6 + 0.4 * e) * n1)));
                  isAccent = true;
                  A = baseA * (1 - e) + e;
                }
              }
            }

            const row = isAccent
              ? LV
              : Math.max(0, Math.min(LV - 1, Math.round(((Lv - 18) / (232 - 18)) * (LV - 1))));
            ctx.globalAlpha = A > 1 ? 1 : A;
            const sx = gi * gw * dpr;
            const sy = row * gh * dpr;
            const sW = gw * dpr;
            const sH = gh * dpr;
            if (rot) {
              ctx.save();
              ctx.translate(c.x, c.y);
              ctx.rotate(rot);
              ctx.drawImage(atlas, sx, sy, sW, sH, -gw / 2, -gh / 2, gw, gh);
              ctx.restore();
            } else {
              ctx.drawImage(atlas, sx, sy, sW, sH, c.x - gw / 2, c.y - gh / 2, gw, gh);
            }
          }
          ctx.globalAlpha = 1;
        }
      }

      raf = requestAnimationFrame(frame);
    }

    build();
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => build());
    ro.observe(cv);
    document.fonts?.ready.then(build);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerdown", onMove);
      cv.removeEventListener("pointerleave", onLeave);
    };
  }, [brand, stretch]);

  return (
    <div className="af-shell">
      <div className={`af${dark ? " af-dark" : ""}`}>
        <footer className="af-foot">
          <div className="af-top">
            <div className="af-brand">
              <b>{title}</b>
              <p>{tagline}</p>
            </div>
            {columns.map((col) => (
              <div className="af-col" key={col.title}>
                <h4>{col.title}</h4>
                {col.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link key={link.label} href={link.href}>
                      {link.label}
                    </Link>
                  )
                )}
              </div>
            ))}
          </div>

          <div className="af-bot">
            <div>{copyright}</div>
            <div className="af-r">
              {bottomLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Back to top ↑
              </a>
              <button
                ref={toggleRef}
                type="button"
                className="af-tg"
                id="theme-toggle"
                onClick={onToggleTheme}
                aria-pressed={dark}
                aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              >
                <span className="af-knob">
                  <svg className="af-sun" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </svg>
                  <svg className="af-moon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          <div className="af-mark">
            <canvas ref={canvasRef} aria-label={brand} role="img" />
            <div className="af-pb" aria-hidden="true">
              <div />
              <div />
              <div />
              <div />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
