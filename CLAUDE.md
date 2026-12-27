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

- The whole page is `src/App.jsx`: content lives in the constants at the top (`WORDS`, `SKILL_GROUPS`, `PROJECTS`, `LINKS`); the about paragraph is inline in the JSX. Local images are in `src/assets/`; three project images are hotlinked.
- Styling is Tailwind utilities plus shadcn components (`src/components/ui/`). The site is dark only (`class="dark"` in `index.html`); theme colors are in `src/index.css`.
- The hero background is React Bits `Aurora` (`src/components/Aurora.jsx`, plain WebGL2).
- React is 18, so forwarding a ref to a component needs `forwardRef`.
- `components.json` includes the `@react-bits` registry. React Bits components come in variants; use the `-JS-TW` ones here.
- `@` resolves to `src/`.
- Navigation has no router: `App.jsx` holds a ref per section and scrolls to it. The floating tab bar is `src/components/LiquidNav.jsx`.

`main` holds source; `gh-pages` holds only build output and should not be edited by hand.

## Owner preferences

The profile photo is the local copy `src/assets/profile.jpg`, saved from the owner's LinkedIn picture. Do not point it back at a LinkedIn URL; those are signed and expire.
