# ModelCents — Architecture

**Architecture decision status:** Selected for the six-day MVP on 2026-12-15. Versions will be pinned in the lockfile when the scaffold is generated. Revisit only if an implementation constraint proves incompatible with this design.

## 1. System overview

```mermaid
flowchart TD
    U[Visitor browser] --> UI[Next.js App Router UI]
    UI --> LS[Versioned localStorage workload draft]
    UI -->|POST /api/intake/parse| API[Next.js Route Handlers]
    UI -->|POST /api/reports| API
    UI -->|POST /api/leads| API
    API --> RL[Upstash Redis rate limiter]
    API --> DB[(Supabase PostgreSQL)]
    API -->|server-side structured extraction only| GEM[Gemini 3.5 Flash-Lite]
    API --> CE[Deterministic cost engine]
    CE --> CAT[Versioned provider/pricing catalogue]
    CE --> TIERS[Task-specific model eligibility]
    DB --> PUB[Public-safe report snapshot]
    UI -->|GET /r/:publicId| PUB
    API --> MAIL[Resend transactional email]
    PUB --> OG[Next.js Open Graph image route]
```

The browser collects and reviews workload data. Server routes validate requests, call external services, persist reports, and send email. The cost engine runs as deterministic TypeScript and never calls an LLM. There is no separate Python backend, no login requirement, and no browser-to-database connection.

## 2. Technology choices and rationale

| Layer | Selected technology | Reason and constraint |
|---|---|---|
| Frontend and server | Next.js App Router + React + TypeScript | One typed codebase, server components for report pages, and Route Handlers for APIs. Avoids operating a separate API service within a six-day window. |
| Styling and components | Tailwind CSS + shadcn/ui/Radix primitives | Build a bespoke, responsive interface without using a prebuilt website/dashboard builder. Validate keyboard access, focus, labels, contrast, and mobile layout. |
| Forms and validation | Zod; controlled form state | One runtime schema can validate browser and server payloads. Persist only the versioned workload draft in localStorage; migrate or discard invalid old drafts safely. |
| Database | Supabase PostgreSQL | Relational integrity for reports, leads, and the atomic daily LLM budget; SQL migrations and a managed database. Use only from server-side modules. |
| Distributed rate limits | Upstash Redis + `@upstash/ratelimit` | Shared IP and endpoint limits across serverless instances; process-local counters are not sufficient. |
| Required LLM feature | Gemini Developer API `gemini-3.5-flash-lite` on the paid tier | Low-cost structured workload extraction. Use `response_json_schema`, conservative token limits, and Zod validation. Paid tier is selected because its pricing/terms page says submitted content is not used to improve Google's products; do not use the free tier for potentially sensitive workload information. |
| Email | Resend | Small server-side integration for the report-link email. Free plan is adequate for a prototype at its published quota; a verified sender domain is required before real-recipient production delivery. |
| Charts | Recharts | React-native charting for the four optimization-lever contributions. Chart data comes only from deterministic engine output. |
| Hosting | Vercel | First-class Next.js deployment and GitHub integration. Hobby is for personal/non-commercial development; move to a paid plan before commercial operation or higher limits. |
| Tests and CI | Vitest, Playwright, TypeScript, ESLint, GitHub Actions | Fast unit tests for financial math and schemas, browser-level tests for the actual flow, and repeatable CI on every push to `main`. |
| Package manager | npm with committed `package-lock.json` | Keep setup reproducible and reduce extra toolchain choices. |

### Runtime boundaries

- All provider API keys, Supabase service credentials, Resend credentials, and Upstash tokens are server-only environment variables.
- Put database, LLM, and email clients in modules marked `server-only`; do not import them from Client Components.
- Use Next.js Route Handlers under `app/api/**/route.ts` for `POST /api/intake/parse`, `POST /api/reports`, `POST /api/leads`, and `GET /api/health`.
- Use Server Components for public report pages and `app/api/og/[publicId]/route.ts` for a dynamically generated social preview image.
- No separate authentication system is added: the brief calls for public share links and no login. Public reports use high-entropy non-sequential identifiers.

## 3. Main user and data flow

### Manual or AI-assisted workload intake

1. User enters one or more workload lines. Each line contains provider/model, monthly requests, average input/output tokens per request, task type, quality requirement, repeated-prefix share, and percentage eligible to wait up to 24 hours. Optional advanced input can capture DeepSeek peak-period share.
2. Browser validates basic field shape and persists a versioned draft to localStorage. Never store lead email or company data in this draft.
3. For plain-English intake, client sends a length-limited request to `POST /api/intake/parse`.
4. Server applies IP rate limit, validates the request envelope, reserves worst-case daily LLM budget in PostgreSQL, and calls Gemini on the paid tier with a strict JSON schema and small output cap.
5. Server parses and validates the response with Zod and domain checks (known providers/models, bounded numbers, valid enums, sensible token volumes). Each inferred value is returned with an `inferred: true` marker and an explanation.
6. Client shows an editable review state. Calculation is disabled until the user confirms or edits the extracted fields.
7. On timeout, rate limit, budget cap, invalid schema, or provider error, return a safe error code and a clear message; keep the manual form available and preserve the user's original text locally. Never fabricate missing values.

### Deterministic report calculation

1. `POST /api/reports` accepts only a confirmed, schema-valid workload and a server-side catalogue version.
2. Server resolves model IDs and task-quality eligibility against versioned catalogue data. Unclassified models remain visible but are not automatically selected as quality-safe substitutes.
3. Deterministic cost engine calculates baseline and a sequential optimization plan. No model response participates in arithmetic, model ranking, or savings claims.
4. Server persists an immutable pricing/capability snapshot and a sanitized public report payload. The report URL is returned immediately.
5. After results are visible, user may submit email and optional company, role, and spend band via `POST /api/leads`. Private lead data is stored separately from public report data.
6. Server sends the report URL using Resend. Email delivery failure does not delete or invalidate the public report.

### Public report and social preview

- Public route: `/r/[publicId]`.
- Only fetch the explicitly whitelisted `public_payload` field. Never fetch or serialize the `leads` table for a public page.
- Public payload can include workload model names/IDs, request/token volumes, list-price baseline, estimated optimized costs, lever contributions, assumptions, price snapshot date, and evidence links. It excludes email, company, role, IP address, raw natural-language prompt, API keys, and internal budget data.
- Generate a high-entropy public ID (at least 128 bits of randomness); do not expose sequential database IDs.
- `generateMetadata` sets Open Graph and Twitter/X metadata; the OG route renders the savings figure and product identity from the sanitized report payload only.

## 4. Data contracts and persistence

### Core tables

- `reports`: internal UUID, public ID with unique index, sanitized public JSON payload, calculation version, catalogue version, creation time, and expiry/retention fields.
- `report_pricing_snapshots`: immutable model/rate/capability evidence used for each calculation (or an immutable JSON snapshot associated with the report).
- `leads`: report foreign key, email, optional company/role/spend band, consent/notice version, created time. This table is private and never joined into public report queries.
- `llm_daily_budget`: one row per Asia/Kolkata calendar date, with budget, reserved amount, settled amount, and update time. This row is the single global budget gate for the project LLM key.

Provider catalogue and benchmark evidence live in version-controlled TypeScript/JSON data files for the MVP. This avoids a second admin UI and makes every price change reviewable in Git. Each report stores the exact catalogue/pricing version used so later price updates do not silently rewrite old reports.

### API contract outline

- `POST /api/intake/parse`: `{ text }` → `{ draftLines, inferredFields, warnings }`. Never returns a calculated price or recommendation.
- `POST /api/reports`: `{ confirmedWorkloads }` → `{ publicId, publicUrl, result }`.
- `POST /api/leads`: `{ publicId, email, company?, role?, spendBand? }` → `{ emailStatus }`. Do not return or expose other lead records.
- `GET /api/health`: minimal health status; do not reveal environment variables, database URLs, stack traces, or secrets.

## 5. Cost engine and optimization ordering

All money values use decimal-safe arithmetic (integer microdollars or a decimal library); do not use floating-point binary arithmetic for financial totals. Every price carries currency, unit, model ID, source URL, checked date, effective dates, and applicability constraints.

### Calculation sequence

1. **Baseline:** current model input and output tokens × the selected route's published standard rates. Apply per-request thresholds and time-window rates where the provider requires them.
2. **Quality-safe model selection:** for the full workload, select only candidates that meet the line's task type and quality requirement. If there is no verified candidate, retain the current model and explain why.
3. **Routing:** on lines that permit it, split requests into an explicitly stated default assumption of **70% routine/easy and 30% complex**. Route the routine cohort to the cheapest task-eligible smaller model; retain the complex cohort on the selected quality-safe model. Never route a “must stay frontier” cohort to a lower tier. Label this as an estimate, not observed user traffic.
4. **Prompt caching:** apply only to repeated-prefix input tokens on the post-selection, post-routing model cohorts. Model cache write/read/storage charges and provider TTL/eligibility. Where request timing is not supplied, use an explicit documented uniform-arrival assumption for cache-window occupancy; show this assumption in the report. Do not cache output tokens.
5. **Batch:** apply only to the percentage the user says can wait up to 24 hours, and only where the exact model's Batch API is documented and priced. Use provider-specific Batch rates/eligibility and honour 24-hour semantics. Do not treat 2-hour/8-hour background or priority processing as equivalent to the 24-hour Batch API.
6. **Cache + Batch interaction:** stack only where the provider explicitly confirms stacking or publishes an exact combined rate. Anthropic confirms stacking. For other providers, where combined applicability is not documented, do not claim both savings on the same token cohort; select the conservative valid scenario and expose the limitation.
7. **Meterline:** apply the assignment's flat **20% committed-capacity discount once** to the eligible post-optimization spend. This is an explicit assignment assumption, not a real quote, provider discount, or guaranteed commercial term.

For each step, calculate the incremental difference from the immediately preceding step. The four chart contributions (downgrade/model selection, caching, batch, routing) plus the separately disclosed Meterline assumption must reconcile exactly to the final optimized cost. No lever may claim savings on a cohort already transformed by another lever.

### Missing inputs and provider exceptions

- DeepSeek peak/off-peak rates: ask for an optional peak-traffic share in advanced settings; when absent, return a peak-to-off-peak range instead of inventing a 50/50 split.
- Repeated-prefix share does not specify request timing. State the cache TTL and traffic-distribution assumption used to estimate write/hit counts.
- A missing cached or Batch rate means unsupported/not documented, not zero.
- A provider's general Batch statement does not prove every hosted model has a price row. Do not enable a Together-hosted Batch scenario without verifying the individual model's exact rate row.

## 6. LLM usage, latency, and hard $5/day spend control

- Use Gemini 3.5 Flash-Lite only for natural-language extraction. The paid Gemini Developer API tier is required for the MVP privacy posture; do not use the free tier for potentially sensitive workload prompts.
- Configure a strict response JSON schema, `thinking_level` at the minimum useful level, `maxOutputTokens` no higher than 2,048, and an input text byte limit of 8 KiB (plus a bounded static prompt/schema). Reject oversized requests before calling the model.
- Before each call, compute a conservative worst-case cost reservation from the exact bounded system prompt/schema, the maximum 8 KiB user payload (use a one-token-per-input-byte upper bound unless a stricter tokenizer is used), and the 2,048-token output cap. Price that maximum at the active paid-tier input/output rates and apply a 2× safety factor. Atomically reserve it against the global $5 budget row for the current Asia/Kolkata day using a transaction/row lock or one conditional update; never read-then-write from separate non-atomic calls.
- Use a safety margin in the reservation. After a response with provider usage metadata, reconcile to actual token usage. If a request times out or usage cannot be confirmed, retain the full reservation for that day rather than releasing uncertain spend.
- When `settled + reserved + newReservation > $5.00`, do not call the provider. Return `AI_DAILY_BUDGET_EXHAUSTED`; the manual workflow remains fully available.
- Add a distributed IP rate limit for the LLM endpoint and a separate lower-volume lead-form limit. Hash IP identifiers with an application secret before storing/using them in Redis. Only trust the client IP header supplied by the deployment platform's trusted proxy.
- Never log raw prompts, API keys, email addresses, or complete request bodies. Log request IDs, outcome codes, latency, token counts, reservation/settlement amounts, and error categories.

## 7. Security and privacy

- Keep all server credentials out of `NEXT_PUBLIC_*` variables and browser bundles. Use server-only imports and deployment secret settings.
- Enable RLS on Supabase tables and deny public table access. The server-side service credential is privileged and bypasses RLS; it must never be exposed to the browser. Server queries must use narrow projections, explicit allow-lists, and parameterized inputs.
- Keep leads and report snapshots separated. Public report serialization must be an explicit whitelist, not object spreading of internal database rows.
- Validate every request with Zod and enforce length, count, integer/range, enum, and known-model constraints. Treat extracted LLM JSON as untrusted input.
- Use random non-sequential public IDs, rate limits, generic public errors, and report retention/deletion policy.
- Disclose what data is stored, for what purpose, and for how long before lead submission. Provide a contact path for deletion requests. Do not claim anonymity: public reports intentionally expose workload usage and savings details.

## 8. Scalability plan for 10,000 reports/day

The MVP is stateless at the web tier and uses managed services. At 10k reports/day (about 0.12 reports/sec average, with peak bursts), scale by:

1. Add Vercel function concurrency/plan capacity and split CPU-heavy OG rendering/email from request paths if latency requires it.
2. Keep provider pricing snapshots immutable and cached in memory/edge cache; update snapshots via reviewed releases, not per-request provider scraping.
3. Add Postgres indexes on `public_id`, `created_at`, and lead/report foreign keys; use pooled connections, bounded query timeouts, and partition/archive larger event/report tables as volume grows.
4. Move email delivery to a durable queue/outbox worker with retries and idempotency; the report response must not wait for email delivery.
5. Keep Upstash counters shared across instances; monitor monthly command volume and upgrade from the free plan when the 500K-command allowance is exceeded.
6. Add structured logs, traces, error/latency dashboards, database pool monitoring, quota alerts, and provider cost reconciliation. Partition the LLM budget by deployment/key if multiple environments are introduced; never allow previews to share production keys unintentionally.
7. Load-test concurrent report creation, lead submission, public report reads, rate-limit hot keys, and atomic LLM budget reservations. The 10k/day figure is a design target, not a claim of tested production capacity.

## 9. Deployment and operations

- GitHub `main` is the integration branch. GitHub Actions runs lint, typecheck, unit/integration tests, and production build on every push and pull request.
- Vercel deploys preview builds for branches and production from green `main` builds. Do not place production secrets in preview environments.
- Supabase schema changes are SQL migrations committed in the repository; no ad-hoc production-only schema edits.
- Keep `.env.example` current with placeholder variable names only. Required server variables will include `APP_BASE_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `GEMINI_API_KEY`, `RESEND_API_KEY`, `EMAIL_FROM`, and an IP-hash secret.
- Verify a sender domain with Resend before real-recipient email delivery. If no owned domain is available, keep the email flow in provider test mode and record the limitation rather than pretending delivery works.
- Add a health route and deployment smoke test. Keep screenshots, a short demo recording, and actual Lighthouse reports for final submission.

## 10. Five key trade-offs

1. **One Next.js TypeScript application instead of a separate frontend and API:** faster integration and shared types within six days; trade-off is coupling to the Next.js/Vercel runtime.
2. **Supabase Postgres instead of a document database:** relational constraints and transactions suit reports, leads, immutable pricing snapshots, and spend reservations; trade-off is the need to design indexes and keep database access disciplined.
3. **Upstash for distributed rate limits, PostgreSQL for the hard spend cap:** Redis handles high-volume IP counters, while the transactional database owns the financially critical $5 budget gate; trade-off is one additional managed service.
4. **Gemini Flash-Lite for extraction only:** cost-effective structured parsing with a JSON schema; trade-off is a provider dependency, mitigated by a manual fallback and provider adapter boundary.
5. **Static versioned pricing catalogue for the MVP:** reviewed prices are reproducible and every report can retain its snapshot; trade-off is no live automatic price sync, which is deferred in favour of correctness and traceability.
