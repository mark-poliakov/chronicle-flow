# CI/CD Policy — Chronical Flow

## Branches

- `main` is the production branch. Direct pushes are blocked.
- All changes go through a PR targeting `main`.

## Required checks (branch protection on `main`)

- Workflow: `CI` (`.github/workflows/ci.yml`)
- Merge is blocked until all of: lint, unit, integration, e2e pass.
- Branches must be up to date with `main` before merging.

## Monorepo layout

- `/server` — Nest.js backend (this is what CI covers today).
- `/client` — frontend (no CI yet; add a parallel `frontend` job later).

## CI scope

- Workflow triggers only on changes under `server/**` or the workflow file itself.
- All `run:` steps execute with `working-directory: server`.
- `cache-dependency-path` points at `server/package-lock.json`.

## When frontend CI is added

- Add a second job `frontend` with `working-directory: client`.
- Add `Frontend — lint & test` to the required checks in branch protection.

## Local pre-flight (run before pushing)

    npm run lint
    npm run test:all

## Database in CI

- No real DB credentials exist in CI; nothing to leak.
