# Phase 3: First test — Plan

Scope and decisions are in [requirements.md](requirements.md). Complete the groups in order.

## 1. Add Vitest

1. Run `npm install --save-dev vitest@^5.1.2`.
2. In `package.json`, add the script `test`: `vitest run`.

## 2. Split the TypeScript config

1. Create `tsconfig.build.json`. It extends `./tsconfig.json`, sets `noEmit` to `false`, `rootDir` to `src`, and `outDir` to `dist`, and includes only `src`.
2. In `tsconfig.json`, remove `rootDir` and `outDir`, set `noEmit` to `true`, and include `src` and `tests`.
3. In `package.json`, change the `build` script to `tsc -p tsconfig.build.json`. Leave `typecheck` as `tsc --noEmit`.
4. Run `npm run typecheck` and `npm run build`. Check that `dist/` contains the same files as before.

## 3. Write the test

1. Create `tests/home.test.ts`. Import `app` from `../src/app.js`.
2. In one `describe('GET /')` block, request `/` with `app.request` and check each item in "What the test checks" in the requirements.
3. Run `npm test` and `npm run typecheck`.

## 4. Update CI

1. In `.github/workflows/ci.yml`, add a `npm test` step after `npm run typecheck` and before `npm run build`. Keep the smoke test.

## 5. Document and close

1. In `README.md`, add `npm test` to the commands.
2. In `spec/tech-stack.md`, remove the phase 3 line from "Changes needed to the current setup".
3. Work through [validations.md](validations.md).
4. Tick phase 3 in `spec/roadmap.md`.
