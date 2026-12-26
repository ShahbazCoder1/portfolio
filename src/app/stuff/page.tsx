import type { Metadata } from "next";
import StuffClient from "@/components/StuffClient";

export const metadata: Metadata = {
  title: "Stuff",
  description:
    "Things I've built. Live products, solo hackathon wins, and hardware experiments.",
  alternates: {
    types: {
      "text/markdown": "/stuff.md"
    }
  }
};

export default function StuffPage() {
  return <StuffClient />;
}
