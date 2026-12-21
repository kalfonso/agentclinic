# Phase 1: Tooling — Validation

The phase can be merged when every check below passes.

## Local checks

Start from a clean checkout with no `node_modules/` or `dist/`.

- [x] `node -v` prints a `v26` version inside the project.
- [x] `npm ci` succeeds using the committed lockfile.
- [x] `npm run typecheck` exits with 0 and does not create `dist/`.
- [x] `npm run build` exits with 0 and creates `dist/index.js`.
- [x] `npm start` prints `Happy developing ✨` and exits with 0.
- [x] `npm run dev` prints the same line, and prints it again after `src/index.ts` is saved.
- [x] `git status` shows no files from `node_modules/` or `dist/`.

## Type checking catches errors

- [x] Add `const x: number = "a"` to `src/index.ts`. `npm run typecheck` fails with a type error.
- [x] Remove the line. `npm run typecheck` passes again.

## CI

This needs a GitHub remote, which the repository does not have yet.

- [ ] The workflow runs on the pull request and passes.
- [ ] The setup step in the log shows Node 26.

If there is still no remote when everything else passes, decide explicitly whether to merge without CI. Do not tick these boxes.

## Review

- [x] The change matches the scope in [requirements.md](requirements.md), with no Hono, JSX, Vitest, or database setup.
- [x] There are no runtime dependencies, and only three development dependencies.
- [x] `strict` is still on.
- [x] The README commands work as written.
- [x] `spec/tech-stack.md` and `spec/roadmap.md` are up to date.
