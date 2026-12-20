# MMahdi Zakizadeh — My-Website V4 (Original)

A faithful React and TypeScript reconstruction of the supplied portfolio source.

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

## Original fidelity

The page retains the source site's original section sequence, text, project and article cards, contact links, intentional `href="#"` placeholders, color variables, typography, responsive breakpoints, theme styles and interaction patterns. The original source CSS is retained as the styling foundation.

## Project structure

```text
original/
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
