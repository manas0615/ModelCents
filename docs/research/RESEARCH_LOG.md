# ModelCents — Research Log

Every material research claim used in the application must be traceable here or in the relevant dedicated source file. Record the retrieval/check date, source type, exact claim supported, limitations, and where the result is used. Do not copy unsourced values into application data.

## Research status

| Workstream | Required coverage | Output file | Status |
|---|---|---|---|
| Provider/model catalogue | Six provider groups; >=3 model categories per group; current for submission week | docs/research/PROVIDER_CATALOGUE_RESEARCH.md + model data | In progress: candidate list drafted; DeepSeek has only two official API model IDs in current docs |
| Official pricing | Input/output, cache write/read, batch terms, applicability | PRICING_SOURCES.md | In progress: first official pricing snapshot recorded 2026-12-15; final catalogue freeze/recheck pending |
| Model quality | Six task types; public benchmarks/leaderboards/provider docs | MODEL_TIERS.md | Not started |
| Technical architecture | Stack, database, email, deployment, rate limiting, spend guard | ARCHITECTURE.md | Not started |
| Competitor landscape | Direct and adjacent products, differentiation | GTM.md notes | Not started |
| Customer discovery | Three genuine 10–15 minute conversations | CUSTOMER_CONVERSATIONS.md | Outreach must begin; no interviews recorded yet |
| Domain/trademark | Domain status/history, India and relevant international trademark search | docs/product/BRAND_GUIDELINES.md | Pending authoritative checks |

## Source entry template

### [RESEARCH-ID] — [Topic]
- **Checked on:** YYYY-MM-DD
- **Source:** [Official provider / benchmark / leaderboard / regulator / first-party product page]
- **URL:** [Exact URL]
- **Claim supported:** [Precise claim and units]
- **Limitations:** [Plan, region, model, token/cache constraints, publication date, methodology]
- **Used in:** [Data file, engine function, document, or decision]
- **Reviewer status:** Not checked / Verified / Rejected / Needs recheck

## Research findings — first pass (2026-12-15)

### RF-001 — Provider/model candidates and initial rates
- **Source file:** `docs/research/PROVIDER_CATALOGUE_RESEARCH.md`
- **Pricing source file:** `PRICING_SOURCES.md`
- **Claim:** Candidate models and public token rates have been transcribed from official OpenAI, Anthropic, Google, Mistral, DeepSeek, and Together AI pages.
- **Limitations:** This is a candidate snapshot, not the final catalogue; recheck lifecycle and pricing immediately before production data freeze and final submission. Model quality tiers are not yet assigned.
- **Reviewer status:** In progress; second-person review and final recheck pending.

### RF-002 — DeepSeek has a two-model API catalogue in current docs
- **Checked on:** 2026-12-15
- **Source:** Official DeepSeek API `/models` documentation and Responses API schema.
- **URLs:** <https://api-docs.deepseek.com/api/list-models/> and <https://api-docs.deepseek.com/api/create-response/>
- **Claim supported:** The documented model-list example and request schema name `deepseek-flash` and `deepseek-v4-pro`. The update log says Flash was refreshed to V4.1-Flash-1214 on 2026-12-14. Thinking effort settings and retired aliases are not separate SKUs.
- **Limitations:** The live account endpoint should be rechecked with an authorised key before catalogue freeze; do not expose the key in research artifacts.
- **Used in:** `docs/research/PROVIDER_CATALOGUE_RESEARCH.md`, `PRICING_SOURCES.md`, `docs/project/ASSUMPTIONS.md`, traceability matrix.
- **Reviewer status:** Verified from official docs; live authenticated endpoint check pending.

### RF-003 — Provider-specific pricing mechanics differ
- **Checked on:** 2026-12-15
- **Sources:** Official provider pricing and optimization documentation linked in `PRICING_SOURCES.md`.
- **Claim supported:** Anthropic explicitly documents cache + Batch stacking; Mistral documents a 50% Batch discount; Google publishes model-specific Batch rows and future effective-date changes; DeepSeek has UTC peak/off-peak prices; Together exposes model-specific Batch rates.
- **Limitations:** Combined pricing must be checked for the exact selected model and serving tier. Do not generalize capability from one model to all models under the same publisher.
- **Used in:** `PRICING_SOURCES.md`, `docs/project/ASSUMPTIONS.md`, forthcoming architecture/cost-engine spec.
- **Reviewer status:** Verified from official public documentation; model-by-model implementation mapping pending.

### RF-004 — Open-weight hosted provider candidates
- **Checked on:** 2026-12-15
- **Source:** Together AI model/pricing pages linked in `docs/research/PROVIDER_CATALOGUE_RESEARCH.md` and `PRICING_SOURCES.md`.
- **Claim supported:** Together's public pages expose candidate models and serving prices for Muse Spark Open, GLM-5.3-Flash, and Qwen3.5 9B.
- **Limitations:** Original publisher licence/weight availability must be confirmed before final UI claims; batch prices are model-specific.
- **Used in:** provider catalogue research and provider/publisher schema design.
- **Reviewer status:** Candidate only; open-weight licence checks pending.

No benchmark-derived task quality placements or customer interview findings are recorded yet. Those require separate evidence and/or actual conversations.

### RF-005 — Task-specific benchmark-source map
- **Checked on:** 2026-12-15
- **Source types:** Official benchmark/leaderboard datasets, benchmark papers, benchmark-maintainer repositories, and evaluation framework documentation.
- **URLs:** See `docs/research/BENCHMARK_RESEARCH.md` for the complete source register.
- **Claim supported:** The six PRD task types require different evidence. Sources identified include LMArena for human preference, CLINC150/MTEB for classification-related evidence, SummEval/LongBench/GovReport for summarization, SWE-bench Verified and WebDev Arena for code, CRAG/RAGAS for RAG, and BFCL V4/Agent Arena for tool-use and agentic work.
- **Limitations:** These benchmarks measure different constructs and scopes. Some results are harness-dependent or pipeline-level, MTEB is an embedding benchmark, and older datasets do not provide current exact-model rankings. No final model-to-tier placements have been approved.
- **Used in:** `docs/research/BENCHMARK_RESEARCH.md`, `MODEL_TIERS.md`.
- **Reviewer status:** Source map drafted; exact candidate-level score extraction and placement review pending.
