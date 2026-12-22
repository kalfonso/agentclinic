# Phase 4: Layout — Plan

Scope and decisions are in [requirements.md](requirements.md). Complete the groups in order.

## 1. Navigation component

1. Create `src/components/nav.tsx`. Export a `NavItem` type, `{ href: string; label: string }`, and a `navItems` array with one entry: `{ href: '/', label: 'Home' }`.
2. Export `Nav`, which takes `{ path: string }` and renders `<nav class="site-nav" aria-label="Main">` with a `<ul>` that has one `<li><a>` for each item. Add `aria-current="page"` only to the link whose `href` equals `path`.

## 2. Wire it into the layout

1. `Header` takes `{ path: string }` and renders the site name and then `<Nav path={path} />`.
2. `Main` adds `id="main"` to `<main>`.
3. `Layout` takes a required `path` prop next to `title`. It renders the skip link as the first element in `<body>`, then `<Header path={path} />`, `Main`, and `Footer`.
4. `HomePage` passes `path="/"` to `Layout`.
5. Run `npm run typecheck`.

## 3. Styles

In `public/styles.css`, using the existing custom properties:

1. `.skip-link`: positioned off screen, and shown at the top left on `:focus`.
2. `.site-header`: site name and navigation in a row that wraps, with space between.
3. `.site-nav ul`: no bullets or padding, links in a row that wraps, with a gap.
4. `.site-nav a[aria-current="page"]`: bold, without an underline.
5. `a:focus-visible`: a clear outline in the accent color.

## 4. Tests

1. Create `tests/layout.test.ts` with one `describe('layout')` block. Request `/` once in `beforeAll` and check each item in "What the tests check" in the requirements.
2. Run `npm test` and `npm run typecheck`.

## 5. Document and close

1. Work through [validations.md](validations.md).
2. Run `npm run build`.
3. Tick phase 4 in `spec/roadmap.md`.
