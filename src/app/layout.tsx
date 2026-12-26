import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import CustomCursor from "@/components/cue/CustomCursor";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { SiteProvider } from "@/components/SiteProvider";
import { SITE } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  variable: "--font-inter"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono"
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.name}`
  },
  description:
    "Md Shahbaz Hashmi Ansari is a B.Tech CSE student in Siliguri, India building AI, software, and hardware. Creator of roboattic Lab and Sketchware Expert.",
  keywords: [
    "Md Shahbaz Hashmi Ansari",
    "Shahbaz Hashmi Ansari",
    "ShahbazCoder1",
    "shahbaz.tech",
    "roboattic Lab",
    "Sketchware Expert",
    "Software Engineer",
    "ESP32",
    "Edge AI",
    "Siliguri Institute of Technology",
    "GazeConnect",
    "TrackGuard DHR"
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/index.md"
    }
  },
  verification: {
    google: "MCmi8OnV7mDEI38r6H27Va7SALNmezn9d-oaoPrjAoc"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  icons: {
    icon: "/avatar.png",
    apple: "/avatar.png"
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.bio,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE.name} portfolio preview`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.bio,
    creator: "@Sketchwarexpert",
    images: ["/og-image.png"]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.name,
      alternateName: ["Shahbaz Hashmi Ansari", "ShahbazCoder1"],
      url: SITE.url,
      image: `${SITE.url}/avatar.png`,
      email: `mailto:${SITE.email}`,
      jobTitle: "Computer Science Engineering Student & Maker",
      description: SITE.bio,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Siliguri",
        addressRegion: "West Bengal",
        addressCountry: "IN"
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Siliguri Institute of Technology"
      },
      knowsAbout: [
        "Software Engineering",
        "Artificial Intelligence",
        "Edge AI",
        "ESP32",
        "Arduino",
        "Robotics",
        "Next.js",
        "Flutter"
      ],
      sameAs: [
        SITE.links.github,
        SITE.links.linkedin,
        SITE.links.x,
        SITE.links.youtubeRobo,
        SITE.links.youtubeSketch,
        SITE.links.roboatticSite,
        SITE.links.devloper,
        SITE.links.instructables,
        SITE.links.hackster
      ]
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.bio,
      publisher: {
        "@id": `${SITE.url}/#person`
      },
      inLanguage: "en"
    }
  ]
};

const antiFoucScript = `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t;var p=new URLSearchParams(location.search).get("mode");var m=p||localStorage.getItem("portfolio-mode");if(m==="machine"||m==="human")document.documentElement.dataset.mode=m;}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-mode="human"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs summary" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: antiFoucScript }} />
      </head>
      <body>
        <SiteProvider>
          <CustomCursor />
          <div id="top">
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </div>
        </SiteProvider>
      </body>
    </html>
  );
}
