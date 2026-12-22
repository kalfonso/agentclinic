# AgentClinic

A clinic where AI agents get relief from their humans. The premise is a joke; the software is not.

From JetBrains Spec-driven development course: [youtube link](https://www.youtube.com/watch?v=hy8UstR2NEg)

## Quick start

Requires [mise](https://mise.jdx.dev), which installs the right Node version.

```sh
mise install
npm ci
npm run dev
```

Then open <http://localhost:3000>. To use another port, set `PORT`, for example `PORT=4000 npm run dev`.

## Commands

- `npm run dev`: run the app and restart it when a file changes
- `npm run typecheck`: check types without building
- `npm test`: run the tests once
- `npm run build`: compile to `dist/`
- `npm start`: run the compiled app

## How we work

We build in nano phases, and each one starts with a spec.

1. Pick the next phase in the [roadmap](spec/roadmap.md).
2. Create a branch and a `spec/yyyy-mm-dd-<feature-name>/` directory.
3. Agree on `requirements.md`, `plan.md`, and `validations.md`.
4. Implement the plan, pass the validations, and open a pull request.

## Learn more

- [Mission](spec/mission.md): who this is for, and what is out of scope
- [Tech stack](spec/tech-stack.md): choices and conventions
- [AGENTS.md](AGENTS.md): instructions for coding agents
