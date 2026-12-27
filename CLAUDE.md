# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm start` (or `npm run dev`): Vite dev server on http://localhost:3000/d-portfolio-2/
- `npm run build`: production build to `build/`
- `npm test`: Vitest in watch mode. One-off run: `npx vitest run`
- Single test: `npx vitest run src/App.test.jsx` or `-t "test name"`
- `npm run deploy`: builds, then publishes `build/` to the `gh-pages` branch, which updates the live site

No linter is configured.

## Architecture

Single-page personal portfolio: Vite, React 18, plain JavaScript (`.jsx`), Tailwind v4 and shadcn/ui. It is served from GitHub Pages under a subpath (`base` in `vite.config.js`), so asset URLs must respect `import.meta.env.BASE_URL`.

- All page content (skills, projects, links) is hardcoded in `src/App.jsx`, including very large base64 `data:` image URIs. Read or search that file selectively.
- `InfoCard`, `ImgCard` and `Project` in `src/` are presentational wrappers. The existing design is styled by `src/App.css` plus inline `style` props; Tailwind and shadcn (`src/components/ui/`) are set up for the revamp but the page does not use them yet.
- `src/index.css` deliberately imports Tailwind without its preflight reset so the old design is unchanged. shadcn components expect preflight; restore it when redesigning (see the comment there).
- `components.json` includes the `@react-bits` registry. React Bits components come in variants; use the `-JS-TW` ones here.
- `@` resolves to `src/`.
- Navigation has no router: `App.jsx` holds a ref per section and scrolls to it.

`main` holds source; `gh-pages` holds only build output and should not be edited by hand.

## Owner preferences

The profile photo must use the LinkedIn image URL already in `src/App.jsx`. That URL is signed and expires on 2027-01-14 (the `e=` parameter).
