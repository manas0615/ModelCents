# ModelCents — Research Log

Every material research claim used in the application must be traceable here or in the relevant dedicated source file. Record the retrieval/check date, source type, exact claim supported, limitations, and where the result is used. Do not copy unsourced values into application data.

## Research status (updated 2026-12-15)

| Workstream | Required coverage | Output file | Status |
|---|---|---|---|
| Provider/model catalogue | Six serving-provider groups; >=3 candidate categories where genuinely available | `docs/research/PROVIDER_CATALOGUE_RESEARCH.md` + model data | Pass 2 checked current candidate lineups for six service groups. Five groups have >=3 candidates; native DeepSeek API currently documents only two distinct model IDs. Coverage exception recorded. |
| Official pricing | Input/output, cache read/write/storage, Batch terms, constraints, effective dates | `PRICING_SOURCES.md` | First-pass prices re-opened against official provider pages on 2026-12-15. Some mechanics remain unresolved at exact model level (especially Together Batch and cache+Batch stacking outside Anthropic). Final freeze/recheck pending. |
| Model quality | Six task types; task-matched public benchmarks/leaderboards/provider docs | `MODEL_TIERS.md` | Evidence-source map prepared; exact model/version score matrix not yet populated. All candidates remain Unclassified until reviewed. |
| Technical architecture | Stack, database, email, deployment, rate limiting, spend guard | `ARCHITECTURE.md`, `docs/project/STACK_DECISION.md` | Initial MVP stack selected and documented on 2026-12-15. Provisioning, package pins, and implementation validation remain pending. |
| Competitor landscape | Direct and adjacent products, differentiation | `GTM.md` notes | Not started. |
| Customer discovery | Three genuine 10–15 minute conversations | `CUSTOMER_CONVERSATIONS.md` | No interviews recorded yet. Outreach needs to start immediately; do not fabricate notes or quotes. |
| Domain/trademark | Domain status/history, India and relevant international trademark search | `docs/product/BRAND_GUIDELINES.md` | Pending authoritative checks. |

## Source entry template

### [RESEARCH-ID] — [Topic]
- **Checked on:** YYYY-MM-DD
- **Source:** [Official provider / benchmark / leaderboard / regulator / first-party product page]
- **URL:** [Exact URL]
- **Claim supported:** [Precise claim and units]
- **Limitations:** [Plan, region, model, token/cache constraints, publication date, methodology]
- **Used in:** [Data file, engine function, document, or decision]
- **Reviewer status:** Not checked / Verified / Rejected / Needs recheck

## Research findings — 2026-12-15

### RF-001 — Candidate model catalogue and initial rate card
- **Source files:** `docs/research/PROVIDER_CATALOGUE_RESEARCH.md`, `PRICING_SOURCES.md`
- **Sources:** Official OpenAI, Anthropic, Gemini Developer API, Mistral, DeepSeek, and Together AI model/pricing documentation.
- **Claim:** The six service groups can be represented as five first-party/closed provider groups plus one hosted open-weight serving provider, with candidate lineup options. Five groups have at least three current candidates in the reviewed public material. The native DeepSeek API currently shows two distinct model IDs.
- **Limitations:** Candidate categories are not quality tiers. The Together Batch pricing view needs exact per-model verification. Some cache+Batch interactions remain undocumented. Some extra Ministral endpoints need confirmation. Recheck price and lifecycle at freeze.
- **Reviewer status:** Official pages re-opened; second-pass catalogue written; final implementation freeze pending.

### RF-002 — Native DeepSeek API catalogue coverage exception
- **Source:** Official DeepSeek `/models` documentation and pricing page.
- **URLs:** https://api-docs.deepseek.com/api/list-models/ and https://api-docs.deepseek.com/quick_start/pricing/
- **Claim:** The reviewed current public API sources expose `deepseek-flash` and `deepseek-v4-pro`. Flash is served by V4.1-Flash-1214. Legacy aliases route to Flash pricing and are retired; thinking modes are request options, not additional model SKUs.
- **Limitations:** The actual account's authorised `/models` endpoint can be checked before freeze, but no API key should be stored in repository artifacts or shared in chat.
- **Used in:** Provider catalogue, workload model selector, known limitations.
- **Reviewer status:** Verified against official docs on 2026-12-15; exception remains open.

### RF-003 — Batch/caching differences by provider
- **Sources:** Official OpenAI, Anthropic, Gemini, Mistral, DeepSeek, and Together pricing/API pages; see `docs/research/RESEARCH_REVIEW_NOTES.md`.
- **Claim:** There is no safe universal Batch or caching multiplier across all providers. Anthropic explicitly confirms cache+Batch stacking; Google publishes per-model Batch/cache rows and upcoming cache effective-date changes; Mistral says Batch gives 50% discount but cache stacking is not yet explicitly approved; DeepSeek uses time-window prices and no native Batch discount was found; Together's exact model-to-Batch rows are unresolved in this review.
- **Limitations:** A provider-level statement does not imply every model supports every feature. Store actual rates and applicability conditions, not a global boolean or generic percentage.
- **Used in:** Pricing schema, optimization engine and no-double-counting tests.
- **Reviewer status:** Verified as a provider-specific constraint summary; per-model row checks remain before freeze.

### RF-004 — Benchmark sources and tiering policy
- **Source files:** `docs/research/BENCHMARK_RESEARCH.md`, `MODEL_TIERS.md`.
- **Claim:** Six task classes require different evidence. RAG pipeline scores and agent-harness results are not pure base-model scores. MTEB embedding results do not establish generative extraction quality.
- **Limitations:** Exact model/version scores have not yet been collected and compared. No placements have been approved.
- **Used in:** Model recommendation eligibility and evidence labels.
- **Reviewer status:** Methodology established; model placements pending.
