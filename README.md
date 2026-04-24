# Nishant Bhadke Terminal Portfolio

Single-page portfolio built as a full-screen terminal interface. The site is a static-export Next.js app designed for GitHub Pages deployment.

Live site:
[nishantbhadke.github.io/nishant-bhadke-terminal-portfolio](https://nishantbhadke.github.io/nishant-bhadke-terminal-portfolio/)

## Features

- Full-screen monochrome terminal UI with a fixed-width developer font stack
- Command-only navigation with `ls`, `pwd`, `cd`, `cat`, `clear`, and `help`
- Simulated filesystem for portfolio sections and project directories
- Immediate resume download with `download resume`
- Sequential terminal contact form started by `contact` or `contact-form`
- Static export compatible with GitHub Pages

## Commands

```text
help
ls
pwd
cd about
cd projects
cd rbl-bcms
cat summary.txt
download resume
contact
clear
```

## Project Structure

```text
nishant-bhadke-terminal-portfolio/
├─ app/
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ components/
│  └─ TerminalPortfolio.tsx
├─ lib/
│  └─ terminal-data.ts
├─ public/
│  └─ Nishant_Bhadke_Resume.pdf
├─ .github/
│  └─ workflows/
│     └─ pages.yml
├─ next.config.mjs
├─ package.json
└─ README.md
```

## Local Development

Use the real Node/npm binaries if the shell shim is inconsistent:

```powershell
& "C:\Program Files\nodejs\node.exe" "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" install
& "C:\Program Files\nodejs\node.exe" "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" run dev
```

If your shell has a working `npm`, the standard commands also work:

```powershell
npm install
npm run dev
```

## Production Build

```powershell
& "C:\Program Files\nodejs\node.exe" "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" run build
```

For a GitHub Pages build, use:

```powershell
$env:GITHUB_PAGES="true"
$env:NEXT_PUBLIC_SITE_URL="https://nishantbhadke.github.io/nishant-bhadke-terminal-portfolio"
& "C:\Program Files\nodejs\node.exe" "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" run build
```

The exported static site is generated in `out/`.

## GitHub Pages Deployment

This repo already includes `.github/workflows/pages.yml` for automated deployment.

1. Push the repository to GitHub.
2. In GitHub, open `Settings > Pages`.
3. Set the source to `GitHub Actions`.
4. Push to `main` to trigger the workflow.

The workflow installs dependencies, runs the static export build, uploads the `out/` directory, and deploys it to GitHub Pages.
