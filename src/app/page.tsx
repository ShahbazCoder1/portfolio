import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: SITE.name,
  description: SITE.bio,
  alternates: {
    types: {
      "text/markdown": "/index.md"
    }
  }
};

export default function HomePage() {
  return <HomeClient />;
}
