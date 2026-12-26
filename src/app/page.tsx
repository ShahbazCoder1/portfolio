import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: SITE.name,
  description: SITE.bio,
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/index.md"
    }
  },
  openGraph: {
    title: SITE.name,
    description: SITE.bio,
    url: SITE.url,
    images: ["/og-image.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.bio,
    images: ["/og-image.png"]
  }
};

export default function HomePage() {
  return <HomeClient />;
}
