# ModelCents — Build Log

This is the official six-day engineering journal required by the assignment. Update each entry with actual hours, actual work, actual learning, and actual blockers. Git history will be compared with this log. Never backdate commits or pad hours.

## Day 1 — 2026-12-15
**Hours worked:** Enter the actual total for today before the day closes. Do not estimate or pad.

**Shipped today:** Reviewed the eight-page assignment and mapped its mandatory MVP features, evaluation criteria, and submission deliverables; finalized the product name as **ModelCents**; confirmed the assignment receipt date as 2026-12-15 and calculated the stated deadline as 2026-12-21 at 11:59 PM IST (release date + 6 days); created the public GitHub repository `manas0615/ModelCents`; extracted and reviewed the repository starter pack; verified that all 13 mandatory root-level Markdown deliverable files and the supporting project, product, research, and agent-workflow documents are present; added the repository configuration and empty environment-variable placeholders; normalized Markdown whitespace and line endings; passed `git diff --cached --check`; committed and pushed the foundation documentation to `main` (`ace1f0e`, `d2ac441`, `eb7eb3f`). Began first-pass official provider, model, pricing, and benchmark research; re-opened current official pricing/model pages and found lineup additions and provider-specific cache/Batch constraints; selected and documented the initial stack (Next.js/TypeScript, Supabase Postgres, Upstash, Gemini Flash-Lite paid tier, Resend, Recharts, Vercel, Vitest/Playwright) and the architecture/data-flow boundaries. Established Application Scaffold Package 01 locally: created the Next.js 16 App Router + TypeScript strict-mode + Tailwind CSS v4 + Zod scaffold under `src/` (`layout.tsx`, `page.tsx` minimal landing shell, `globals.css`, `lib/health.ts`, and `api/health/route.ts` generic health endpoint); configured `.nvmrc` (`24`), `package.json`, `package-lock.json`, ESLint 10 flat config, Vitest, and Playwright; added initial scaffold unit/route-handler tests (`tests/unit/health.test.ts`) and Playwright smoke tests (`tests/e2e/smoke.spec.ts`); created `.github/workflows/ci.yml`; updated `README.md`, `TESTS.md`, `docs/project/CI_PLAN.md`, and `docs/project/REQUIREMENTS_TRACEABILITY.md`; and verified `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run test:e2e` locally (remote GitHub Actions CI run pending review, commit, and push to `main`).

**Learned:** Product naming is explicitly part of the assignment; the selected product identity is ModelCents. All six MVP features and the exact root-level deliverable filenames must be tracked. Cost calculations and recommendations must remain deterministic; the required LLM use is plain-English workload extraction. Three real customer conversations are required and must not be fabricated. Provider pricing mechanics differ materially, especially prompt caching, batch processing, and time-dependent rates. The reviewed official DeepSeek API model list currently exposes only two distinct model IDs, so its three-model catalogue requirement remains a documented coverage gap unless another genuinely distinct, currently supported SKU is verified.

**Stuck on:** Domain and trademark clearance remain unresolved. Remote GitHub Actions CI verification awaits review, commit, and push of the scaffold changes to `main`. The provider/model catalogue, complete official pricing/capability matrix, and task-specific model-quality tiers are not yet finalized. The DeepSeek three-model requirement needs an honest, evidence-backed resolution; aliases, thinking modes, and hosted routes must not be misrepresented as additional native DeepSeek SKUs. Three genuine customer conversations still need to be arranged and completed.

**Tomorrow:** Continue official provider catalogue and per-model pricing/capability verification; investigate and document provider coverage exceptions; gather task-specific benchmark evidence without inventing model placements; begin or continue outreach for three real customer conversations; review the selected stack decision against the provider and workload data contracts; confirm the environment-variable contract; and prepare the first implementation package only after the model-quality and deterministic cost-engine contracts are approved.

## Day 2 — 2026-12-16
**Hours worked:** To be completed on this date.
**Shipped today:** Pending.
**Learned:** Pending.
**Stuck on:** Pending.
**Tomorrow:** Pending.

## Day 3 — 2026-12-17
**Hours worked:** To be completed on this date.
**Shipped today:** Pending.
**Learned:** Pending.
**Stuck on:** Pending.
**Tomorrow:** Pending.

## Day 4 — 2026-12-18
**Hours worked:** To be completed on this date.
**Shipped today:** Pending.
**Learned:** Pending.
**Stuck on:** Pending.
**Tomorrow:** Pending.

## Day 5 — 2026-12-19
**Hours worked:** To be completed on this date.
**Shipped today:** Pending.
**Learned:** Pending.
**Stuck on:** Pending.
**Tomorrow:** Pending.

## Day 6 — 2026-12-20
**Hours worked:** To be completed on this date.
**Shipped today:** Pending.
**Learned:** Pending.
**Stuck on:** Pending.
**Tomorrow:** Final verification and submission preparation for 2026-12-21, before 11:59 PM IST.
