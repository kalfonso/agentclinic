# Phase 2: Hello, clinic — Plan

Scope and decisions are in [requirements.md](requirements.md). Complete the groups in order.

## 1. Add Hono

1. Run `npm install hono @hono/node-server`. Expect `hono` `^5.0.3` and `@hono/node-server` `^2.1.13`.
2. In `tsconfig.json`, set `jsx` to `react-jsx` and `jsxImportSource` to `hono/jsx`.

## 2. Build the page

1. Create `src/pages/home.tsx`, exporting a `HomePage` component. It renders the whole document: `<html lang="en">`, a `<head>` with charset, viewport, and title, and a `<main>` with the copy from the requirements.
2. Create `src/app.tsx`, exporting `app`. `GET /` returns `HomePage`, preceded by `<!doctype html>` using the `html` helper from `hono/html`.

## 3. Add the layout and stylesheet

1. Create `src/components/header.tsx`, `main.tsx`, and `footer.tsx`, exporting `Header`, `Main`, and `Footer`. `Main` renders its children inside `<main>`. Use the header and footer copy from the requirements.
2. Create `src/components/layout.tsx`, exporting `Layout`. It takes a `title` and children, renders `<html lang="en">` and a `<head>` with charset, viewport, title, and `<link rel="stylesheet" href="/styles.css">`, and a `<body>` with `Header`, `Main`, and `Footer`.
3. Change `HomePage` to render its heading and paragraph inside `Layout`.
4. Create `public/styles.css` with custom properties for colors, type, and spacing, and a responsive layout.
5. In `src/app.tsx`, serve `public/` with `serveStatic` from `@hono/node-server/serve-static`, before the routes.

## 4. Start the server

1. Rename `src/index.ts` to `src/index.tsx` and replace its contents: start `app` with `serve` on `PORT`, or 3000 if it is not set.
2. Log the address once the server is listening.
3. In `package.json`, point the `dev` script at `src/index.tsx`.
4. Run `npm run typecheck` and `npm run build`.

## 5. Update CI

1. In `.github/workflows/ci.yml`, replace the `npm start` step. Start the server in the background, then use `curl` with `--fail` and connection retries to request `/`, and check that the response contains the heading.

## 6. Document and close

1. In `README.md`, add the local address and the `PORT` setting.
2. In `spec/tech-stack.md`, remove the phase 2 line from "Changes needed to the current setup", and update "Planned structure" to use `index.tsx`, `pages/`, and `components/`.
3. Work through [validations.md](validations.md).
4. Tick phase 2 in `spec/roadmap.md`.
