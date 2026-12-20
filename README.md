# MMahdi Zakizadeh — My-Website V4 (Enhanced)

An expanded React and TypeScript portfolio based on the supplied original website.

## Overview

This is an independent Vite + React + TypeScript project. It uses the original portfolio's content, visual identity, bilingual English/Persian translation data, locally bundled Inter and Playfair Display fonts, and SVG favicon. CSS is maintained in standalone files; no CSS framework is used.

## Technology

- React 19
- TypeScript
- Vite
- HTML5 and semantic TSX
- Plain CSS3
- Local Inter and Playfair Display font files

## Features

- English as the default language and Persian as the alternative.
- Language preference stored in `localStorage` under `preferred-language`.
- Light and dark themes stored in `localStorage` under `theme`.
- RTL/LTR document direction based on the selected language.
- Responsive navigation, scroll-aware header, reveal effects and reduced-motion support.
- Original SEO metadata, canonical URL, Open Graph and Twitter metadata, and Person / WebSite / WebPage structured data.
- All fonts and the favicon are local assets.

## Enhanced features

Includes the original home page plus a visual skills overview, a project index with category filters and sorting, project detail routes, an article index and article detail routes. Detail pages clearly state where the supplied archive does not contain case-study or article body content instead of fabricating it. Query-based routes remain reloadable on static hosting.

## Project structure

```text
enhanced/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tsconfig.json
├── public/
│   └── favicon.svg
├── scripts/
│   └── audit-translations.mjs
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── components/
    ├── context/
    ├── data/
    ├── assets/
    │   └── fonts/
    ├── styles/
    └── types.ts
```

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm 10+

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

## Type-check and production build

```bash
npm run typecheck
npm run build
```

## Translation audit

```bash
npm run audit
```

## Notes

- This folder is self-contained and does not import files from the sibling project.
- Use `npm install` to resolve the package lock for the current npm registry environment. The included lockfile records the project dependency roots; npm must complete dependency resolution before `npm ci` can be used reliably.
- The canonical URL and social links are inherited from the supplied source and should be updated if the production domain or profiles change.

## Repository documentation

- [Changelog](CHANGELOG.md) — notable changes by version.
- [Contributing](CONTRIBUTING.md) — local setup, checks, and pull request guidance.
- [Code of Conduct](CODE_OF_CONDUCT.md) — expectations for project collaboration.
- [Security Policy](SECURITY.md) — how to report a potential vulnerability privately.
- [Support](SUPPORT.md) — where to ask questions and report problems.
- [License status](LICENSE) — current reuse and licensing status.
- [Citation metadata](CITATION.cff) — machine-readable project citation information.

GitHub contribution templates, dependency update settings, release-note categories, and code ownership rules are maintained in the `.github/` directory.
