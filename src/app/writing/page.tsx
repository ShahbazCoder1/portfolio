import type { Metadata } from "next";
import WritingClient from "@/components/WritingClient";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Hardware guides, build logs, and things I figured out the hard way across roboattic Lab, Instructables, and Hackster.",
  alternates: {
    types: {
      "text/markdown": "/writing.md"
    }
  }
};

export default function WritingPage() {
  return <WritingClient />;
}
