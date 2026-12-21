# Phase 1: Tooling — Requirements

## Context

This is the first phase of the [roadmap](../roadmap.md): *update the Node, TypeScript, and package setup; type checking passes.*

The project has one source file, `src/index.ts`, which logs a line. It builds to CommonJS/ES2016, uses whatever Node version is latest, and has no lockfile. Mary in engineering asked for a reliable site on a popular TypeScript stack, so later phases need a predictable base.

The site has no pages yet. The visible result of this phase is a set of commands that work the same on any machine and in CI.

## In scope

- Pin Node to the active LTS major in `mise.toml` and `package.json`.
- Upgrade to TypeScript 7 and commit a lockfile.
- Move the project to modern ES modules, keeping `strict` mode.
- Add `dev`, `start`, and `typecheck` scripts, and keep `build`.
- Ignore `dist/` and `node_modules/`.
- Add a GitHub Actions workflow that checks every push to `main` and every pull request.
- Document setup and commands in the README.

## Out of scope

| Item | Phase |
| --- | --- |
| Hono and the JSX compiler settings | 2 |
| Vitest and the `test` script | 3 |
| Ignoring the local database file | 7 |
| Deployment | 31 |
| Linting and formatting | Not on the roadmap |

## Decisions

1. **Tooling only.** Other changes listed in [tech-stack.md](../tech-stack.md) wait for the phase that first needs them.
2. **Node 26.** It has been the active LTS since 2026-10-28. Pin the major version so patch updates still arrive.
3. **TypeScript 7.** Take the major upgrade while there is only one file to migrate.
4. **`module: nodenext`.** `tsc` output runs directly in Node without a bundler. Relative imports must therefore end in `.js`.
5. **Three development dependencies:** `typescript`, `tsx`, and `@types/node`. There are no runtime dependencies.
6. **CI on GitHub Actions.** It runs the same npm scripts as developers do, and reads the Node version from `package.json`.
7. **No automated tests yet.** The roadmap asks for passing tests in every phase, but Vitest arrives in phase 3. Until then, CI and the manual checklist in [validations.md](validations.md) take their place.

## Constraints

- The repository has no git remote yet. CI cannot run until one is added on GitHub.
- The behavior of `src/index.ts` does not change.
