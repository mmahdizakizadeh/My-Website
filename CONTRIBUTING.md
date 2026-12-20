# Contributing

Thank you for taking an interest in improving My-Website.

## Before you start

- Read the project [README](README.md) to understand the application and its commands.
- For a substantial change, open an issue first so the proposed direction can be discussed.
- Keep changes focused. Avoid unrelated formatting or visual redesigns in a pull request.
- Do not commit credentials, private tokens, generated build output, `node_modules`, or TypeScript build-info files.

## Development setup

Requirements:

- Node.js 20.19+ or 22.12+
- npm 10+

```bash
git clone https://github.com/mmahdizakizadeh/My-Website.git
cd My-Website
npm ci
npm run dev
```

## Checks before submitting

```bash
npm run audit
npm run typecheck
npm run build
```

The translation audit checks the English and Persian translation data. The type-check and production build must complete without errors.

## Branches and pull requests

1. Create a focused branch from the latest `main` branch.
2. Use a descriptive branch name, such as `fix/navigation-focus` or `docs/contributing-guide`.
3. Keep commits clear and focused. Conventional-style messages such as `fix: improve keyboard navigation` or `docs: clarify setup instructions` are encouraged.
4. Open a pull request against `main`.
5. Explain the problem, the solution, and any relevant trade-offs.
6. Include screenshots or a short recording for visible UI changes.
7. Confirm that the checks above pass and that the change does not introduce external assets or dependencies without a clear reason.

## Project conventions

- Use the existing React, TypeScript, Vite, and plain CSS setup.
- Keep styling in the existing CSS files; do not introduce a CSS framework without prior discussion.
- Preserve the existing visual identity, theme behavior, responsive behavior, and hover interactions unless the change explicitly targets them.
- Keep fonts and other static assets local to the repository.
- Keep English as the default language and maintain complete English/Persian translation coverage when changing user-facing text.
- Preserve intentional links and project content unless the change specifically requires an update.
- Prefer accessible semantic markup, keyboard support, and reduced-motion-friendly behavior.

## Questions

For help with the contribution process, see [SUPPORT.md](SUPPORT.md). For security issues, follow [SECURITY.md](SECURITY.md).
