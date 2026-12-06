# Ruchika Sahu — Tester Portfolio

A single-page portfolio for Ruchika Sahu, a manual tester working on websites
and apps. Next.js static export, deployed to GitHub Pages.

## What is here

- `src/data/profile.ts` — every piece of copy on the page, in one file.
- `src/app/globals.css` — the design system (dark navy surfaces, cyan accent).
- `src/app/page.tsx` — section composition.
- `public/resume/` — the downloadable resume.
- `public/images/` — portrait and square avatar.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

For a GitHub Pages project repository the site is served from `/<repo>/`, so the
build needs that prefix:

```powershell
$env:PAGES_BUILD="1"; $env:NEXT_PUBLIC_BASE_PATH="/ruchika-sahu-portfolio"; npm run build
```

The output is written to `out/`. Pushing to `main` runs the Pages workflow,
which sets the base path from `actions/configure-pages`.

## Content notes

The work samples are labelled as samples. Project cards describe the products
that were tested, not products that were built.
