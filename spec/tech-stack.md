# Tech Stack

AgentClinic is one server-side TypeScript application. The server renders HTML and also serves the JSON API.

## Choices

| Concern | Choice | Why |
| --- | --- | --- |
| Language | TypeScript, `strict` mode | Mary's requirement; already in the project |
| Runtime | Node.js, active LTS | Stable and widely supported |
| Web framework | **Hono** with `@hono/node-server` | See below |
| Views | Hono JSX, rendered on the server | Typed components without a client framework |
| Styling | Plain modern CSS with custom properties | Attractive results without a CSS build step |
| Database | SQLite with `better-sqlite3` | Reliable, and no separate server to run |
| Schema changes | Numbered SQL migration files | Easy to read and review |
| Validation | Zod | One approach for both forms and API input |
| Tests | Vitest | Popular, with good TypeScript support |
| Development | `tsx` in watch mode | Runs TypeScript directly |
| Production build | `tsc` | Already set up |

## Why Hono

Hono is written in TypeScript, includes server-side JSX, and handles pages and JSON routes in the same app. Its routes can be tested without starting a server.

Alternatives considered:

- **Express:** more widely used, but needs separate type definitions and a separate view engine.
- **Fastify:** strong for APIs, but needs plugins to render views.
- **Next.js:** very popular, but brings React and a client runtime this site does not need.

The trade-off is a smaller ecosystem than Express. For an app this size, that is acceptable.

## Conventions

- Pages work without client-side JavaScript. Add small scripts only as enhancements.
- Pages and the API share the same domain functions; neither contains its own business rules.
- All SQL uses parameters and lives in the data layer.
- Validate all external input at the route.
- Support current versions of Chrome, Edge, Firefox, and Safari.

## Planned structure

```text
src/
  index.ts      starts the server
  app.tsx       creates the app and registers routes
  routes/       page and API routes
  views/        layouts and components
  domain/       business rules
  db/           connection, queries, migrations
public/         CSS and images
tests/
```

## Changes needed to the current setup

These happen in the roadmap phase that first needs them:

- `mise.toml`: pin Node to the active LTS instead of `latest`.
- `tsconfig.json`: move from CommonJS/ES2016 to modern ES modules, and enable Hono JSX.
- `package.json`: mark the project as an ES module and add `dev`, `start`, `test`, and `typecheck` scripts.
- `.gitignore`: add `dist` and the local database file.

## Not decided yet

- **Hosting:** needs a persistent disk for SQLite. Decide in phase 31.
- **Authentication method:** decide in phase 22, using an established library or platform feature for password hashing.
