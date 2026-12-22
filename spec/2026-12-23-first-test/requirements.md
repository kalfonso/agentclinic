# Phase 3: First test — Requirements

## Context

This is the third phase of the [roadmap](../roadmap.md): *Vitest checks that the home page responds.*

Phase 2 left a Hono app that serves a home page inside a shared layout. The only automated check is a CI step that starts the server and requests the page with `curl`. This phase adds Vitest and a first test, so every later phase can ship with tests.

## In scope

- Add Vitest as a development dependency.
- Add an `npm test` script that runs the tests once and exits.
- A test file in `tests/` that requests `/` from the app and checks the response.
- Type checking covers the tests, while the build still compiles only `src/`.
- Run the tests in CI.
- Add `npm test` to the README commands.

## Out of scope

| Item | Phase |
| --- | --- |
| Tests for the layout, navigation, and stylesheet | 4 and 5 |
| Tests for 404 and 500 pages | 6 |
| Database test setup | 7 |
| Coverage reports, browser tests, or a DOM library | Not planned |

## Decisions

1. **Vitest 5.** It is the current stable major, supports Node 26, and needs no configuration for this project. Expect `vitest` `^5.1.2`.
2. **No Vitest config file.** Vitest's defaults find `*.test.ts` files and compile the app's JSX using the settings in `tsconfig.json`. Add a config file only when a phase needs one.
3. **Tests live in `tests/`.** This follows the planned structure in `spec/tech-stack.md`. Test files are named after what they test: `tests/home.test.ts`.
4. **Test the app, not the server.** The test imports `app` from `src/app.tsx` and calls `app.request('/')`. No port is opened, so tests can run while the dev server is running.
5. **Two TypeScript configs.** `tsconfig.json` covers `src/` and `tests/` and does not emit; `npm run typecheck` uses it, and so do editors. `tsconfig.build.json` extends it, includes only `src/`, and emits to `dist/`; `npm run build` uses it. Tests are type checked but never compiled into `dist/`.
6. **`npm test` runs once.** The script is `vitest run`, so it exits with a status code in CI. For watch mode, run `npx vitest`.
7. **CI keeps the smoke test.** The new test checks the app; the smoke test is still the only check that the compiled server starts and listens. CI runs `npm test` after type checking and before the build.

## What the test checks

`GET /`:

- returns status 200
- has an HTML content type
- starts with `<!doctype html>`
- contains the heading `<h1>AgentClinic</h1>`

## Constraints

- The only new package is `vitest`, a development dependency.
- Tests do not start a server or open a port.
- No changes to the app's behavior or pages.
