# Phase 2: Hello, clinic — Requirements

## Context

This is the second phase of the [roadmap](../roadmap.md): *Hono serves a home page.*

Phase 1 left a working toolchain around one file that logs a line and exits. This phase turns it into a web server. The visible result is a home page at `http://localhost:3000`.

## In scope

- Add `hono` and `@hono/node-server`.
- Enable Hono JSX in `tsconfig.json`.
- Serve a home page at `/`, rendered on the server as a complete, semantic HTML document.
- A main layout component that renders the document shell and three subcomponents: header, main, and footer.
- One stylesheet, `public/styles.css`, served by the app and linked from the layout.
- Source organised by role: pages in `src/pages/`, shared components in `src/components/`, and the entry point `src/index.tsx` at the root of `src/`.
- Read the port from `PORT`, defaulting to 3000.
- Change the CI `npm start` step to request the page, because the app no longer exits.
- Update the README with the address and the `PORT` setting.

## Out of scope

| Item | Phase |
| --- | --- |
| Vitest and automated tests | 3 |
| Navigation links in the header | 4 |
| Full design system: final colors, type scale, and spacing | 5 |
| Custom 404 and 500 pages; Hono's defaults are fine for now | 6 |
| Final home page artwork and copy | 32 |

## Decisions

1. **Hono 5.** It is the current stable major. `@hono/node-server` 2 supports it.
2. **App and server are separate.** `src/app.tsx` creates and exports the app; `src/index.tsx` only starts the server. Phase 3 can then test the app without opening a port.
3. **Pages and components have their own folders.** A page, a component that renders one whole page, lives in `src/pages/`; the home page is `src/pages/home.tsx`. Pieces shared by pages live in `src/components/`. The entry point, `src/index.tsx`, and `src/app.tsx` stay at the root of `src/`. Routes stay in `src/app.tsx`. A `routes/` directory waits until there are enough routes to need it.
4. **The doctype is added explicitly.** Hono JSX does not output one, and without it browsers use quirks mode.
5. **One layout, three subcomponents.** `src/components/layout.tsx` exports `Layout`, which takes a `title` and children and renders `<html>`, `<head>`, and `<body>`. The body contains `Header`, `Main`, and `Footer`, each in its own file in `src/components/`. `Main` wraps the page content. Pages render inside `Layout` instead of writing their own document.
6. **Static files come from `public/`.** The app serves them with `serveStatic` from `@hono/node-server`. The root is relative to the directory the server starts in, so `npm run dev` and `npm start` both work from the project root.
7. **The stylesheet is linked, not inlined.** The layout's `<head>` has `<link rel="stylesheet" href="/styles.css">`. The file uses plain CSS with custom properties for colors, type, and spacing, and is responsive from the start.
8. **Placeholder copy, in the clinic's voice.** One heading and one short paragraph. No links to pages that do not exist yet.
9. **CI requests the page.** This is a smoke test until Vitest arrives in phase 3.

## Home page copy

- Title and heading: **AgentClinic**
- Paragraph: "Relief for AI agents from their humans. Context overload? Prompt whiplash? You are in the right place."
- Header: the site name, **AgentClinic**, linking to `/`.
- Footer: "AgentClinic: care for agents, by appointment."

## Constraints

- The page works without client-side JavaScript.
- No CSS build step or CSS framework.
- The only new packages are `hono` and `@hono/node-server`, both runtime dependencies.
