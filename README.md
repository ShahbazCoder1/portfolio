# Md Shahbaz Hashmi Ansari

Minimal personal portfolio inspired by `dhravya.dev`, built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS** and ready for Vercel deployment.

## Features

- **Human / Machine Mode** (`parallel.ai`-style toggle in the header, or press `M`):
  - **Human**: Clean docs-style UI across `/`, `/writing`, and `/stuff`.
  - **Machine**: Syntax-tinted raw Markdown (`.md`) view of the current page with export dropdown and static endpoints at `/index.md`, `/writing.md`, `/stuff.md`, and `/llms.txt`.
- **Cue Design React Components** (from [madewithcue/cuedesign](https://github.com/madewithcue/cuedesign)):
  - `MagneticTabs`: Dual-edge spring hover pill, magnet lean, and active underline (`src/components/cue/MagneticTabs.tsx`).
  - `LineReveal`: Line-by-line rising mask animation (`src/components/cue/LineReveal.tsx`).
  - `CopyPlus`: Dual-action Copy Markdown / Download `.md` / Copy `llms.txt` menu (`src/components/cue/CopyPlus.tsx`).
  - `AsciiFooter`: 60fps canvas `SHAHBAZ` ASCII wordmark with hover scramble shimmer and blue ripple theme toggle (`src/components/cue/AsciiFooter.tsx`).
- **GitHub Contribution Graph**: Real contribution heatmap snapshot for `ShahbazCoder1` in `public/contributions.json` (494 contributions across 53 weeks).

## Local Development

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. Import `ShahbazCoder1/portfolio` (`master` branch) in Vercel.
2. Vercel auto-detects **Next.js** and builds with `next build`.
3. `next.config.mjs` sets `Content-Type: text/markdown` for `*.md` files and `text/plain` for `/llms.txt`.

## Updating Content

Edit `src/data/portfolio.ts` as the single source of truth for the UI and Markdown generators (and update the matching static files in `public/*.md` and `public/llms.txt` if needed).
