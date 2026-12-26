# shahbaz.tech

My personal portfolio website built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**.

Live at [shahbaz.tech](https://shahbaz.tech).

## Why I Built It This Way

I wanted a fast, quiet place on the internet to document what I build across software, edge AI, and hardware without bloated templates or unnecessary clutter. It stays readable for humans and directly consumable for AI agents and search engines.

## Features

- **Human / Machine Mode:** A header toggle (or press `M`) switches every page between the visual UI and a syntax-tinted raw Markdown view. Machine-readable endpoints are also served directly at `/index.md`, `/writing.md`, `/stuff.md`, and `/llms.txt` with proper `Content-Type` headers.
- **Custom Interactive Details:**
  - Spring-animated navigation pill with active underline and keyboard support (`MagneticTabs`).
  - Line-by-line editorial headline reveal (`LineReveal`).
  - Export dropdown in Machine mode to copy raw Markdown, download `.md`, or copy `llms.txt` (`CopyPlus`).
  - Canvas-rendered ASCII wordmark footer with hover scramble and a ripple theme toggle between light and dark modes (`AsciiFooter`).
  - Custom telemetry reticle cursor on desktop fine-pointer devices with velocity squash-and-stretch, CAD corner bracket lock, context labels, I-beam text morph, tapering canvas trail, and click ripples (automatically disabled on touch devices and reduced motion).
- **GitHub Contribution Heatmap:** Clean 53-week contribution grid rendered from `public/contributions.json` with interactive hover tooltips.
- **SEO & Indexing Ready:** Configured for `https://shahbaz.tech` with canonical URLs, `sitemap.xml`, `robots.txt`, Web App Manifest, Open Graph & Twitter card image (`/og-image.png`), and JSON-LD `Person` + `WebSite` structured data.

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript (strict mode)
- Tailwind CSS 3.4
- Deployed on Vercel

## Project Structure

```text
public/
  avatar.png             # Profile photo and site icon
  og-image.png           # 1200x630 social preview card
  contributions.json     # GitHub contribution snapshot
  index.md               # Static markdown for /
  writing.md             # Static markdown for /writing
  stuff.md               # Static markdown for /stuff
  llms.txt               # Compact agent summary
src/
  app/
    layout.tsx           # Root layout, fonts, metadata, JSON-LD
    globals.css          # Theme tokens and component styles
    page.tsx             # Home (/)
    writing/page.tsx     # Writing (/writing)
    stuff/page.tsx       # Stuff (/stuff)
    sitemap.ts           # Dynamic /sitemap.xml
    robots.ts            # Dynamic /robots.txt
    manifest.ts          # Dynamic /manifest.webmanifest
  components/            # Client views, provider, header, footer, graph
    cue/                 # Interactive UI and motion components
  data/
    portfolio.ts         # Single source of truth for content & markdown
  lib/
    contributions.ts     # Heatmap data types
```

## Running Locally

```bash
git clone https://github.com/ShahbazCoder1/portfolio.git
cd portfolio
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Append `?mode=machine` to jump straight into Machine mode.

## Updating Content

Edit `src/data/portfolio.ts` for all site copy, story items, writing entries, and projects. Keep the static files in `public/` (`index.md`, `writing.md`, `stuff.md`, `llms.txt`) in sync when making content updates.

## Deployment

Connected directly to Vercel on the `master` branch. Every push triggers a production build and deploys automatically to `shahbaz.tech`.
