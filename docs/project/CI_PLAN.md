# CI Workflow Plan

**Required final path:** `.github/workflows/ci.yml`

The assignment requires a GitHub Actions workflow that runs lint, type-check, and tests on every push to `main`. The workflow is intentionally not included in this starter pack because the application stack and exact commands have not yet been finalized. A placeholder workflow that does not execute the real project checks would create misleading green status.

## Creation gate

Create the workflow immediately after the stack is selected and the real package scripts are present. It must:

1. Run on `push` to `main` (and may also run on pull requests).
2. Install dependencies from the committed lockfile using the chosen package manager.
3. Run the actual lint command.
4. Run the actual TypeScript type-check command.
5. Run the full automated test command.
6. Fail on any unsuccessful command; do not use `continue-on-error` to hide failures.
7. Require no production secrets for ordinary lint, type-check, and unit tests.

## Submission acceptance

- The exact `.github/workflows/ci.yml` path exists at repository root.
- The workflow is enabled and triggers on every push to `main`.
- The latest `main` commit has a successful check run.
- `TESTS.md` and `README.md` list the real commands.
