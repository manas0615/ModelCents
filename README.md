# ModelCents

**Spend smarter on every token.**

ModelCents is a free LLM workload cost-intelligence tool for engineers, founders, and engineering leaders. It analyzes a team's model usage, compares quality-compatible alternatives, and estimates potential savings from model selection, prompt caching, batch pricing, routing, and Meterline's stated committed-capacity assumption.

> **Project status (2026-12-15):** The documentation/research foundation and the initial Next.js/TypeScript application scaffold are in place (`src/`, `tests/`, `.github/workflows/ci.yml`). Provider/model/pricing research, cost-engine logic, LLM intake, persistence, and product UI are not yet implemented.

## Product identity

- **Name:** ModelCents
- **Category:** LLM Cost Intelligence
- **Tagline:** Spend smarter on every token.
- **Primary audience hypothesis:** Engineering leaders, founders, and developers responsible for production LLM API spend.

## Assignment context

This project is the six-day Round 1 take-home assignment for Meterline (fictional company in the brief). The assignment was received on **2026-12-15**. The stated deadline rule is release date + 6 days, 11:59 PM IST, which gives **2026-12-21 at 11:59 PM IST**. The six BUILD_LOG entries and five-distinct-day commit requirement will be tracked against the six-day development window, with the final submission buffer reserved for verification.

## MVP scope

1. Multi-line workload input covering the six required provider groups and at least flagship, mid-tier, and smallest model categories per provider.
2. Plain-English workload intake using one server-side LLM integration, structured output, schema validation, user review, inferred-value marking, and manual fallback.
3. Deterministic cost engine covering baseline spend, model downgrade, prompt caching, batch pricing, routing, and the stated 20% committed-capacity assumption without double-counting.
4. Results page with monthly spend, optimized spend, annual savings, per-line reasons, top-three options, and lever contribution chart.
5. Lead capture, real backend storage, transactional email, IP rate limiting, maximum input length, and a hard $5/day LLM spend cap.
6. Public shareable report URL with private contact details removed and dynamic Open Graph/Twitter/X metadata.

Optional features are explicitly deferred until all six MVP features work end to end.

## Repository guide

The 13 assignment-mandated Markdown files remain at the repository root with their exact required filenames. Supplementary planning, workflow, brand, and research notes are grouped under `docs/`. See [`docs/README.md`](docs/README.md) for the document map.

### Required root deliverables

- `README.md`, `ARCHITECTURE.md`, `BUILD_LOG.md`, `RETRO.md`, `TESTS.md`
- `PRICING_SOURCES.md`, `MODEL_TIERS.md`, `PROMPTS.md`
- `GTM.md`, `UNIT_ECONOMICS.md`, `CUSTOMER_CONVERSATIONS.md`, `LANDING_COPY.md`, `METRICS.md`
- `.github/workflows/ci.yml` is also mandatory at submission and is now present in the repository (remote CI run pending push to `main`).

### Supplementary project documentation

- [`docs/project/STACK_DECISION.md`](docs/project/STACK_DECISION.md) — selected MVP stack, rationale, environment-variable names, and hard LLM budget reservation rule.
- [`docs/project/ROADMAP.md`](docs/project/ROADMAP.md) — execution sequence, milestones, gates, and dependencies.
- [`docs/project/REQUIREMENTS_TRACEABILITY.md`](docs/project/REQUIREMENTS_TRACEABILITY.md) — PRD requirements mapped to implementation and evidence.
- [`docs/project/ASSUMPTIONS.md`](docs/project/ASSUMPTIONS.md) — explicit assumptions and unresolved decisions.
- [`docs/project/REPOSITORY_SETUP.md`](docs/project/REPOSITORY_SETUP.md) — safe repository synchronization and setup instructions.
- [`docs/project/ANTIGRAVITY_WORKFLOW.md`](docs/project/ANTIGRAVITY_WORKFLOW.md) and [`AGENTS.md`](AGENTS.md) — scoped agent workflow and implementation rules.
- [`docs/product/BRAND_GUIDELINES.md`](docs/product/BRAND_GUIDELINES.md) — working visual and verbal identity.
- [`docs/research/PROVIDER_CATALOGUE_RESEARCH.md`](docs/research/PROVIDER_CATALOGUE_RESEARCH.md), [`docs/research/BENCHMARK_RESEARCH.md`](docs/research/BENCHMARK_RESEARCH.md), [`docs/research/RESEARCH_LOG.md`](docs/research/RESEARCH_LOG.md), and [`docs/research/RESEARCH_SOURCE_INDEX.md`](docs/research/RESEARCH_SOURCE_INDEX.md) — research notes and provenance.

## Development status

The documentation and research foundation is committed on `main`, and the initial Next.js/TypeScript application scaffold (`src/`, `tests/`, `.github/workflows/ci.yml`, `package.json`, `package-lock.json`, `.nvmrc`) has been implemented locally. The scaffold passes local verification (`npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run test:e2e`) and is awaiting owner review, commit, push to `main`, and remote GitHub Actions CI confirmation.

The selected stack is documented in `ARCHITECTURE.md` and `docs/project/STACK_DECISION.md`. The provider catalogue, pricing effective-date rules, model-quality eligibility, deterministic cost engine, plain-English LLM intake, persistence, and product UI still remain to be implemented.

## Screenshots and demo

- [ ] Screenshot 1 — landing page
- [ ] Screenshot 2 — workload intake
- [ ] Screenshot 3 — optimization results
- [ ] Demo video link — pending implementation

## Quick start

### Prerequisites

- **Node.js:** `24` (major version specified in `.nvmrc` as `24`, not an exact patch pin; verified locally on `v24.13.1`)
- **npm:** `11.x` (uses the committed `package-lock.json`)

### Installation

```bash
npm ci
```

For end-to-end browser tests, install Playwright's Chromium binary:

```bash
npx playwright install chromium
```

On Linux/CI runners, install OS dependencies as well:

```bash
npx playwright install --with-deps chromium
```

### Local development

```bash
npm run dev
```

Open `http://localhost:3000` for the scaffold landing shell and `http://localhost:3000/api/health` for the generic health endpoint. Environment variable placeholders are listed in `.env.example`; no external services or API keys are required to run or test the current scaffold.

### Verification commands

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

Additional npm scripts:

- `npm run start` — serve the production build after `npm run build`
- `npm run test:watch` — run Vitest in watch mode

## Deployment

- **Production URL:** Pending deployment.
- **Repository:** <https://github.com/manas0615/ModelCents> (public; `main` branch).

## Decisions

The five MVP trade-offs selected for the initial architecture are listed below. They will be revisited only if implementation evidence requires a change.

1. **One full-stack Next.js TypeScript app** instead of a separate frontend/API: faster integration, with some Vercel/Next.js runtime coupling.
2. **Supabase Postgres** for reports, leads, snapshots, and atomic budget reservations: relational integrity and transactions, with deliberate server-only access.
3. **Upstash for distributed request limits; Postgres for the $5/day LLM spend gate:** shared rate limits plus a transactional financial control, at the cost of one extra service.
4. **Gemini Flash-Lite only for structured workload extraction:** low-cost schema-constrained parsing; all recommendations and arithmetic remain deterministic, with manual fallback.
5. **Versioned in-repository pricing catalogue for the MVP:** reproducible and reviewable report calculations, trading automatic live price sync for provenance and correctness.

## Trust and accuracy principles

- Cost arithmetic and recommendations are deterministic code, not LLM-generated answers.
- Every model price must trace to an official provider pricing URL and a checked date.
- Every quality-tier placement must cite benchmark, leaderboard, or provider evidence, with judgment clearly identified.
- Inferred intake values must be marked and reviewed by the user before calculation.
- No public report may expose email addresses or company names.
- Savings are estimates based on stated inputs, published pricing, documented assumptions, and supported provider terms; they are not guarantees.
