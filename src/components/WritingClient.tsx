"use client";

import MachineView from "@/components/MachineView";
import { SITE } from "@/data/portfolio";

export default function WritingClient() {
  const years = Array.from(new Set(SITE.writing.map((w) => w.year))).sort(
    (a, b) => Number(b) - Number(a)
  );

  return (
    <div className="wrap">
      <div id="human-view" className="view-panel">
        <div className="page-intro">
          <h1>Writing</h1>
          <p>Hardware guides, build logs, and things I figured out the hard way.</p>
        </div>

        {years.map((yr) => (
          <div className="year-group" key={yr}>
            <h2 className="year-heading">{yr}</h2>
            <ul className="writing-list">
              {SITE.writing
                .filter((w) => w.year === yr)
                .map((w) => (
                  <li className="writing-row" key={w.title}>
                    <a
                      className="writing-link"
                      href={w.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="writing-title">{w.title}</span>
                      <span className="writing-right">
                        <span className="writing-source">{w.source}</span>
                        <span className="writing-date">{w.date}</span>
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}

        <div className="more-links-box">
          <span>More tutorials:</span>
          <a href={SITE.links.instructables} target="_blank" rel="noopener noreferrer">
            30 guides on Instructables (141K+ views)
          </a>
          <a href={SITE.links.hackster} target="_blank" rel="noopener noreferrer">
            28 projects on Hackster (#314)
          </a>
          <a href={SITE.links.roboatticSite} target="_blank" rel="noopener noreferrer">
            roboatticlab.com
          </a>
        </div>
      </div>

      <MachineView page="writing" />
    </div>
  );
}
