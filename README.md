# Md Shahbaz Hashmi Ansari

Minimal personal portfolio inspired by `dhravya.dev`, built with zero dependencies for instant manual deployment on Vercel.

## Features

- **Human / Machine Mode** (`parallel.ai`-style toggle in the header, or press `M`):
  - **Human**: Clean UI with `Home`, `Writing`, and `Stuff`.
  - **Machine**: Raw Markdown (`.md`) view of the current page with copy/download menu and links to `/index.md`, `/writing.md`, `/stuff.md`, and `/llms.txt`.
- **Cue Design Components** (ported to zero-dependency JS/CSS from [madewithcue/cuedesign](https://github.com/madewithcue/cuedesign)):
  - `MagneticTabs` navigation bar (dual-edge spring pill, magnet lean, active underline)
  - `LineReveal` tagline entrance animation
  - `CopyPlus` dual-action export menu in Machine mode
  - `AsciiFooter` with interactive `SHAHBAZ` ASCII canvas ripple and light/dark theme toggle
- **GitHub Contribution Graph**: Real contribution heatmap snapshot for `ShahbazCoder1` in `assets/contributions.json`.

## Updating Content

Edit `js/content.js` as the single source of truth, then regenerate the static Markdown endpoints:

```bash
node -e "const fs=require('fs');const{generateMarkdown,generateLlmsTxt}=require('./js/content.js');fs.writeFileSync('index.md',generateMarkdown('home')+'\n');fs.writeFileSync('writing.md',generateMarkdown('writing')+'\n');fs.writeFileSync('stuff.md',generateMarkdown('stuff')+'\n');fs.writeFileSync('llms.txt',generateLlmsTxt()+'\n');"
```

## Deploy on Vercel

1. Connect this repository (`ShahbazCoder1/portfolio`, branch `master`) in Vercel.
2. Leave **Framework Preset** as **Other** (no build command needed).
3. `vercel.json` handles clean URLs (`/writing`, `/stuff`) and `text/markdown` headers for `*.md` files.

## Local Preview

```bash
python3 -m http.server 3000
```
