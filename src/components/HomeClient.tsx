"use client";

import Image from "next/image";
import Link from "next/link";
import ContributionGraph from "@/components/ContributionGraph";
import LineReveal from "@/components/cue/LineReveal";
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

export default function HomeClient() {
  const featuredWriting = SITE.writing.filter((w) => w.featured).slice(0, 5);

  return (
    <div className="wrap">
      <div id="human-view" className="view-panel">
        <section className="hero">
          <div className="hero-top">
            <Image
              src={SITE.avatar}
              alt={SITE.name}
              className="hero-avatar"
              width={56}
              height={56}
              priority
            />
            <div className="hero-name-group">
              <h1>{SITE.name}</h1>
              <p className="hero-meta">
                {SITE.handle} · {SITE.location}
              </p>
            </div>
          </div>

          <LineReveal text={SITE.tagline} />
          <p className="hero-bio">{SITE.bio}</p>
        </section>

        <section className="section" aria-labelledby="story-heading">
          <div className="section-head">
            <h2 className="section-title" id="story-heading">
              Story
            </h2>
          </div>
          <ul className="story-list">
            {SITE.story.map((item, idx) => (
              <li key={idx}>
                {item.parts
                  ? item.parts.map((part, pi) => {
                      if (typeof part === "string") return <span key={pi}>{part}</span>;
                      if ("strong" in part) return <strong key={pi}>{part.strong}</strong>;
                      return (
                        <a
                          key={pi}
                          href={part.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {part.label}
                        </a>
                      );
                    })
                  : item.text}
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="writing-heading">
          <div className="section-head">
            <h2 className="section-title" id="writing-heading">
              Writing
            </h2>
          </div>
          <ul className="writing-list">
            {featuredWriting.map((w) => (
              <li className="writing-row" key={w.title}>
                <a
                  className="writing-link"
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="writing-title">{w.title}</span>
                  <span className="writing-right">
                    <span className="writing-date">{w.date}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Link className="section-more" href="/writing">
            all writing <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="section" aria-labelledby="stuff-heading">
          <div className="section-head">
            <h2 className="section-title" id="stuff-heading">
              Stuff
            </h2>
          </div>
          <div className="stuff-home-list">
            {SITE.featuredHomeStuff.map((item) => (
              <StuffCard key={item.name} item={item} />
            ))}
          </div>
          <Link className="section-more" href="/stuff">
            all stuff <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="section" aria-labelledby="gh-heading">
          <ContributionGraph />
        </section>

        <div className="cta-strip">
          <div className="cta-socials">
            <a href={SITE.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={SITE.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={SITE.links.x} target="_blank" rel="noopener noreferrer">
              X
            </a>
            <a href={`mailto:${SITE.email}`}>Email</a>
            <a href={SITE.links.instructables} target="_blank" rel="noopener noreferrer">
              Instructables
            </a>
            <a href={SITE.links.hackster} target="_blank" rel="noopener noreferrer">
              Hackster
            </a>
          </div>
          <a
            className="cta-content"
            href={SITE.links.youtubeRobo}
            target="_blank"
            rel="noopener noreferrer"
          >
            I make content too <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <MachineView page="home" />
    </div>
  );
}
