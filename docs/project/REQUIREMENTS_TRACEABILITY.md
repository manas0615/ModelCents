# ModelCents — Requirements Traceability Matrix

This matrix is derived from the supplied eight-page Web Development Intern Assignment. The assignment PDF remains authoritative if this planning document conflicts with it.

**Status vocabulary:** `Not started` · `In progress` · `Implemented` · `Verified` · `Blocked`.

No item is marked Verified until evidence (test output, deployed behavior, source URL, screenshot, or repository file) exists.

## A. MVP requirements

| ID | PRD requirement | Planned implementation area | Acceptance evidence | Status |
|---|---|---|---|---|
| MVP-01 | Workload input supports OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and one hosted open-weight provider | Provider/model catalogue and workload builder | Catalogue audit with >=6 provider groups | Not started |
| MVP-02 | Each provider includes flagship, mid-tier, and smallest model categories | Model catalogue | >=3 justified model entries/categories per provider | Not started |
| MVP-03 | A workload contains multiple independent lines | Workload builder | Add/edit/remove multi-line UI test | Not started |
| MVP-04 | Each line captures provider and current model | Workload schema/UI | Validation test | Not started |
| MVP-05 | Each line captures monthly request volume | Workload schema/UI | Validation and persistence tests | Not started |
| MVP-06 | Each line captures average input/output tokens per request | Workload schema/UI | Validation and cost calculation tests | Not started |
| MVP-07 | Each line captures one of six specified task types | Workload schema/UI | Enum validation test | Not started |
| MVP-08 | Each line captures one of three quality requirements | Workload schema/UI | Enum and recommendation eligibility tests | Not started |
| MVP-09 | Each line captures repeated-prefix input share | Workload schema/UI | Percentage validation and cache tests | Not started |
| MVP-10 | Each line captures share of requests that can wait up to 24 hours | Workload schema/UI | Percentage validation and batch tests | Not started |
| MVP-11 | Form state persists across page reloads | Draft persistence service | Reload/restore test | Not started |
| MVP-12 | User can describe workload in plain English | AI intake UI/API | Manual and live smoke tests | Not started |
| MVP-13 | LLM turns description into structured workload lines | Server-side extraction adapter | Valid extraction fixture and live smoke test | Not started |
| MVP-14 | Structured/JSON output is validated against a code schema | Schema/domain validation | Valid and invalid output tests | Not started |
| MVP-15 | Extracted data is shown for user review/edit before cost calculation | Intake review UI | End-to-end review-before-calculate test | Not started |
| MVP-16 | Inferred values are visibly marked | Intake review UI | UI test/manual evidence | Not started |
| MVP-17 | LLM failure, timeout, or invalid response falls back to manual form with clear message | Intake failure states | Mocked failure/timeout/invalid schema tests | Not started |
| MVP-18 | Product remains usable with AI turned off | Manual intake + deterministic engine | AI-disabled end-to-end test | Not started |
| MVP-19 | Full prompts are documented in PROMPTS.md | PROMPTS.md | File audit | Not started |
| MVP-20 | Current monthly cost from published per-token prices | Cost engine | Known-answer arithmetic tests and price source | Not started |
| MVP-21 | Cheapest quality-compatible model downgrade per task | Recommendation engine | Eligibility and ordering tests + MODEL_TIERS.md | Not started |
| MVP-22 | Prompt caching savings use real provider cache pricing | Cost engine/capability data | Provider-specific calculation tests and source links | Not started |
| MVP-23 | Batch savings apply only to eligible 24-hour traffic and real provider terms | Cost engine/capability data | Eligibility and calculation tests and source links | Not started |
| MVP-24 | Routing estimates savings for easy-request share; split and rationale are stated | Routing engine | Routing tests and documented assumption | Not started |
| MVP-25 | Committed capacity models flat 20% off list price and clearly states assumption | Cost engine/results copy | Calculation test and user-visible assumption | Not started |
| MVP-26 | Optimization levers do not double-count; order and rationale documented | Optimization pipeline | Interaction regression test and ARCHITECTURE.md explanation | Not started |
| MVP-27 | Model quality tiers are grouped per task type with public evidence | MODEL_TIERS.md | Source audit | Not started |
| MVP-28 | Every engine price maps to an official URL in PRICING_SOURCES.md | Pricing catalogue/docs | Automated/manual source-to-data audit | Not started |
| MVP-29 | Results headline shows current monthly spend, optimized monthly spend, annual savings | Results UI | UI fixture/end-to-end test | Not started |
| MVP-30 | Per-line breakdown shows current model/cost, recommendation, savings, one-sentence reason | Results UI | Multi-line results test | Not started |
| MVP-31 | Top three options show price, quality tier, trade-off | Results UI | Recommendation output/UI test | Not started |
| MVP-32 | Chart shows downgrade, caching, batch, routing contributions | Results UI/chart | Contributions reconcile to total savings | Not started |
| MVP-33 | Savings > $1,000/month prominently surfaces Meterline | Results CTA logic | Threshold boundary tests | Not started |
| MVP-34 | Savings < $50/month or efficient workload is honest and offers price-drop signup | Results CTA logic | Threshold and efficient-stack tests | Not started |
| MVP-35 | Lead form captures email and optional company, role, monthly-spend band | Lead form/API | Validation tests | Not started |
| MVP-36 | Leads/reports are stored in a real backend | Persistence layer | Integration test and production DB verification | Not started |
| MVP-37 | Transactional email sends a report link | Email service | Provider sandbox/test delivery evidence | Not started |
| MVP-38 | Lead and LLM endpoints rate-limit by IP | API middleware | Rate-limit tests | Not started |
| MVP-39 | LLM and lead inputs have maximum length | API validation | Boundary tests | Not started |
| MVP-40 | LLM key hard daily spend cap is <= $5 and cap behavior is documented | Spend ledger/LLM gateway | Exhaustion and concurrent-reservation tests | Not started |
| MVP-41 | Each report receives unique public URL | Report service | Unique ID and retrieval tests | Not started |
| MVP-42 | Public report strips email/company name but shows models, volumes, savings | Public serializer | Privacy regression test | Not started |
| MVP-43 | Dynamic Open Graph image shows savings and Twitter/X card metadata exists | Metadata/image route | Social crawler/metadata verification | Not started |

## B. Product, engineering, and quality constraints

| ID | Requirement | Planned implementation area | Acceptance evidence | Status |
|---|---|---|---|---|
| ENG-01 | Choose an allowed frontend framework and justify it | ARCHITECTURE.md | Documented trade-off | Implemented |
| ENG-02 | TypeScript strongly preferred; explain any JavaScript choice | Stack/configuration | Type-check passes | Implemented |
| ENG-03 | No website builder or prebuilt dashboard template | UI implementation | Code/design review | Not started |
| ENG-04 | Mobile Lighthouse Performance >=85 | Frontend/deployment | Saved Lighthouse report from deployed URL | Not started |
| ENG-05 | Mobile Lighthouse Accessibility >=90 | Frontend/deployment | Saved Lighthouse report plus manual audit | Not started |
| ENG-06 | Mobile Lighthouse Best Practices >=90 | Frontend/deployment | Saved Lighthouse report | Not started |
| ENG-07 | No secrets in repository or client bundle | Environment/server API | Secret scan and client bundle inspection | In progress |
| ENG-08 | All LLM calls go through server/serverless function | LLM gateway | Network/code review | Not started |
| ENG-09 | Public GitHub repository includes all required root files | Repository | File inventory audit | Not started |
| ENG-10 | Live deployed URL is reachable | Deployment | External production smoke test | Not started |
| ENG-11 | GitHub CI runs lint, type-check, tests on push to main | .github/workflows/ci.yml | Green latest run | In progress |
| ENG-12 | At least 8 automated tests, including >=5 cost engine and >=2 LLM output validation | Tests | TESTS.md and passing output | Not started |
| ENG-13 | Commits on >=5 distinct calendar days in six-day window | Git history | Required git log command | Not started |
| ENG-14 | Conventional and meaningful commit messages | Git history | Commit log audit | Not started |

## C. Required deliverables

| ID | Required file | Exact completion criteria | Status |
|---|---|---|---|
| DOC-01 | README.md | 2–3 sentence overview, 3+ screenshots and demo link, install/run/deploy/env vars, five Decisions trade-offs, deployed URL | In progress |
| DOC-02 | ARCHITECTURE.md | System diagram, intake-to-report data flow, stack rationale, bounded cost/latency, 10k reports/day changes | Not started |
| DOC-03 | BUILD_LOG.md | One exact-format entry for each of six days; actual hours and honest entries | In progress |
| DOC-04 | RETRO.md | Five questions, each 150–400 words, grounded in actual experience | Not started |
| DOC-05 | TESTS.md | Every automated test, file, coverage, run command; minimum distribution above | In progress |
| DOC-06 | .github/workflows/ci.yml | Lint, type-check, tests on every push to main | In progress |
| DOC-07 | PRICING_SOURCES.md | Every engine price, official URL, checked date; separate cache details | Not started |
| DOC-08 | MODEL_TIERS.md | Task-specific quality tiers, source per placement, judgment notes | Not started |
| DOC-09 | PROMPTS.md | Full prompts/output schema, rationale, failed approaches | Not started |
| DOC-10 | GTM.md | 300–700 words; exact user, moment/search, communities, first 100 users in 30 days, Meterline-only channel, week-1 numbers | Not started |
| DOC-11 | UNIT_ECONOMICS.md | 300–700 words; customer value/margin/contract assumptions, CAC, funnel, $1M ARR in 18 months math | Not started |
| DOC-12 | CUSTOMER_CONVERSATIONS.md | Three genuine interviews, 150–300 words each, required metadata and >=3 direct quotes each | Not started |
| DOC-13 | LANDING_COPY.md | Headline <=10 words, subheadline <=25 words, CTA, mocked social proof labelled, five FAQs including privacy and accuracy | Not started |
| DOC-14 | METRICS.md | 200–500 words; North Star, three input metrics, instrumentation, change-direction threshold; not DAU | Not started |

## D. Entrepreneurial and research requirements

| ID | Requirement | Acceptance evidence | Status |
|---|---|---|---|
| BIZ-01 | Three real people who pay for LLM APIs interviewed for 10–15 minutes | Interview records/notes | Not started |
| BIZ-02 | Target user is a specific job title at a company stage | GTM.md | Not started |
| BIZ-03 | Concrete organic path to first 100 users in 30 days | GTM.md | Not started |
| BIZ-04 | One distribution channel only Meterline can use | GTM.md | Not started |
| BIZ-05 | Customer value, CAC, funnel, and ARR math are internally consistent | UNIT_ECONOMICS.md | Not started |
| BIZ-06 | Product-appropriate North Star for occasional-use lead-generation tool | METRICS.md | Not started |
| BIZ-07 | Landing copy includes all required elements | LANDING_COPY.md and app | Not started |
| BIZ-08 | Five actual engineering trade-offs documented | README.md Decisions section | Not started |
| BIZ-09 | Honest AI coding-tool disclosure and examples | RETRO.md | Not started |
| BIZ-10 | Actual decision reversal and prompt evolution documented | RETRO.md | Not started |

## E. Bonus scope — strictly after MVP

| ID | Optional feature | Priority after MVP | Status |
|---|---|---|---|
| BONUS-01 | Live current-vs-recommended model spot-check with tight cap | Low | Deferred |
| BONUS-02 | OpenAI/Anthropic usage CSV import | Medium | Deferred |
| BONUS-03 | Price-change alerts and report recalculation | Medium | Deferred |
| BONUS-04 | Embeddable script widget | Low | Deferred |
| BONUS-05 | Launch blog post or X thread | Low/medium | Deferred |

## F. Evidence register

Update this section as implementation progresses.

| Requirement IDs | Evidence link/path | Date verified | Verifier | Notes |
|---|---|---|---|---|
| ENG-01, ENG-02 | `ARCHITECTURE.md`, `docs/project/STACK_DECISION.md`, `tsconfig.json`, `src/` | 2026-12-15 | Local scaffold check | Next.js 16 App Router + TypeScript strict mode implemented; `npm run typecheck` and `npm run build` passed locally. |
| ENG-07 | `.env.example`, `src/app/api/health/route.ts` | 2026-12-15 | Local scaffold check | Generic `/api/health` returns `{ status, service }` only; full repo secret scan and client-bundle audit remain pending. |
| ENG-11, DOC-06 | `.github/workflows/ci.yml`, `docs/project/CI_PLAN.md` | 2026-12-15 | Local scaffold check | CI workflow created and commands verified locally; remote GitHub Actions run pending push to `main`. |
| DOC-01, DOC-05 | `README.md`, `TESTS.md`, `tests/unit/health.test.ts`, `tests/e2e/smoke.spec.ts` | 2026-12-15 | Local scaffold check | Scaffold docs and 4 scaffold tests (`S-001`–`S-004`) documented and passing; screenshots, demo, deployment URL, cost-engine tests, and LLM validation tests remain pending. |
