# Phase 4: Layout — Requirements

## Context

This is the fourth phase of the [roadmap](../roadmap.md): *a shared header, navigation, and footer.*

Phase 2 left a `Layout` component that renders a header with the site name, a `<main>`, and a footer. There is no navigation, and phase 3's test checks only the home page heading. This phase adds site navigation to the header, makes the layout easy to move through with a keyboard and a screen reader, and tests the shared layout so later pages inherit it safely.

## In scope

- A `Nav` component in the header, built from one typed list of links.
- The link to the current page is marked with `aria-current="page"`.
- A "Skip to main content" link as the first element in the body.
- `Layout` takes the current page's path, and every page passes it.
- Navigation styles in `public/styles.css`: links in a row that wraps on small screens, a visible focus outline, and a style for the current link.
- Tests for the header, navigation, skip link, and footer in `tests/layout.test.ts`.

## Out of scope

| Item | Phase |
| --- | --- |
| Links to agents, ailments, and therapies | 8, 10, and 13, as each page arrives |
| Final colors, type scale, and spacing | 5 |
| 404 and 500 pages | 6 |
| Booking and staff links | 17 and 25 |
| Log in and out links | 23 |
| A menu button or any client-side JavaScript | Not planned |

## Decisions

1. **Only link to pages that exist.** This continues phase 2's rule. Today the navigation has one link, **Home**. Each later phase that adds a page adds its link to the list in the same change. No link on the site ever leads to a 404.
2. **One list of links.** `src/components/nav.tsx` exports `Nav` and a typed `navItems` array of `{ href, label }`. Adding a page means adding one entry.
3. **Semantic navigation.** `Nav` renders `<nav aria-label="Main">` containing a `<ul>` of links. `Header` renders the site name and then `Nav`.
4. **The page states its path.** `Layout` takes a required `path` prop and passes it to `Nav`. A link is current when its `href` equals `path`. A required prop means a new page cannot forget it without a type error. Reading the path from the request is not needed yet.
5. **Skip link.** The body's first element is `<a class="skip-link" href="#main">Skip to main content</a>`. `Main` renders `<main id="main">`. The link is hidden until it has keyboard focus.
6. **Header and footer copy stay the same.** The site name still links to `/`, and the footer text does not change.
7. **Styles stay minimal.** Add only the CSS this phase needs, using the existing custom properties. Phase 5 does the full styling.
8. **Tests read the HTML as text.** `tests/layout.test.ts` requests `/` with `app.request` and checks the markup with string and regular expression matches. No DOM library, following phase 3.

## What the tests check

`GET /`:

- the skip link comes before the header and points to `#main`
- `<main>` has `id="main"`
- the header contains the site name linking to `/`
- there is a `<nav>` with `aria-label="Main"` inside the header
- the navigation has a **Home** link to `/` marked `aria-current="page"`
- exactly one link has `aria-current`
- the footer contains "AgentClinic: care for agents, by appointment."

## Constraints

- No new packages.
- Pages still work without client-side JavaScript.
- The existing home page test passes unchanged.
