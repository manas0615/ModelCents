# ModelCents — Stack Decision Record

**Decision date:** 2026-12-15  
**Status:** Selected for the six-day MVP; package versions are pinned when the scaffold is created.  
**Scope:** MVP prototype for the Meterline assignment, not a claim that the services are provisioned or deployed.

## Decision

Use one full-stack **Next.js App Router + React + TypeScript** application, styled with **Tailwind CSS and shadcn/ui primitives**. Use **Zod** for shared runtime schemas; **Supabase PostgreSQL** for reports, leads, immutable pricing snapshots, and atomic LLM budget reservations; **Upstash Redis** for distributed IP/endpoint rate limiting; **Gemini Developer API `gemini-3.5-flash-lite` on the paid tier** for the single required natural-language extraction feature; **Resend** for transactional report email; **Recharts** for the results chart; **Vercel** for hosting; and **Vitest + Playwright + ESLint + TypeScript** for verification, with **GitHub Actions** for CI. Use npm with a committed lockfile.

## Why this stack

- A single Next.js application avoids spending the six-day window maintaining separate frontend and API deployments while still providing server-side Route Handlers and server-rendered public reports.
- TypeScript and Zod keep workload, pricing, cost-result, and API contracts checked at compile time and runtime.
- PostgreSQL supports relational integrity and atomic transactions for the hard $5/day LLM budget gate; Redis is used for distributed request counters, not as the financial source of truth.
- Gemini Flash-Lite is used only to transform plain English into a structured draft. The paid Gemini Developer API tier is selected for the stated data-use posture. Every extracted field is validated by Zod/domain rules and reviewed by the user; manual intake remains functional without the model.
- Resend is a narrow transactional email integration. Real-recipient email remains blocked until a sender domain is verified; provider test mode may be used before then.
- Version-controlled price and capability data make report calculations reproducible. Automatic price scraping is intentionally out of scope.

## Required environment variables

The `.env.example` file lists names only. Actual credentials belong in local ignored `.env.local` and the deployment provider's secret store. Never commit values.

- `APP_BASE_URL`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (server only; privileged and must never reach the browser)
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `GEMINI_API_KEY`
- `RESEND_API_KEY`
- `EMAIL_FROM`
- `IP_HASH_SECRET`

## Hard $5/day LLM budget rule

The server must atomically reserve worst-case spend before every generation request. Enforce the 8 KiB user-input limit and 2,048-token output cap before reservation. Compute a conservative prompt-token upper bound from the exact static prompt/schema plus the bounded user text (use a one-token-per-input-byte upper bound for the user text unless a stricter model-token counter is used), price it using the active paid-tier rate card, include a 2× safety factor, and reserve in one transaction against the Asia/Kolkata daily budget row. Reconcile against provider usage metadata after success. If usage is unavailable after timeout, retain the full reservation for that day. Reject a request when `settled + reserved + new reservation` would exceed USD 5.00; manual input must still work.

## Explicit constraints and blockers

1. Confirm the exact current Next.js/React/Node package versions when scaffolding; commit `package-lock.json` and pin runtime version.
2. Provision Supabase and Upstash accounts, configure deployment secrets, and test atomic concurrency before enabling public traffic.
3. Verify a sender domain with Resend before asserting real-recipient email delivery. If no domain is available, demonstrate with provider test mode and disclose the limitation.
4. Use a Vercel Hobby deployment only for personal/non-commercial assignment testing; review plan terms and upgrade before commercial use or usage beyond its limits.
5. Keep provider/model catalogue, price data, benchmark evidence, and deterministic cost-engine contracts ahead of UI implementation.

## Official references reviewed on 2026-12-15

- Next.js App Router: <https://nextjs.org/docs/app>
- Next.js Route Handlers: <https://nextjs.org/docs/app/building-your-application/routing/route-handlers>
- Supabase pricing: <https://supabase.com/pricing>
- Supabase Row Level Security: <https://supabase.com/docs/guides/database/postgres/row-level-security>
- Upstash pricing: <https://upstash.com/pricing/redis>
- Gemini Developer API pricing: <https://aistudio.google.com/docs/pricing>
- Gemini Flash-Lite structured output: <https://ai.google.dev/gemini-api/docs/structured-output>
- Resend pricing: <https://resend.com/pricing>
- Vercel plans: <https://vercel.com/pricing>

These are discovery/reference links. Recheck current plan quotas, terms, and package versions before provisioning or deployment.
