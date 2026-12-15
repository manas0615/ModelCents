# CI Workflow Plan

**Required final path:** `.github/workflows/ci.yml`

**Status:** Implemented locally in `.github/workflows/ci.yml`; remote GitHub Actions execution must be confirmed after the reviewed changes are pushed to `main`.

The assignment requires a GitHub Actions workflow that runs lint, type-check, and tests on every push to `main`. Now that the application stack and npm scripts are established, the real workflow is configured in `.github/workflows/ci.yml`.

## Configured workflow checks

`.github/workflows/ci.yml` triggers on every `push` to `main` and on `pull_request`, uses `actions/checkout@v4` and `actions/setup-node@v4` (reading `.nvmrc` with `cache: npm`), and runs the following checks without `continue-on-error` and without production secrets:

1. `npm ci` — install dependencies from the committed `package-lock.json`
2. `npm run lint` — run ESLint (`eslint .`)
3. `npm run typecheck` — run Next.js route type generation and TypeScript strict check (`next typegen && tsc --noEmit`)
4. `npm test` — run Vitest unit and route-handler tests (`vitest run`)
5. `npm run build` — build the production Next.js bundle (`next build`)
6. `npx playwright install --with-deps chromium` — install Playwright Chromium and Linux system dependencies
7. `npm run test:e2e` — run Playwright smoke tests against the production Next.js server (`playwright test`)

On failure (`if: failure()`), the workflow uploads `playwright-report/` as a build artifact for inspection.

## Submission acceptance

- [x] The exact `.github/workflows/ci.yml` path exists at repository root.
- [ ] The workflow is enabled and triggers on every push to `main` (confirm on GitHub after pushing).
- [ ] The latest `main` commit has a successful remote GitHub Actions check run (must be confirmed after the reviewed changes are pushed).
- [x] `TESTS.md` and `README.md` list the real commands.
