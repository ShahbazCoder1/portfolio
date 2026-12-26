"use client";

import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import CopyPlus from "@/components/cue/CopyPlus";
import {
  generateLlmsTxt,
  generateMarkdown,
  type PageKey
} from "@/data/portfolio";

type MachineViewProps = {
  page: PageKey;
};

function renderInline(line: string, lineIdx: number): ReactNode[] {
  const pattern = /(\[[^\]]+\]\((?:https?:\/\/[^)\s]+|\/[^)\s]+)\)|\*\*[^*]+\*\*|`[^`]+`)/g;
  const parts = line.split(pattern);

  return parts.map((part, idx) => {
    const key = `${lineIdx}-${idx}`;
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (href.startsWith("http")) {
        return (
          <a
            key={key}
            className="tk-link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            [{label}]({href})
          </a>
        );
      }
      return (
        <a key={key} className="tk-link" href={href}>
          [{label}]({href})
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <span key={key} className="tk-bold">
          {part}
        </span>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <span key={key} className="tk-code">
          {part}
        </span>
      );
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

function renderHighlightedMarkdown(md: string): ReactNode[] {
  const lines = md.split("\n");
  let inFrontmatter = false;

  return lines.map((line, i) => {
    const nl = i < lines.length - 1 ? "\n" : "";

    if (i === 0 && line === "---") {
      inFrontmatter = true;
      return (
        <Fragment key={i}>
          <span className="tk-meta">{line}</span>
          {nl}
        </Fragment>
      );
    }
    if (inFrontmatter) {
      if (line === "---") inFrontmatter = false;
      return (
        <Fragment key={i}>
          <span className="tk-meta">{line}</span>
          {nl}
        </Fragment>
      );
    }
    if (/^#{1,3}\s/.test(line)) {
      return (
        <Fragment key={i}>
          <span className="tk-h">{renderInline(line, i)}</span>
          {nl}
        </Fragment>
      );
    }
    if (/^>\s/.test(line)) {
      return (
        <Fragment key={i}>
          <span className="tk-quote">{renderInline(line, i)}</span>
          {nl}
        </Fragment>
      );
    }
    return (
      <Fragment key={i}>
        {renderInline(line, i)}
        {nl}
      </Fragment>
    );
  });
}

export default function MachineView({ page }: MachineViewProps) {
  const filename = page === "home" ? "index.md" : `${page}.md`;
  const markdown = generateMarkdown(page);

  return (
    <div id="machine-view" className="view-panel" aria-label="Machine readable markdown view">
      <div className="md-shell">
        <div className="md-bar">
          <div className="md-file">
            <span>{filename}</span>
            <span className="md-badge">Markdown</span>
          </div>
          <div className="md-bar-right">
            <a
              className="md-raw-link"
              href={`/${filename}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              raw
            </a>
            <a
              className="md-raw-link"
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
            >
              llms.txt
            </a>
            <CopyPlus
              filename={filename}
              getMarkdown={() => markdown}
              getLlmsTxt={() => generateLlmsTxt()}
            />
          </div>
        </div>
        <pre className="md-pre" id="md-output">
          {renderHighlightedMarkdown(markdown)}
        </pre>
      </div>
      <p className="md-note">
        Tip: press <code>M</code> anytime to flip between Human and Machine mode. Static files also live at{" "}
        <a href="/index.md">/index.md</a>, <a href="/writing.md">/writing.md</a>,{" "}
        <a href="/stuff.md">/stuff.md</a>, and <a href="/llms.txt">/llms.txt</a>.
        {page !== "home" ? (
          <>
            {" "}
            <Link href="/">Back home</Link>
          </>
        ) : null}
      </p>
    </div>
  );
}
