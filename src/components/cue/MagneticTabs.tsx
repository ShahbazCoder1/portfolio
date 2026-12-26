"use client";
// Cue: Magnetic Pill Tab Bar (https://cuedesign.space)
// Adapted cleanly for Next.js App Router + React 19 + TypeScript.

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as RPointerEvent
} from "react";

export type MagneticTab = {
  id: string;
  label: string;
  href: string;
};

export type MagneticTabsProps = {
  items: MagneticTab[];
  activeId: string;
  magnet?: number;
  stiffness?: number;
  damping?: number;
  stretch?: number;
  underline?: boolean;
};

export default function MagneticTabs({
  items,
  activeId,
  magnet = 3,
  stiffness = 620,
  damping = 44,
  stretch = 0.5,
  underline = true
}: MagneticTabsProps) {
  const [hover, setHover] = useState<string | null>(null);
  const hoverRef = useRef<string | null>(null);
  const barRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const reduced = useRef(false);

  const spring = useRef({
    l: 0,
    r: 0,
    vl: 0,
    vr: 0,
    tl: 0,
    tr: 0,
    o: 0,
    to: 0,
    sc: 1,
    lean: 0,
    raf: 0,
    last: 0
  });

  const measure = useCallback((id: string | null) => {
    const bar = barRef.current;
    const el = id ? itemRefs.current[id] : null;
    if (!bar || !el) return null;
    const b = bar.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - b.left + bar.scrollLeft, w: r.width };
  }, []);

  const tick = useCallback(
    (now: number) => {
      const s = spring.current;
      const dt = Math.min(1 / 30, (now - (s.last || now)) / 1000 || 1 / 60);
      s.last = now;
      const tl = s.tl + s.lean;
      const tr = s.tr + s.lean;

      if (reduced.current) {
        s.l = tl;
        s.r = tr;
        s.vl = 0;
        s.vr = 0;
      } else {
        const right = tr - s.r > 0.5 || tl - s.l > 0.5;
        const lead = stiffness;
        const trail = stiffness * Math.max(0.15, 1 - stretch);
        const kL = right ? trail : lead;
        const kR = right ? lead : trail;
        const cL = damping * Math.sqrt(kL / stiffness);
        const cR = damping * Math.sqrt(kR / stiffness);
        for (let k = 0; k < 2; k++) {
          const h = dt / 2;
          s.vl += (kL * (tl - s.l) - cL * s.vl) * h;
          s.l += s.vl * h;
          s.vr += (kR * (tr - s.r) - cR * s.vr) * h;
          s.r += s.vr * h;
        }
      }

      s.o += (s.to - s.o) * Math.min(1, dt * 16);
      s.sc += (1 - s.sc) * Math.min(1, dt * 14);

      const pill = pillRef.current;
      if (pill) {
        const w = Math.max(0, s.r - s.l);
        pill.style.transform = `translate3d(${s.l.toFixed(2)}px,0,0) scale(${s.sc.toFixed(4)})`;
        pill.style.width = `${w.toFixed(2)}px`;
        pill.style.opacity = s.o.toFixed(3);
      }

      const moving =
        Math.abs(s.vl) + Math.abs(s.vr) > 0.4 ||
        Math.abs(tl - s.l) + Math.abs(tr - s.r) > 0.3 ||
        Math.abs(s.to - s.o) > 0.004 ||
        1 - s.sc > 0.001;
      s.raf = moving ? requestAnimationFrame(tick) : 0;
    },
    [stiffness, damping, stretch]
  );

  const kick = useCallback(() => {
    if (!spring.current.raf) {
      spring.current.last = 0;
      spring.current.raf = requestAnimationFrame(tick);
    }
  }, [tick]);

  const goTo = useCallback(
    (id: string | null) => {
      const s = spring.current;
      if (!id) {
        s.to = 0;
        s.lean = 0;
        kick();
        if (hoverRef.current !== null) {
          hoverRef.current = null;
          setHover(null);
        }
        return;
      }
      const m = measure(id);
      if (!m) return;
      const first = s.o < 0.05;
      s.tl = m.x;
      s.tr = m.x + m.w;
      s.to = 1;
      s.lean = 0;
      if (first) {
        s.l = s.tl;
        s.r = s.tr;
        s.vl = 0;
        s.vr = 0;
        s.sc = 0.94;
      }
      if (hoverRef.current !== id) {
        hoverRef.current = id;
        setHover(id);
      }
      kick();
    },
    [kick, measure]
  );

  const placeLine = useCallback(() => {
    const m = measure(activeId);
    const l = lineRef.current;
    if (m && l) {
      l.style.transform = `translate3d(${m.x}px,0,0)`;
      l.style.width = `${m.w}px`;
      l.style.opacity = "1";
    }
  }, [activeId, measure]);

  useLayoutEffect(() => {
    placeLine();
  }, [placeLine, items]);

  useEffect(() => {
    reduced.current =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const s = spring.current;
    const onResize = () => {
      placeLine();
      const id = hoverRef.current;
      if (id) {
        const m = measure(id);
        if (m) {
          s.tl = s.l = m.x;
          s.tr = s.r = m.x + m.w;
          kick();
        }
      }
    };
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(placeLine);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [kick, measure, placeLine]);

  const onKey = (e: KeyboardEvent<HTMLAnchorElement>, idx: number) => {
    const n = items.length;
    let j = -1;
    if (e.key === "ArrowRight") j = (idx + 1) % n;
    else if (e.key === "ArrowLeft") j = (idx - 1 + n) % n;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = n - 1;
    if (j >= 0) {
      e.preventDefault();
      itemRefs.current[items[j].id]?.focus();
    }
  };

  return (
    <div className="mgt">
      <nav
        ref={barRef}
        className="mgt-bar"
        aria-label="Primary"
        onPointerLeave={() => goTo(null)}
      >
        <span ref={pillRef} className="mgt-pill" aria-hidden="true" />
        {items.map((it, idx) => {
          const isActive = it.id === activeId;
          const isHot = it.id === hover;
          return (
            <Link
              key={it.id}
              href={it.href}
              ref={(el) => {
                itemRefs.current[it.id] = el;
              }}
              className={`mgt-item${isActive ? " is-active" : ""}${isHot ? " is-hot" : ""}`}
              aria-current={isActive ? "page" : undefined}
              onPointerEnter={() => goTo(it.id)}
              onPointerMove={(e: RPointerEvent<HTMLAnchorElement>) => {
                if (!magnet || reduced.current) return;
                const r = e.currentTarget.getBoundingClientRect();
                const k = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
                spring.current.lean = Math.max(-1, Math.min(1, k)) * magnet;
                kick();
              }}
              onFocus={() => goTo(it.id)}
              onBlur={() => {
                requestAnimationFrame(() => {
                  if (!barRef.current?.contains(document.activeElement)) {
                    goTo(null);
                  }
                });
              }}
              onKeyDown={(e) => onKey(e, idx)}
            >
              {it.label}
            </Link>
          );
        })}
        {underline ? <span ref={lineRef} className="mgt-line" aria-hidden="true" /> : null}
      </nav>
    </div>
  );
}
