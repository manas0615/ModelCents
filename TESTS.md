# ModelCents — Automated Test Inventory

The assignment minimum is 8 automated tests: at least 5 on the cost engine (including a test proving optimization levers are not double-counted) and at least 2 validating LLM output. This inventory must list every automated test in the final repository and clearly separates **current scaffold tests** from **future required MVP tests**.

## Test execution

- **Unit and route-handler tests (Vitest):** `npm test` (watch mode: `npm run test:watch`)
- **End-to-end smoke tests (Playwright):** `npm run test:e2e` (requires `npx playwright install chromium` once; in CI uses `npx playwright install --with-deps chromium`)

No external services, database connections, or API keys are required for the scaffold test suite.

## Implemented scaffold tests

These tests genuinely exist in the repository and pass against the current scaffold:

| Test ID | Test file | Test scenario | Coverage | Command | Status |
|---|---|---|---|---|---|
| S-001 | `tests/unit/health.test.ts` | `createHealthPayload()` returns a generic `healthResponseSchema`-valid payload | Scaffold unit / Zod schema | `npm test` | Implemented & passing |
| S-002 | `tests/unit/health.test.ts` | `GET /api/health` returns HTTP `200`, `Cache-Control: no-store`, and allow-listed JSON keys only (`status`, `service`) | Health Route Handler | `npm test` | Implemented & passing |
| S-003 | `tests/e2e/smoke.spec.ts` | Landing shell (`/`) renders `ModelCents` heading, tagline, and explanation with HTTP `200` and zero `pageerror` exceptions | Playwright browser smoke | `npm run test:e2e` | Implemented & passing |
| S-004 | `tests/e2e/smoke.spec.ts` | Live `GET /api/health` request returns HTTP `200`, `Cache-Control: no-store`, and `{ "status": "ok", "service": "modelcents" }` | Playwright API smoke | `npm run test:e2e` | Implemented & passing |

## Planned future MVP tests (not yet implemented)

These tests are required in subsequent work packages (WP-07 and WP-08) and are **not** implemented in the scaffold:

| Test ID | Test file | Test scenario | Coverage | Command | Status |
|---|---|---|---|---|---|
| T-001 | Pending | Baseline input/output token cost | Cost engine | `npm test` | Not implemented |
| T-002 | Pending | Aggregate multi-line workload | Cost engine | `npm test` | Not implemented |
| T-003 | Pending | Quality-compatible model selection | Cost engine | `npm test` | Not implemented |
| T-004 | Pending | Provider-specific caching rates | Cost engine | `npm test` | Not implemented |
| T-005 | Pending | Provider-specific batch eligibility/pricing | Cost engine | `npm test` | Not implemented |
| T-006 | Pending | Routing traffic split | Cost engine | `npm test` | Not implemented |
| T-007 | Pending | 20% committed-capacity assumption | Cost engine | `npm test` | Not implemented |
| T-008 | Pending | No-double-counting invariant and reconciliation | Cost engine | `npm test` | Not implemented |
| T-009 | Pending | Valid structured LLM extraction | LLM validation | `npm test` | Not implemented |
| T-010 | Pending | Invalid/malformed LLM output rejected | LLM validation | `npm test` | Not implemented |

Add every additional test as it is created, including file name, scenario, what it covers, and exact run command.
