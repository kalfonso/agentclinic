# Phase 1: Tooling — Plan

Scope and decisions are in [requirements.md](requirements.md). Complete the groups in order.

## 1. Pin the runtime

1. In `mise.toml`, change Node from `latest` to `26`.
2. In `package.json`, add `"engines": { "node": "26.x" }`.

## 2. Update the package

1. In `package.json`, add `"type": "module"`.
2. Set the development dependencies: `typescript` `^7.1.2`, `tsx` `^4.23.16`, and `@types/node` `^26.6.12`.
3. Set the scripts:
   - `dev`: `tsx watch src/index.ts`
   - `build`: `tsc`
   - `start`: `node dist/index.js`
   - `typecheck`: `tsc --noEmit`
4. In `.gitignore`, add `node_modules/` and `dist/`.
5. Run `npm install` and keep the generated `package-lock.json`.

## 3. Modernize TypeScript

1. In `tsconfig.json`, set `target` to `es2024` and `module` to `nodenext`.
2. Set `types` to `["node"]` and `rootDir` to `src`.
3. Remove `esModuleInterop`, which is no longer needed.
4. Keep `strict`, `skipLibCheck`, `forceConsistentCasingInFileNames`, `outDir`, and `include`.
5. Run `npm run typecheck` and fix anything it reports.

## 4. Add CI

1. Create `.github/workflows/ci.yml`, triggered by pull requests and pushes to `main`.
2. Give the workflow read-only access to repository contents.
3. Check out the code and set up Node, using `package.json` as the version file and caching npm.
4. Run `npm ci`, `npm run typecheck`, `npm run build`, and `npm start`.

## 5. Document and close

1. In `README.md`, add a short section with setup steps and the four commands.
2. In `spec/tech-stack.md`, update "Changes needed to the current setup" to list only what remains.
3. Work through [validations.md](validations.md).
4. Tick phase 1 in `spec/roadmap.md`.
