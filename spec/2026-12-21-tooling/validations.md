# Phase 1: Tooling — Validation

The phase can be merged when every check below passes.

## Local checks

Start from a clean checkout with no `node_modules/` or `dist/`.

- [ ] `node -v` prints a `v26` version inside the project.
- [ ] `npm ci` succeeds using the committed lockfile.
- [ ] `npm run typecheck` exits with 0 and does not create `dist/`.
- [ ] `npm run build` exits with 0 and creates `dist/index.js`.
- [ ] `npm start` prints `Happy developing ✨` and exits with 0.
- [ ] `npm run dev` prints the same line, and prints it again after `src/index.ts` is saved.
- [ ] `git status` shows no files from `node_modules/` or `dist/`.

## Type checking catches errors

- [ ] Add `const x: number = "a"` to `src/index.ts`. `npm run typecheck` fails with a type error.
- [ ] Remove the line. `npm run typecheck` passes again.

## CI

This needs a GitHub remote, which the repository does not have yet.

- [ ] The workflow runs on the pull request and passes.
- [ ] The setup step in the log shows Node 26.

If there is still no remote when everything else passes, decide explicitly whether to merge without CI. Do not tick these boxes.

## Review

- [ ] The change matches the scope in [requirements.md](requirements.md), with no Hono, JSX, Vitest, or database setup.
- [ ] There are no runtime dependencies, and only three development dependencies.
- [ ] `strict` is still on.
- [ ] The README commands work as written.
- [ ] `spec/tech-stack.md` and `spec/roadmap.md` are up to date.
