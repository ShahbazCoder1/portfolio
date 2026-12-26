"use client";

import MachineView from "@/components/MachineView";
import { SITE, type StuffItem } from "@/data/portfolio";

function StuffCard({ item }: { item: StuffItem }) {
  const inner = (
    <>
      <div className="stuff-card-top">
        <span className="stuff-name">
          {item.name}
          {item.url ? (
            <span className="stuff-arrow" aria-hidden="true">
              ↗
            </span>
          ) : null}
        </span>
        <span className="stuff-tag">{item.tag}</span>
      </div>
      <p className="stuff-desc">{item.description}</p>
    </>
  );

  if (item.url) {
    return (
      <a className="stuff-card" href={item.url} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return <article className="stuff-card">{inner}</article>;
}

export default function StuffClient() {
  return (
    <div className="wrap">
      <div id="human-view" className="view-panel">
        <div className="page-intro">
          <h1>Stuff</h1>
          <p>
            Things I&apos;ve built. A couple of live products, solo hackathon wins, and a long
            tail of hardware experiments.
          </p>
        </div>

        <div className="stuff-grid">
          {SITE.featuredStuffPage.map((item) => (
            <StuffCard key={item.name} item={item} />
          ))}
        </div>

        <section className="section" aria-labelledby="more-exp-heading">
          <div className="section-head">
            <h2 className="section-title" id="more-exp-heading">
              More experiments
            </h2>
          </div>
          <ul className="exp-list">
            {SITE.moreExperiments.map((item) => (
              <li className="exp-row" key={item.name}>
                <div className="exp-top">
                  {item.url ? (
                    <a
                      className="exp-title"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.name} ↗
                    </a>
                  ) : (
                    <span className="exp-title">{item.name}</span>
                  )}
                  <span className="stuff-tag">{item.tag}</span>
                </div>
                <p className="exp-desc">{item.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <MachineView page="stuff" />
    </div>
  );
}
