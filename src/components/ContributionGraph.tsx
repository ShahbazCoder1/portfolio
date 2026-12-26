"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/portfolio";
import type { ContributionData } from "@/lib/contributions";

type TooltipState = {
  visible: boolean;
  text: string;
  x: number;
  y: number;
};

export default function ContributionGraph() {
  const [data, setData] = useState<ContributionData | null>(null);
  const [failed, setFailed] = useState(false);
  const [tip, setTip] = useState<TooltipState>({
    visible: false,
    text: "",
    x: 0,
    y: 0
  });

  useEffect(() => {
    let alive = true;
    fetch("/contributions.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load contributions");
        return res.json() as Promise<ContributionData>;
      })
      .then((json) => {
        if (alive) setData(json);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <div className="gh-box">
        <div className="gh-header">
          <h2 className="gh-title" id="gh-heading">
            Shahbaz&apos;s GitHub contribution graph
          </h2>
          <span className="gh-total">
            {data
              ? `${data.total} contributions in the last year`
              : failed
                ? `@${SITE.githubUser} on GitHub`
                : "loading..."}
          </span>
        </div>

        <div className="gh-scroll">
          <div className="gh-grid" aria-label={`GitHub contribution heatmap for ${SITE.githubUser}`}>
            {data
              ? data.weeks.map((week, wi) => (
                  <div className="gh-week" key={`week-${wi}`}>
                    {week.map((day) => (
                      <div
                        key={day.date}
                        className="gh-day"
                        data-level={day.level}
                        onPointerMove={(e) => {
                          const label = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`;
                          setTip({
                            visible: true,
                            text: label,
                            x: e.clientX,
                            y: e.clientY - 8
                          });
                        }}
                        onPointerLeave={() => setTip((prev) => ({ ...prev, visible: false }))}
                      />
                    ))}
                  </div>
                ))
              : null}
          </div>
        </div>

        <div className="gh-footer">
          <p className="gh-caption">{SITE.githubCaption}</p>
          <div className="gh-legend" aria-hidden="true">
            Less
            <span style={{ background: "var(--gh-0)" }} />
            <span style={{ background: "var(--gh-1)" }} />
            <span style={{ background: "var(--gh-2)" }} />
            <span style={{ background: "var(--gh-3)" }} />
            <span style={{ background: "var(--gh-4)" }} />
            More
          </div>
        </div>
      </div>

      <div
        className={`gh-tooltip${tip.visible ? " is-on" : ""}`}
        role="tooltip"
        style={{ left: `${tip.x}px`, top: `${tip.y}px` }}
      >
        {tip.text}
      </div>
    </>
  );
}
