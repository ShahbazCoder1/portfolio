import type { MetadataRoute } from "next";
import { SITE } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.shortName,
    description: SITE.bio,
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#111113",
    icons: [
      {
        src: "/avatar.png",
        sizes: "512x512",
        type: "image/png"
      }
    ]
  };
}
