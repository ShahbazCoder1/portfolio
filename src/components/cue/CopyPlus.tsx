"use client";
// Cue: CopyPlus Dual Copy Button (https://cuedesign.space)
// Adapted for Machine Mode: Copy Markdown, Download .md, and Copy llms.txt.

import { useEffect, useRef, useState } from "react";

export type CopyPlusProps = {
  filename: string;
  getMarkdown: () => string;
  getLlmsTxt: () => string;
};

export default function CopyPlus({
  filename,
  getMarkdown,
  getLlmsTxt
}: CopyPlusProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const timerRef = useRef<number>(0);

  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (open && rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("click", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClickOutside);
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(timerRef.current);
    };
  }, [open]);

  const flash = (msg: string) => {
    setStatus(msg);
    setDone(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setDone(false);
    }, 2200);
  };

  const copyText = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setOpen(false);
    flash(msg);
  };

  const downloadFile = () => {
    const blob = new Blob([getMarkdown()], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setOpen(false);
    flash(`Saved ${filename}`);
  };

  return (
    <div className="cpx" ref={rootRef}>
      <div className="cpx-row">
        <span className={`cpx-when${done ? " on" : ""}`}>
          <span className="cpx-t" />
          <span className="cpx-n">{status || "Copied"}</span>
        </span>
        <button
          ref={triggerRef}
          type="button"
          className={`cpx-ib cpx-copy${done ? " done" : ""}`}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="Copy markdown options"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
        >
          <svg
            className="cpx-i-copy"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="9" y="9" width="12" height="12" rx="2.5" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          <svg
            className="cpx-i-tick"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </button>
      </div>

      <div className={`cpx-menu${open ? " on" : ""}`} role="menu" aria-label="Export options">
        <p className="cpx-mt">Machine export</p>
        <button
          type="button"
          role="menuitem"
          className="cpx-it"
          onClick={() => copyText(getMarkdown(), "Copied .md")}
        >
          <span className="cpx-lead">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h10" />
            </svg>
          </span>
          <span className="cpx-tx">
            <b>Copy Markdown</b>
            <small>{filename} to clipboard</small>
          </span>
        </button>

        <button
          type="button"
          role="menuitem"
          className="cpx-it"
          onClick={downloadFile}
        >
          <span className="cpx-lead">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />
            </svg>
          </span>
          <span className="cpx-tx">
            <b>Download .md</b>
            <small>save {filename} locally</small>
          </span>
        </button>

        <button
          type="button"
          role="menuitem"
          className="cpx-it"
          onClick={() => copyText(getLlmsTxt(), "Copied llms.txt")}
        >
          <span className="cpx-lead">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M9 9h6M9 12h6M9 15h4" />
            </svg>
          </span>
          <span className="cpx-tx">
            <b>Copy llms.txt</b>
            <small>compact agent summary</small>
          </span>
        </button>
      </div>
    </div>
  );
}
