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
  title: {
    default: SITE.name,
    template: `%s | ${SITE.name}`
  },
  description:
    "B.Tech CSE student in Siliguri building AI, software, and hardware. Creator of roboattic Lab and Sketchware Expert.",
  icons: {
    icon: "/avatar.png"
  },
  openGraph: {
    title: SITE.name,
    description: SITE.tagline,
    type: "website"
  }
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
