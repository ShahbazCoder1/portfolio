import type { Metadata } from "next";
import StuffClient from "@/components/StuffClient";
import { SITE } from "@/data/portfolio";

const description =
  "Things I've built. Live products, solo hackathon wins, and hardware experiments.";

export const metadata: Metadata = {
  title: "Stuff",
  description,
  alternates: {
    canonical: "/stuff",
    types: {
      "text/markdown": "/stuff.md"
    }
  },
  openGraph: {
    title: `Stuff | ${SITE.name}`,
    description,
    url: `${SITE.url}/stuff`,
    images: ["/og-image.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: `Stuff | ${SITE.name}`,
    description,
    images: ["/og-image.png"]
  }
};

export default function StuffPage() {
  return <StuffClient />;
}
