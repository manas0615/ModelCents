# ModelCents — Master Execution Roadmap

**Assignment received:** 2026-12-15\
**Development window:** Day 1–Day 6, 2026-12-15 through 2026-12-20\
**Stated submission deadline:** 2026-12-21, 11:59 PM IST (release date + 6 days)\
**Product name:** ModelCents\
**Assignment company:** Meterline (fictional company in the supplied brief)

## 1. Mission

Build a free, publicly deployed LLM workload cost-intelligence web application that gives users a defensible estimate of current spend, quality-compatible alternatives, and potential savings. The product must provide value before asking for an email address. It must be credible enough to be launched as a lead-generation asset by Meterline.

## 2. Non-negotiable acceptance rules

1. All six MVP features in the PRD must work end to end.
2. The six provider groups are OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and at least one hosted open-weight provider. Include flagship, mid-tier, and smallest model categories for each.
3. The natural-language intake is the only required LLM feature. It must use structured output and code-side schema validation, expose inferred values for review, and fall back to manual input on failure.
4. Cost calculations and recommendations must be deterministic.
5. Pricing must trace to official provider sources and checked dates.
6. Quality tiers must be task-specific and evidence-backed.
7. Optimization levers must not be double-counted. The order of application and rationale must be documented.
8. Lead capture must use a real backend and transactional email.
9. LLM and lead endpoints require IP rate limiting and input limits. The LLM key has a hard $5/day spend cap.
10. Public reports must exclude email and company name and generate a dynamic Open Graph preview.
11. Mobile Lighthouse targets: Performance >= 85, Accessibility >= 90, Best Practices >= 90.
12. Required root Markdown filenames and `.github/workflows/ci.yml` must be present and complete at submission.
13. Three genuine 10–15 minute customer conversations must be documented. Fabricated interviews are prohibited.
14. BUILD_LOG must contain six dated entries in the exact supplied format. Git commits must span at least five distinct dates within the six-day development window.
15. Latest main-branch CI must pass lint, type-check, and tests.

## 3. Operating model

Use the following cycle for every implementation package:

**Research → Specification → Antigravity prompt → Agent implementation → Human/code review → Tests → Documentation → Conventional Commit → Acceptance gate.**

ChatGPT is responsible for research synthesis, requirement analysis, architecture reasoning, acceptance criteria, and precise Antigravity prompts. Antigravity agents implement only the scoped package assigned to them. The project owner inspects diffs, runs verification, and approves commits. No one-shot codebase generation.

## 4. Work packages and dependencies

Current Day 1 provider research is recorded in `docs/research/PROVIDER_CATALOGUE_RESEARCH.md`; official pricing references are in `PRICING_SOURCES.md`. Research candidates are not yet frozen as engine data.

### WP-00 — Product identity and initialization
- Confirm `ModelCents` as the product name and document its positioning.
- Keep domain and trademark clearance as open verification items; do not claim legal availability.
- Create the public GitHub repository `modelcents`.
- Initialize documentation, Git conventions, `.gitignore`, and a safe `.env.example` after stack-dependent names are selected.
- Start the dated BUILD_LOG on Day 1.

**Gate:** Public repository exists, identity is documented, and the initial documentation commit is pushed.

### WP-01 — PRD traceability and assumptions
- Map every mandatory product, engineering, entrepreneurial, and submission requirement to an implementation destination and evidence.
- Record reasonable assumptions and unresolved questions. The brief prohibits asking the company questions during the six-day period.

**Gate:** No mandatory PRD line is unmapped in `docs/project/REQUIREMENTS_TRACEABILITY.md`.

### WP-02 — Customer discovery
- Start outreach on Day 1.
- Conduct three real 10–15 minute interviews with people who pay for LLM APIs.
- Capture role, company stage, approximate spend, at least three direct quotes, surprising insight, and resulting product change per interview.

**Gate:** Three genuine interviews are documented; no invented or reconstructed quotes.

### WP-03 — Provider/model/pricing research
- Research current provider model families and model availability for the submission week.
- Include at least three model categories per provider group.
- Record input/output, caching write/read, batch terms, applicability, limitations, official URLs, and checked date.

**Gate:** Every price used by the engine has an official source and checked date. Unsupported features are represented as unsupported/unknown, not guessed.

### WP-04 — Model-quality evidence
- Research public benchmarks, leaderboards, and provider documentation for chat, classification/extraction, summarisation, code generation, RAG/Q&A, and agentic/multi-step workloads.
- Build task-specific tiers and mark engineering judgment separately from sourced evidence.

**Gate:** Every quality placement used in a recommendation is sourced or explicitly labelled as judgment with rationale.

### WP-05 — Architecture and contracts
- Select frontend/backend/deployment stack and justify it.
- Define workload, provider, model, price, cache/batch capability, tier, calculation result, report, and lead schemas.
- Define API request/response contracts, data flow, privacy boundaries, rate limiting, and daily spend enforcement.
- Include scalability changes for 10,000 reports/day.

**Gate:** Architecture and contracts are reviewed before feature implementation.

### WP-06 — Application foundation and workload input
- Create typed application scaffold, lint/type-check/test commands, and CI.
- Implement multi-line workload input and all required fields.
- Validate values and provider/model relationships.
- Persist form state through reloads and recover safely from malformed/old stored state.

**Gate:** User can add/edit/remove workload lines, reload, and recover the valid draft.

### WP-07 — Deterministic pricing and optimization engine
- Implement baseline input/output token costs.
- Implement quality-constrained downgrade and top-three alternatives.
- Implement provider-specific prompt caching and batch calculations.
- Implement assumed easy-request routing split and explain it.
- Implement Meterline's assumed flat 20% committed-capacity discount on eligible spend.
- Implement sequential/cohort-based optimization to prevent overlapping savings being counted twice.
- Return per-lever incremental contributions that reconcile to final optimized cost.

**Gate:** At least five cost-engine tests pass, including a no-double-counting regression; totals reconcile and sources are traceable.

### WP-08 — Plain-English LLM intake
- Implement one server-side LLM adapter for structured workload extraction.
- Validate structure and domain rules in code.
- Mark inferred values; unknowns must be confirmed rather than silently presented as facts.
- Allow review/edit before calculation.
- Add timeout, invalid JSON/schema, unavailable-provider, and exhausted-budget fallbacks to manual mode.
- Document all prompts and output schemas.

**Gate:** Live smoke test works within controlled spend; automated tests use mocks and verify validation/fallback.

### WP-09 — Results and product experience
- Show current monthly spend, optimized monthly spend, and annual savings.
- Show per-line recommendation and one-sentence reason.
- Compare top three eligible alternatives with price, quality tier, and trade-off.
- Chart incremental contributions from downgrade, caching, batch, and routing.
- Apply high-savings (> $1,000/month) Meterline CTA and honest low-savings (< $50/month) / efficient-stack notification state.

**Gate:** UI reflects deterministic engine output for multiple lines, zero-savings, no-compatible-alternative, and high-savings cases.

### WP-10 — Persistence, lead capture, email, and abuse controls
- Store reports and leads in a real backend.
- Keep contact data separate from public report serialization.
- Send transactional email with report link.
- Rate-limit lead and LLM endpoints per IP; enforce input length limits.
- Enforce a concurrency-safe hard $5/day LLM key budget, including conservative reservation/reconciliation on uncertain calls.

**Gate:** Endpoints, persistence, email, rate limit, budget exhaustion, and concurrent reservations are verified.

### WP-11 — Public sharing and social preview
- Generate unique public report URLs.
- Exclude email and company name in server-side public serializer.
- Generate dynamic Open Graph image with savings and Twitter/X card tags.

**Gate:** Public retrieval and social crawler metadata work, and automated privacy tests pass.

### WP-12 — Production QA and submission
- Run unit, integration, and end-to-end tests.
- Verify deployment, secrets, email delivery, report sharing, and AI fallback.
- Reach mobile Lighthouse thresholds.
- Finish all 13 required Markdown files, screenshots, and demo video.
- Verify six BUILD_LOG entries, five distinct commit dates, clean repository, and green latest CI.
- Submit the Google Form before the deadline and confirm submission.

**Gate:** Every requirement in `docs/project/REQUIREMENTS_TRACEABILITY.md` is marked verified with evidence; no mandatory deliverable is missing.

## 5. Day-by-day execution plan

The six dated build-log days are December 15–20. December 21 is reserved as the submission deadline/buffer under the stated release-date-plus-six-days rule.

| Day | Date | Primary outcome | Mandatory parallel work |
|---|---|---|---|
| 1 | 2026-12-15 | Product identity, repository, docs, architecture/research setup | Customer outreach, provider research, first commit |
| 2 | 2026-12-16 | Workload builder, model catalogue, baseline engine | Pricing and benchmark evidence, interview scheduling |
| 3 | 2026-12-17 | Complete optimization engine and results contract | Three real interviews targeted, engine tests, MODEL_TIERS |
| 4 | 2026-12-18 | AI intake, validation, fallback, backend foundation | PROMPTS, lead/storage/security implementation |
| 5 | 2026-12-19 | Results, lead email, public reports, social preview, deployed MVP | Integration tests, CI, initial Lighthouse |
| 6 | 2026-12-20 | Hardening, documentation, demo, final QA | Retrospective, pricing audit, screenshots, commit-day verification |
| Deadline | 2026-12-21 | Submit by 11:59 PM IST | Final live URL and Google Form confirmation only; no planned new features |

This schedule is a plan, not a claim that any work has already shipped. If a dependency slips, defer bonus scope and recover the six mandatory MVP gates first.

## 6. Deferred scope

Only after all six MVP features work end to end: live model spot-check, usage CSV import, price-change alerts, embeddable widget, launch post. A concise launch post may be completed during final packaging if it does not threaten the required deliverables.

## 7. Release blockers

- Any one of the six MVP features missing or broken.
- Unverified/unsourced model prices or unsupported pricing assumptions presented as facts.
- Double-counted lever savings.
- AI calculation of cost/recommendation output.
- No manual fallback.
- Missing $5/day cap or public exposure of secrets.
- Email/company name exposed by public report.
- Missing required file, missing genuine interviews, or fabricated evidence.
- Lighthouse scores below required thresholds.
- No live deployment, no green latest CI, or late submission.
