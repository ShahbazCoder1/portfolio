"use client";

import { usePathname } from "next/navigation";
import MagneticTabs, { type MagneticTab } from "@/components/cue/MagneticTabs";
import { useSite } from "@/components/SiteProvider";

const NAV_ITEMS: MagneticTab[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "writing", label: "Writing", href: "/writing" },
  { id: "stuff", label: "Stuff", href: "/stuff" }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { mode, setMode } = useSite();

  const activeId = pathname.startsWith("/writing")
    ? "writing"
    : pathname.startsWith("/stuff")
      ? "stuff"
      : "home";

  return (
    <header className="site-header">
      <div className="header-inner">
        <MagneticTabs items={NAV_ITEMS} activeId={activeId} />

        <div className="header-controls">
          <div className="mode-toggle" role="group" aria-label="Display mode">
            <button
              type="button"
              className="mode-btn"
              id="btn-mode-human"
              aria-pressed={mode === "human"}
              onClick={() => setMode("human")}
            >
              <span className="mode-radio" aria-hidden="true" />
              <span>Human</span>
            </button>
            <button
              type="button"
              className="mode-btn"
              id="btn-mode-machine"
              aria-pressed={mode === "machine"}
              onClick={() => setMode("machine")}
            >
              <span className="mode-radio" aria-hidden="true" />
              <span>Machine</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
