"use client";

import AsciiFooter, { type AsciiFooterColumn } from "@/components/cue/AsciiFooter";
import { useSite } from "@/components/SiteProvider";
import { SITE } from "@/data/portfolio";

const COLUMNS: AsciiFooterColumn[] = [
  {
    title: "Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "Writing", href: "/writing" },
      { label: "Stuff", href: "/stuff" },
      { label: "llms.txt", href: "/llms.txt", external: true }
    ]
  },
  {
    title: "Content",
    links: [
      { label: "roboattic Lab", href: SITE.links.youtubeRobo, external: true },
      { label: "Sketchware Expert", href: SITE.links.youtubeSketch, external: true },
      { label: "roboatticlab.com", href: SITE.links.roboatticSite, external: true },
      { label: "Instructables", href: SITE.links.instructables, external: true },
      { label: "Hackster", href: SITE.links.hackster, external: true }
    ]
  },
  {
    title: "Connect",
    links: [
      { label: "GitHub", href: SITE.links.github, external: true },
      { label: "LinkedIn", href: SITE.links.linkedin, external: true },
      { label: "X (@Sketchwarexpert)", href: SITE.links.x, external: true },
      { label: "Email", href: `mailto:${SITE.email}`, external: true }
    ]
  }
];

const BOTTOM_LINKS = [
  { label: "devloper.xyz", href: SITE.links.devloper, external: true },
  { label: "meet", href: SITE.links.meet, external: true }
];

export default function SiteFooter() {
  const { theme, toggleTheme } = useSite();

  return (
    <AsciiFooter
      brand={SITE.brandWordmark}
      title={SITE.name}
      tagline="Building AI, software, and hardware from Siliguri, India."
      columns={COLUMNS}
      copyright={SITE.copyright}
      bottomLinks={BOTTOM_LINKS}
      theme={theme}
      onToggleTheme={toggleTheme}
    />
  );
}
