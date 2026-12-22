# Phase 3: First test — Validation

The phase can be merged when every check below passes.

## Local checks

Start from a clean checkout with no `node_modules/` or `dist/`.

- [x] `npm ci` succeeds using the committed lockfile.
- [x] `npm run typecheck` exits with 0.
- [x] `npm test` exits with 0 and reports 1 test file and at least 1 passing test.
- [x] `npm run build` exits with 0. `dist/` contains `index.js`, `app.js`, `pages/`, and `components/`, and nothing from `tests/`.
- [x] `npm start` still serves the home page and `/styles.css`.

## The test does its job

- [x] Change the heading in `src/pages/home.tsx`. `npm test` fails and names the missing heading. Undo the change; `npm test` passes again.
- [x] Make `GET /` return status 500. `npm test` fails. Undo the change.
- [x] With the server running on port 3000, `npm test` still passes.

## Type checking covers tests

- [x] Add a type error to `tests/home.test.ts`, such as assigning `res.status` to a `string`. `npm run typecheck` fails. Undo it; `npm run typecheck` passes again.

## CI

- [ ] The workflow runs `npm test` on the pull request and passes.
- [ ] The smoke test still passes.

## Review

- [x] The change matches the scope in [requirements.md](requirements.md), with no app changes and no tests beyond the home page.
- [x] The only new package is `vitest`, in `devDependencies`.
- [x] No Vitest config file was added.
- [x] The README commands work as written.
- [x] `spec/tech-stack.md` and `spec/roadmap.md` are up to date.
