# Phase 4: Layout — Validation

The phase can be merged when every check below passes.

## Local checks

- [x] `npm ci` succeeds using the committed lockfile.
- [x] `npm run typecheck` exits with 0.
- [x] `npm test` exits with 0 and reports 2 test files, `home.test.ts` and `layout.test.ts`.
- [x] `npm run build` exits with 0.
- [x] `npm start` serves the home page with the header, navigation, and footer, and `/styles.css`.

## The tests do their job

- [x] Remove `aria-current` from the navigation. `npm test` fails. Undo it.
- [x] Remove the skip link from `Layout`. `npm test` fails. Undo it.
- [x] Change the footer text. `npm test` fails. Undo it.

## Types protect the layout

- [x] Remove `path` from `HomePage`'s `Layout`. `npm run typecheck` fails. Undo it.

## In the browser

- [x] Press Tab on a fresh page load. "Skip to main content" appears first; pressing Enter moves focus to the main content.
- [x] Every link shows a visible focus outline.
- [x] At 320 pixels wide, the header has no horizontal scrolling and the navigation wraps.
- [x] With JavaScript turned off, the page looks and works the same.

## CI

- [x] The workflow passes on the pull request, including the smoke test.

## Review

- [x] The navigation links only to pages that exist.
- [x] No new packages.
- [x] The change matches the scope in [requirements.md](requirements.md).
- [x] `spec/roadmap.md` is up to date.
