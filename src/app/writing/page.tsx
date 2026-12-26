import type { Metadata } from "next";
import WritingClient from "@/components/WritingClient";
import { SITE } from "@/data/portfolio";

const description =
  "Hardware guides, build logs, and things I figured out the hard way across roboattic Lab, Instructables, and Hackster.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: {
    canonical: "/writing",
    types: {
      "text/markdown": "/writing.md"
    }
  },
  openGraph: {
    title: `Writing | ${SITE.name}`,
    description,
    url: `${SITE.url}/writing`,
    images: ["/og-image.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: `Writing | ${SITE.name}`,
    description,
    images: ["/og-image.png"]
  }
};

export default function WritingPage() {
  return <WritingClient />;
}
