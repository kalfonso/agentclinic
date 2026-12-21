# Phase 2: Hello, clinic — Requirements

## Context

This is the second phase of the [roadmap](../roadmap.md): *Hono serves a home page.*

Phase 1 left a working toolchain around one file that logs a line and exits. This phase turns it into a web server. The visible result is a home page at `http://localhost:3000`.

## In scope

- Add `hono` and `@hono/node-server`.
- Enable Hono JSX in `tsconfig.json`.
- Serve a home page at `/`, rendered on the server as a complete, semantic HTML document.
- Read the port from `PORT`, defaulting to 3000.
- Change the CI `npm start` step to request the page, because the app no longer exits.
- Update the README with the address and the `PORT` setting.

## Out of scope

| Item | Phase |
| --- | --- |
| Vitest and automated tests | 3 |
| Shared header, navigation, and footer | 4 |
| Stylesheet and static files | 5 |
| Custom 404 and 500 pages; Hono's defaults are fine for now | 6 |
| Final home page artwork and copy | 32 |

## Decisions

1. **Hono 5.** It is the current stable major. `@hono/node-server` 2 supports it.
2. **App and server are separate.** `src/app.tsx` creates and exports the app; `src/index.ts` only starts the server. Phase 3 can then test the app without opening a port.
3. **The page is a component in `src/views/`.** The route stays in `src/app.tsx`. A `routes/` directory waits until there are enough routes to need it.
4. **The doctype is added explicitly.** Hono JSX does not output one, and without it browsers use quirks mode.
5. **Placeholder copy, in the clinic's voice.** One heading and one short paragraph. No links to pages that do not exist yet.
6. **CI requests the page.** This is a smoke test until Vitest arrives in phase 3.

## Home page copy

- Title and heading: **AgentClinic**
- Paragraph: "Relief for AI agents from their humans. Context overload? Prompt whiplash? You are in the right place."

## Constraints

- The page works without client-side JavaScript.
- The only new packages are `hono` and `@hono/node-server`, both runtime dependencies.
