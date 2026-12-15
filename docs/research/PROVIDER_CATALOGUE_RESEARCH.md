# ModelCents — Provider Catalogue Research (Pass 1)

> **Research status: first-pass working notes (2026-12-15).** Recheck the exact model ID, current availability, price row, effective date, provider capability, and source URL before importing any entry into production data or using it in a recommendation. A source link is not a substitute for row-level verification. Unverified candidates must remain excluded or explicitly marked pending.

- **Research snapshot:** 2026-12-15
- **Currency and units:** USD per 1 million tokens (MTok), unless stated otherwise.
- **Purpose:** Identify current candidate model offerings and their official published economics before freezing implementation data.
- **Status:** Research candidates; not yet final production catalogue. Recheck all entries against provider docs on the final research date before submission.

## 1. Key conclusions

1. Five named API providers plus one hosted open-weight serving provider can be populated with current candidate models.
2. OpenAI, Anthropic, Google, Mistral, and Together AI each have at least three current candidate model entries in their official catalogues/pricing pages.
3. DeepSeek's official `/models` documentation example lists two distinct current API model IDs: `deepseek-flash` and `deepseek-v4-pro`. The request/response docs also list those two values. Thinking effort levels and retired aliases are not distinct model SKUs. Do not invent a third model to make the table look complete. This is an explicit PRD-coverage exception to disclose.
4. Keep `publisher` separate from `servingProvider`: Together AI hosts models from multiple publishers. A model published by Meta, Z.ai, or Qwen but served through Together is billed using Together's rate card, not the publisher's direct API price.
5. Provider price mechanics are not uniform. DeepSeek varies by UTC peak/off-peak period; Anthropic documents cache-plus-batch stacking; Google exposes standard and Batch tables plus effective-date changes; Mistral documents a 50% Batch discount; Together exposes model-specific serverless and Batch price tables.
6. Model-cost estimates are only as good as the catalogue's price effective dates and capability metadata. The app must not treat an unlisted cache/batch price as zero or infer that an optimization is supported.

## 2. Candidate catalogue

“Flagship / mid / smallest” below are provisional catalogue categories for user-facing coverage. They are **not** the final `MODEL_TIERS.md` quality judgments. Task-specific suitability must be separately researched using benchmark/leaderboard/provider evidence.

| Serving provider | Provisional category | Model display name | API/model ID or serving endpoint | Input $/MTok | Output $/MTok | Cached input $/MTok | Research note |
|---|---|---|---|---:|---:|---:|---|
| OpenAI | Flagship | GPT-6.3 Astra | `gpt-6.3-astra` | 8.00 | 40.00 | 0.40 | Official flagship; cache writes have duration-specific rates. |
| OpenAI | Mid | GPT-6.2 Sol | `gpt-6.2-sol` | 2.00 | 10.00 | 0.10 | Official everyday/workhorse model. |
| OpenAI | Smallest | GPT-6 Luna | `gpt-6-luna` | 0.10 | 0.50 | 0.01 | Official high-volume/efficient model. |
| Anthropic | Flagship | Claude Fable 5.2 | `claude-fable-5-2` | 8.00 | 40.00 | 0.20 | Demanding reasoning and long-horizon agentic work. |
| Anthropic | Mid | Claude Sonnet 5.5 | `claude-sonnet-5-5` | 2.00 | 10.00 | 0.10 | Speed/intelligence balance. |
| Anthropic | Smallest | Claude Haiku 5.5 | `claude-haiku-5-5` | 0.10* | 0.50* | 0.01* | High-volume/latency-sensitive; *base/cache pricing rises for prompts >100k tokens (see pricing source).* |
| Google Gemini | Flagship | Gemini 4 Carbon | `gemini-4-carbon` | 4.00 | 20.00 | 0.20 | Complex reasoning; implicit caching only as of snapshot. |
| Google Gemini | Mid | Gemini 4 Hydrogen | `gemini-4-hydrogen` | 1.50 | 7.50 | 0.075 | Everyday coding/agentic workflows; implicit caching only as of snapshot. |
| Google Gemini | Smallest | Gemini 3.5 Flash-Lite | `gemini-3.5-flash-lite` | 0.30 | 2.50 | 0.03 | Cost-efficient high-volume/simple data processing; context cache also has storage price. |
| Mistral | Flagship | Mistral Large 4 | `mistral-large-4-0` (alias `mistral-large`) | 0.70 | 2.10 | 0.07 | GA; 1M context; cached rate explicitly listed. |
| Mistral | Mid | Mistral Small 4 | `mistral-small-4-0-26-03` (aliases include `mistral-small-latest`) | 0.15 | 0.60 | Not listed | Do not assume caching rate; price page shows “-”. |
| Mistral | Smallest | Ministral 3 (3B) | `ministral-3-3b-25-12` (alias `ministral-3b-latest`) | 0.10 | 0.10 | Not listed | Price page shows “-” for cached input. |
| DeepSeek | Flagship candidate | DeepSeek V4-Pro | `deepseek-v4-pro` | 0.66–1.32 | 1.98–3.96 | 0.022–0.044 | Peak/off-peak price ranges; peak hours defined by DeepSeek. |
| DeepSeek | Small/efficient candidate | DeepSeek V4.1 Flash | `deepseek-flash` | 0.15–0.30 | 0.60–1.20 | 0.003–0.006 | Version deployed as V4.1-Flash-1214 as of 2026-12-14 changelog. |
| Together AI (hosted) | Flagship candidate | Muse Spark Open 816B A42B | `meta-models/Muse-Spark-Open-816B-A42B` | 1.25 | 4.25 | 0.15 | Model page identifies Meta as publisher; served on Together. Verify open-weight license before final inclusion. |
| Together AI (hosted) | Mid candidate | GLM-5.3-Flash | `zai-org/GLM-5.3-Flash` | 0.15 | 0.50 | 0.03 | Model page identifies Z.ai as publisher; hosted through Together. |
| Together AI (hosted) | Smallest candidate | Qwen3.5 9B | `Qwen/Qwen3.5-9B` | 0.17 | 0.25 | Not listed | Model page identifies Qwen as publisher; hosted on Together. Verify model licence/open-weight source before final inclusion. |

*Haiku 5.5 standard pricing for prompts up to 100,000 tokens is $0.10 input / $0.50 output; prompts over 100,000 tokens use $0.50 / $2.50. Cached reads/writes also have the prompt-length rule described in `PRICING_SOURCES.md`.*

## 3. Provider-specific notes and constraints

### OpenAI

- Official model catalogue recommends GPT-6.3 Astra for hardest work, GPT-6.2 Sol as a balanced everyday model, and GPT-6 Luna for cost-sensitive/high-volume workloads.
- Standard cache read/write prices are model-specific and duration-specific.
- Batch pricing is separately published; do not model the 2-hour/8-hour background processing discount as the same thing as the 24-hour Batch API.
- Pricing page currently exposes standard and Batch rates for the candidate models. Preserve cache prices for each processing tier where listed.

### Anthropic

- Fable 5.2 is described for demanding reasoning/long-horizon agents; Sonnet 5.5 for a speed/intelligence balance; Haiku 5.5 for high-volume latency-sensitive tasks including classification/extraction/routing.
- Haiku pricing changes at the 100k input-prompt threshold. Apply the threshold per request, not to monthly aggregate tokens.
- Prompt caching has 5-minute and 1-hour write options; hit price is model-specific.
- Anthropic explicitly states that Batch API and prompt-caching discounts can be combined. Model the exact pricing multipliers rather than simply adding independent savings percentages.

### Google Gemini

- Carbon is the most capable reasoning model; Neon offers frontier-level intelligence with fast completion; Hydrogen is positioned for everyday coding/agentic workflows; Flash-Lite is cost-efficient for high-volume tasks.
- Gemini 4 Carbon/Neon/Hydrogen expose implicit caching only in the current rate card; do not represent it as explicit user-controlled cache creation.
- The pricing page states that on **2027-01-12** Gemini 4 cache-write pricing and default TTL/read discount change. This occurs after the assignment due date, but the pricing record should still store effective dates for forward correctness.
- Gemini 3.8 Flash has a documented price change on **2027-01-01**. It is not one of the three initial selected models, but the catalogue refresh process must handle it if later added.
- Google publishes separate Batch tables, including model-specific input/output/cache rates. Use the batch-specific rate rows where available; do not use a universal 50% multiplier without checking the model row.

### Mistral

- Mistral's official pricing page lists Large 4, Small 4, and Ministral 3 sizes with model-specific cached-input rates (a dash means no cached input price is listed for that model on the page).
- Batch processing is available for all models, with a stated 50% discount; default job timeout is 24 hours and can be configured. Batch and cache stacking was not explicitly confirmed in the sources reviewed, so the conservative combined-scenario rule is not to stack until an official combined rate or statement is found.

### DeepSeek

- `/models` documentation example and Responses API schema expose only `deepseek-flash` and `deepseek-v4-pro`.
- Thinking effort (`low`, `high`, `max`) is a request setting on those models, not a different model SKU. Legacy aliases `deepseek-v4-flash` and `deepseek-v4-flash-vision-exp` are retired and routed to Flash; do not count them as separate current models.
- Flash is updated to V4.1-Flash-1214 as of the 2026-12-14 changelog; API name and pricing remain unchanged.
- Input cache-hit prices and cache-miss prices differ by UTC peak/off-peak window. Peak hours are 01:00–04:00 and 06:00–10:00 UTC, Monday–Friday, excluding Chinese public holidays; all other periods are off-peak.
- The workload PRD does not ask for peak-hour traffic share. Proposed handling: add an optional peak-traffic share for DeepSeek workloads; if omitted, show a transparent off-peak/peak estimate range rather than invent a distribution. This is an open design decision.

### Together AI hosted open-weight candidates

- Store `servingProvider = Together AI` and `publisher` separately. Use Together's model endpoint and pricing in the cost engine because that is the billable API route.
- Together's public pricing page lists standard token rates and separately exposes a Batch API rate table. Batch eligibility/pricing must be read per model; don't assume every serverless model is batch eligible or that a single discount applies to all.
- Verify the original publisher/model-card licence before calling each candidate “open-weight” in the UI. A model being discoverable in a hosted catalogue is not, by itself, proof of an open licence.

## 4. Data-model implications

The catalogue needs, at minimum:

- `publisher` and `servingProvider` as separate fields.
- Canonical `modelId` plus documented aliases (aliases must not create extra model entries).
- `status`, `releasedAt`, optional `deprecatedAt`, and `checkedAt`.
- Input/output rates with `currency`, `unit`, `effectiveFrom`, and optional `effectiveTo`.
- Cache modes/rates per model and cache duration; distinguish cached-read, cache-write, cache-storage, and implicit cache where supported.
- Batch eligibility and exact batch input/output/cache rates per model.
- Provider-specific constraints such as prompt-length thresholds and time-of-day rates.
- A source URL for every rate and capability.

Do not use a bare `cacheDiscountPct` or `batchDiscountPct` as the only representation: the actual price components and applicability rules differ by provider/model.

## 5. Decisions still open

- Final model shortlist after task-specific benchmark review.
- How to display DeepSeek's two-SKU provider catalogue against the PRD's three-model-per-provider expectation.
- Confirm original open-weight licences for hosted candidates.
- Confirm whether Google/Mistral/Together caching and batch discounts stack for every selected model; only stack where explicitly supported.
- Choose the default DeepSeek peak/off-peak range presentation.
- Recheck all prices/model lifecycle status immediately before catalogue freeze and again before submission.
