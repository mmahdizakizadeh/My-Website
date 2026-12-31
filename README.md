# MMahdi Zakizadeh — Personal Portfolio

A personal portfolio website built with **React**, **TypeScript**, and **Vite**, bringing together front-end development, UI/UX design, and mechanical engineering interests in a bilingual, responsive experience.

**Live website:** [mmahdizakizadeh.github.io/My-Website](https://mmahdizakizadeh.github.io/My-Website/)  
**Repository:** [github.com/mmahdizakizadeh/My-Website](https://github.com/mmahdizakizadeh/My-Website)

---

## Overview

My-Website is the fourth version of my personal portfolio. It presents selected work, areas of interest, experience, and written notes through a clean interface with English and Persian language support.

The project is implemented as a single Vite application at the repository root. It uses standalone CSS files, locally bundled fonts, and a local SVG favicon. No CSS framework or remotely hosted font, icon, or image service is required by the interface.

## Features

- **Bilingual interface:** English is the default language, with Persian as an alternative.
- **RTL and LTR layouts:** Page language and text direction update with the selected language.
- **Persistent preferences:** Language is saved in `localStorage` as `preferred-language`; theme is saved as `theme`.
- **Light and dark themes:** Switch between light and dark appearance from the navigation.
- **Responsive layout:** Sections and navigation adapt to different screen sizes.
- **Portfolio sections:** Introduction, philosophy, about, skills, experience, selected projects, articles, and contact.
- **Project browsing:** Dedicated project index with category filters and sorting.
- **Article browsing:** Dedicated article index with category and publication-date information.
- **Detail views:** Query-based project and article routes that can be opened directly or refreshed.
- **SEO metadata:** Page title and description, canonical URL, Open Graph and Twitter metadata, and structured data for the person, website, and webpage.
- **Local assets:** Inter and Playfair Display font files and an SVG favicon are stored in the repository.
- **GitHub Pages deployment:** GitHub Actions builds the site and deploys the production output.

> **Content note:** The current source includes project and article titles, categories, and route layouts, but it does not include full project case studies or complete article bodies. The detail views state this limitation instead of presenting invented content.

## Technology

| Area | Technology |
| --- | --- |
| UI library | React 19 |
| Language | TypeScript |
| Build tool and development server | Vite |
| Markup | HTML5 and semantic TSX |
| Styling | Plain CSS3 |
| Fonts | Locally bundled Inter and Playfair Display |
| Deployment | GitHub Pages with GitHub Actions |

## Project structure

```text
My-Website/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── favicon.svg
├── scripts/
│   └── audit-translations.mjs
├── src/
│   ├── assets/
│   │   └── fonts/
│   │       ├── inter/
│   │       └── Playfair_Display/
│   ├── components/
│   │   └── SiteComponents.tsx
│   ├── context/
│   │   └── SiteContext.tsx
│   ├── data/
│   │   └── translations.ts
│   ├── styles/
│   │   ├── style.css
│   │   ├── enhanced.css
│   │   └── responsive.css
│   ├── App.tsx
│   ├── main.tsx
│   └── types.ts
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

### Main source files

- `src/App.tsx` — application composition, query-based navigation, project and article indexes, filters, sorting, and detail views.
- `src/components/SiteComponents.tsx` — reusable portfolio sections and shared interface components, including the header and navigation.
- `src/context/SiteContext.tsx` — language, theme, translation, and preference persistence logic.
- `src/data/translations.ts` — English and Persian interface text.
- `src/styles/` — base, enhanced interface, and responsive styles.
- `scripts/audit-translations.mjs` — translation dictionary audit.
- `.github/workflows/deploy.yml` — automated GitHub Pages build and deployment workflow.

## Getting started

### Requirements

- Node.js **20.19+** or **22.12+**
- npm **10+**

### 1. Clone the repository

```bash
git clone https://github.com/mmahdizakizadeh/My-Website.git
cd My-Website
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

Vite will display the local development URL in the terminal (usually `http://localhost:5173`). Open that address in your browser.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run typecheck` | Run the TypeScript type check. |
| `npm run audit` | Run the repository translation-audit script. |
| `npm run build` | Run type checking and create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |

Before submitting a change, run the type check and production build:

```bash
npm run typecheck
npm run build
```

**Translation-audit note:** `npm run audit` is present in `package.json`, but the current audit script attempts to parse the TypeScript translation file as JSON. Its parser should be corrected before relying on the audit result.

## Page navigation

The application supports query-based views, so project and article pages can be loaded directly and refreshed:

| View | Example query |
| --- | --- |
| Home | `/` |
| Project index | `/?view=projects` |
| Article index | `/?view=articles` |
| Project detail | `/?project=interactive-web` |
| Article detail | `/?article=simple-interfaces` |

The available detail slugs are defined in `src/App.tsx`.

## Preferences and localization

- The default interface language is English (`en`).
- Persian (`fa`) switches the document direction to right-to-left.
- The selected language is stored under `preferred-language` in browser `localStorage`.
- The selected color theme is stored under `theme` in browser `localStorage`.

To add or edit interface text, update both language dictionaries in `src/data/translations.ts`, then run:

```bash
npm run audit
```

## Deployment

The repository is configured for GitHub Pages deployment through GitHub Actions. The workflow in `.github/workflows/deploy.yml` runs when code is pushed to `main`, and it can also be started manually with `workflow_dispatch`.

The workflow installs dependencies, runs the production build, uploads the `dist/` directory, and deploys it to GitHub Pages.

**Live site:** [https://mmahdizakizadeh.github.io/My-Website/](https://mmahdizakizadeh.github.io/My-Website/)

## Repository documentation

- [Changelog](CHANGELOG.md) — notable project changes.
- [Contributing](CONTRIBUTING.md) — development setup and contribution guidelines.
- [Code of Conduct](CODE_OF_CONDUCT.md) — collaboration expectations.
- [Security Policy](SECURITY.md) — reporting potential security issues.
- [Support](SUPPORT.md) — questions and support information.
- [License status](LICENSE) — current reuse and licensing status.
- [Citation metadata](CITATION.cff) — machine-readable citation information.

## License

This repository currently does **not** grant an open-source license. Public access to the source code does not, by itself, grant permission to reuse, modify, or redistribute it. See the [LICENSE](LICENSE) file for the current terms.

---

Made with care by [MMahdi Zakizadeh](https://github.com/mmahdizakizadeh).
