# Agent instructions

## Commands

- `npm run typecheck`: run after every change
- `npm run build`: run before finishing

## Which spec to read

- Starting a phase: `spec/roadmap.md`
- Implementing: only the current feature's directory. Start with `plan.md`, which links any extra files.
- Adding a dependency or changing structure: `spec/tech-stack.md`
- Deciding scope or writing site copy: `spec/mission.md`

Older feature directories are history. Where they disagree with the code, trust the code.

## Rules

- Work on one phase at a time. Do not build ahead of the roadmap.
- Do not change `requirements.md` or the checks in `validations.md` to match what you built. Ask first.
- Use the installed TypeScript and testing skills. If they conflict with `spec/tech-stack.md`, follow the spec and say so.
- Relative imports end in `.js`.

## Done means

- Every check in `validations.md` was run. Report any that failed or were skipped.
- The phase is ticked in `spec/roadmap.md`.
