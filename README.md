# MMahdi Zakizadeh | Personal Portfolio

A bilingual personal portfolio presenting my interests and work across front-end development, UI/UX design, and mechanical engineering.

**Live website:** https://mmahdizakizadeh.github.io/My-Website/

---

## Overview

This is a responsive, single-page portfolio built with semantic HTML, CSS, and vanilla JavaScript. It brings together a personal introduction, background, experience timeline, selected project concepts, article previews, and contact links.

The visual direction combines editorial typography with a restrained, engineering-inspired layout. The interface includes light and dark themes, English and Persian language support, and right-to-left layout handling.

The project is intentionally framework-free: there is no frontend framework, package manager, backend, or build step.

## Website Sections

1. **Home** — Personal introduction and overview.
2. **Philosophy** — A short statement about the relationship between design, code, and engineering.
3. **About Me** — Background, interests, and personal approach.
4. **Experience** — A timeline of learning and development.
5. **Selected Work** — Three project presentation cards.
6. **Articles** — Three article previews covering design, development, and engineering.
7. **Contact** — Email and social profile links.

## Features

### Languages

- English is the default language.
- Persian is available through the language control.
- The selected language is saved in Local Storage and restored on the next visit.
- The document's `lang` and `dir` attributes are updated for English left-to-right and Persian right-to-left layouts.
- Page title, description, Open Graph locale, text, selected titles, and accessible labels are updated by the translation system.

### Themes and Interface

- Light and dark themes.
- Theme preference is saved in Local Storage.
- Responsive navigation with a collapsible mobile menu.
- The mobile menu closes after a navigation selection, an outside click, or the Escape key; it also closes when the viewport returns to desktop width.
- The fixed header responds to scroll direction.
- Smooth anchor scrolling.
- Scroll-reveal effects powered by the Intersection Observer API, with a fallback for browsers that do not support it.
- Reduced-motion preferences are respected.
- Visible keyboard focus styles for links and buttons.

### Responsive Layout

Responsive rules are maintained separately in `css/responsive.css`. The current stylesheet defines breakpoints at:

- `850px` — tablet and compact navigation layout.
- `600px` — mobile layout.
- `380px` — small mobile adjustments.

### SEO and Sharing

The HTML includes:

- Page title, description, author, and robots metadata.
- Canonical URL.
- Open Graph metadata.
- Twitter Card metadata.
- Schema.org structured data for the person, website, and webpage.
- SVG favicon.

These are implementation features, not a guarantee of search ranking or of passing every search-engine validation tool.

## Technologies

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure and content |
| CSS3 | Layout, visual styling, themes, animations, and responsive rules |
| Vanilla JavaScript | Navigation, theme control, translation, and scroll behavior |
| Inter | Primary interface typography |
| Playfair Display | Editorial display typography |
| SVG | Custom favicon |
| GitHub Pages | Static website hosting |

No installation or compilation is required to run the website.

## Project Structure

```text
My-Website/
├── index.html
├── README.md
├── audit-translations.js
├── .gitattributes
├── .gitignore
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── script.js
│   └── translations.js
├── fonts/
│   ├── Playfair_Display/
│   │   ├── PlayfairDisplay-VariableFont_wght.ttf
│   │   ├── PlayfairDisplay-Italic-VariableFont_wght.ttf
│   │   ├── OFL.txt
│   │   └── README.txt
│   └── inter/
│       ├── Inter-VariableFont_opsz,wght.ttf
│       ├── OFL.txt
│       └── README.txt
└── img/
    └── icon/
        └── favicon.svg
```

### Main Files

- `index.html` — Page structure, portfolio content, metadata, structured data, and asset references.
- `css/style.css` — Main design system, CSS custom properties, light and dark themes, typography, and component styles.
- `css/responsive.css` — Tablet, mobile, small-screen, and Persian RTL responsive rules.
- `js/script.js` — Mobile navigation, theme persistence, accessible control labels, header scroll behavior, and reveal animations.
- `js/translations.js` — English and Persian dictionaries, language switching, RTL/LTR setup, metadata updates, and language persistence.
- `audit-translations.js` — A Node.js utility for checking translation-key coverage and script loading order.
- `img/icon/favicon.svg` — Custom geometric M and orbital favicon.

The font directories include their accompanying license and attribution files. Refer to those files for the applicable font license terms.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mmahdizakizadeh/My-Website.git
```

### 2. Open the project

```bash
cd My-Website
```

Open the folder in Visual Studio Code and run `index.html` with the Live Server extension.

You can also open `index.html` directly in a browser. Using a local development server is recommended for a more consistent development workflow.

There is no `npm install`, bundling, or build command.

## Translation Maintenance

Translation content is maintained in `js/translations.js`.

- Add or update the same translation key in both the `en` and `fa` dictionaries.
- Use `data-i18n` for element text.
- Use `data-i18n-content` for metadata content attributes.
- Use `data-i18n-title` for title attributes.
- Use `data-i18n-aria` for accessible labels.
- Keep the script order in `index.html`: load `js/translations.js` before `js/script.js`.

### Run the translation audit

The audit utility requires Node.js. From the project root, run:

```bash
node audit-translations.js
```

The script checks that translation keys referenced by the HTML exist in both dictionaries, reports unused dictionary keys, and checks that the translation script is loaded before the main script.

This is a lightweight source-level check. It does not assess translation quality, visual layout, keyboard behavior, or full browser compatibility; those still require manual testing.

## Customization

### Colors and Themes

The main color and transition variables are defined in the `:root` section of `css/style.css`. Dark-theme overrides are grouped under `body.dark-mode`.

Update these custom properties to adjust the palette while keeping the styles consistent across components.

### Content and Links

Edit the relevant sections in `index.html` to update personal information, experience, project descriptions, article previews, and contact details.

Some project, article, and LinkedIn anchors currently use `href="#"` as intentional placeholders until their final destination URLs are available. Replace those values when the real links are ready.

### Responsive Styles

Use `css/responsive.css` for device-specific layout changes. Keep shared colors, typography, and component styling in `css/style.css` unless a rule is specific to a breakpoint or layout direction.

## Accessibility Notes

The implementation includes semantic page landmarks, a primary navigation label, accessible names for interactive controls, visible keyboard focus indicators, Escape-key handling for the mobile menu, and reduced-motion handling.

This documents the accessibility features currently implemented; it is not a claim of full WCAG conformance. Contrast, reading order, and all interactive states should be checked during final manual review.

## Deployment

The website is hosted on GitHub Pages:

**https://mmahdizakizadeh.github.io/My-Website/**

The current Version 4 review deployment uses the `version-4` branch with the repository root as the publishing folder.

To review or change the publishing source, open **GitHub repository → Settings → Pages** and check **Build and deployment**. After Version 4 is merged into `main`, the Pages source can remain on `version-4` or be changed to `main`, depending on the intended release workflow. The publishing source setting is separate from merging the branches.

## Pre-Merge Review Checklist

Before merging `version-4` into `main`, verify the following:

- [ ] English loads by default on a clean browser session.
- [ ] Switching to Persian updates the content and layout direction.
- [ ] The chosen language remains selected after refresh.
- [ ] Light and dark themes both work and persist after refresh.
- [ ] Mobile navigation opens and closes correctly, including with Escape and outside clicks.
- [ ] The page is checked at small mobile, mobile, tablet, and desktop widths.
- [ ] Persian RTL layout is checked across the About, Experience, Projects, Articles, and Contact sections.
- [ ] No unintended horizontal overflow or clipped content is present.
- [ ] The browser console has no unexpected errors.
- [ ] `node audit-translations.js` completes successfully.
- [ ] The published GitHub Pages version reflects the latest reviewed commit.

After these checks, compare `version-4` with `main`, review the pull request diff, and merge only after the remaining visual and functional checks pass.

## Author

**Mohammad Mahdi Zakizadeh**

Front-End Developer | UI/UX Designer | Mechanical Engineering

- **Website:** [Personal Portfolio](https://mmahdizakizadeh.github.io/My-Website/)
- **GitHub:** [@mmahdizakizadeh](https://github.com/mmahdizakizadeh)
- **Instagram:** [@mmahdi__zk](https://www.instagram.com/mmahdi__zk)
- **Telegram:** [@Mmahdi_Zkk](https://t.me/Mmahdi_Zkk)
- **Email:** [m.mahdi.zakizadeh.1380@gmail.com](mailto:m.mahdi.zakizadeh.1380@gmail.com)

---

Designed and developed by **Mohammad Mahdi Zakizadeh**.

_Curiosity lives at the intersection of design, code, and engineering._
