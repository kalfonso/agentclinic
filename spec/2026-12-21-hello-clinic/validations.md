# Phase 2: Hello, clinic — Validation

The phase can be merged when every check below passes.

## Local checks

Start from a clean checkout with no `node_modules/` or `dist/`.

- [x] `npm ci` succeeds using the committed lockfile.
- [x] `npm run typecheck` exits with 0.
- [x] `npm run build` exits with 0 and creates `dist/index.js` and `dist/app.js`.
- [x] `npm start` logs the address and keeps running.
- [x] `PORT=4000 npm start` serves the page on port 4000.
- [x] With `npm run dev` running, saving a change to `src/pages/home.tsx` changes the page after a reload.

## Home page

- [x] `GET /` returns status 200 with an HTML content type.
- [x] The response starts with `<!doctype html>`.
- [x] The document has a language, a title, a viewport setting, one `<main>`, and one `<h1>`.
- [x] The page displays correctly in a browser, with no console errors other than a missing favicon.
- [x] The response contains no `<script>`.
- [x] An unknown path returns status 404.

## Layout and stylesheet

- [x] The `<body>` contains, in order, one `<header>`, one `<main>`, and one `<footer>`, rendered by `Header`, `Main`, and `Footer` from `src/components/`.
- [x] The header's site name links to `/`, and the footer shows the copy from the requirements.
- [x] `HomePage` renders inside `Layout` and does not write its own `<html>`, `<head>`, or `<body>`.
- [x] The `<head>` contains `<link rel="stylesheet" href="/styles.css">`.
- [x] `GET /styles.css` returns status 200 with a `text/css` content type, with both `npm run dev` and `npm start`.
- [ ] In a browser, the styles are applied and the page reads well at 375px and 1280px wide, with no horizontal scrolling.
- [x] `public/styles.css` defines colors, type, and spacing as custom properties.

## Type checking covers JSX

- [x] Pass an unknown prop to `HomePage`. `npm run typecheck` fails.
- [x] Remove it. `npm run typecheck` passes again.

## CI

- [ ] The workflow runs on the pull request and passes.
- [ ] The log shows that the smoke test received the home page.

## Review

- [x] The change matches the scope in [requirements.md](requirements.md), with no Vitest, navigation links, CSS build step, or custom error pages.
- [x] The only new packages are `hono` and `@hono/node-server`.
- [x] Importing `src/app.tsx` does not start a server.
- [x] `src/` contains only `index.tsx`, `app.tsx`, `pages/`, and `components/`. The home page is in `src/pages/`, and `Layout`, `Header`, `Main`, and `Footer` are in `src/components/`.
- [x] The README commands work as written.
- [x] `spec/tech-stack.md` and `spec/roadmap.md` are up to date.
