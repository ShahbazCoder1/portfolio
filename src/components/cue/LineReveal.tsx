"use client";
// Cue: Line-By-Line Scroll Reveal (https://cuedesign.space)
// Adapted cleanly for Next.js App Router + React 19 + TypeScript.

import { useEffect, useRef, useState, type CSSProperties } from "react";

export type LineRevealProps = {
  text: string;
  className?: string;
};

export default function LineReveal({ text, className = "" }: LineRevealProps) {
  const paraRef = useRef<HTMLParagraphElement | null>(null);
  const [lines, setLines] = useState<string[] | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = paraRef.current;
    if (!el) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setLines(null);
      setReady(true);
      return;
    }

    let lastWidth = -1;
    let raf = 0;

    const measure = () => {
      const parent = el.parentElement;
      const width = el.clientWidth;
      if (!parent || !width) return;

      const words = text.split(/\s+/);
      const cs = getComputedStyle(el);
      const probe = document.createElement("p");
      probe.setAttribute("aria-hidden", "true");
      Object.assign(probe.style, {
        position: "absolute",
        visibility: "hidden",
        pointerEvents: "none",
        left: "0",
        top: "0",
        width: `${width}px`,
        font: cs.font,
        letterSpacing: cs.letterSpacing,
        lineHeight: cs.lineHeight,
        margin: "0"
      });
      probe.innerHTML = words
        .map((w) => `<span>${w.replace(/</g, "&lt;")}</span>`)
        .join(" ");
      parent.appendChild(probe);

      const out: string[][] = [];
      let top: number | null = null;
      probe.querySelectorAll("span").forEach((s, i) => {
        const t = (s as HTMLElement).offsetTop;
        if (t !== top) {
          out.push([]);
          top = t;
        }
        out[out.length - 1].push(words[i]);
      });
      probe.remove();

      setLines(out.map((ws) => ws.join(" ")));
      requestAnimationFrame(() => setReady(true));
    };

    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      if (w === lastWidth) return;
      lastWidth = w;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    });
    ro.observe(el);
    document.fonts?.ready.then(() => {
      lastWidth = -1;
      measure();
    });

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <p
      ref={paraRef}
      className={`lrv-p${ready ? " is-in" : ""}${className ? ` ${className}` : ""}`}
      aria-label={text}
    >
      {lines
        ? lines.map((line, i) => (
            <span key={`${i}-${line}`} className="lrv-line" aria-hidden="true">
              <span style={{ "--i": i, "--r": lines.length - 1 - i } as CSSProperties}>
                {line}
              </span>
            </span>
          ))
        : text}
    </p>
  );
}
