# Phase 2: Hello, clinic — Validation

The phase can be merged when every check below passes.

## Local checks

Start from a clean checkout with no `node_modules/` or `dist/`.

- [x] `npm ci` succeeds using the committed lockfile.
- [x] `npm run typecheck` exits with 0.
- [x] `npm run build` exits with 0 and creates `dist/index.js` and `dist/app.js`.
- [x] `npm start` logs the address and keeps running.
- [x] `PORT=4000 npm start` serves the page on port 4000.
- [x] With `npm run dev` running, saving a change to `src/views/home.tsx` changes the page after a reload.

## Home page

- [x] `GET /` returns status 200 with an HTML content type.
- [x] The response starts with `<!doctype html>`.
- [x] The document has a language, a title, a viewport setting, one `<main>`, and one `<h1>`.
- [x] The page displays correctly in a browser, with no console errors other than a missing favicon.
- [x] The response contains no `<script>`.
- [x] An unknown path returns status 404.

## Type checking covers JSX

- [x] Pass an unknown prop to `HomePage`. `npm run typecheck` fails.
- [x] Remove it. `npm run typecheck` passes again.

## CI

- [ ] The workflow runs on the pull request and passes.
- [ ] The log shows that the smoke test received the home page.

## Review

- [x] The change matches the scope in [requirements.md](requirements.md), with no Vitest, layout, stylesheet, or custom error pages.
- [x] The only new packages are `hono` and `@hono/node-server`.
- [x] Importing `src/app.tsx` does not start a server.
- [x] The README commands work as written.
- [x] `spec/tech-stack.md` and `spec/roadmap.md` are up to date.
