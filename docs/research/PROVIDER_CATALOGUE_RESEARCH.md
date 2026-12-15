# ModelCents — Provider Catalogue Research (Verified pass 2)

> **Status: candidate catalogue, not yet frozen.** The model IDs and standard token prices below were rechecked against official provider pages on 2026-12-15. Recheck availability, exact API endpoint IDs, pricing effective dates, and Batch/cache applicability immediately before loading production catalogue data. Candidate “flagship / mid / smallest” labels describe lineup coverage only; they are not quality-tier judgments.

- **Checked:** 2026-12-15
- **Price unit:** USD per 1 million tokens (MTok)
- **Surface scope:** First-party provider API unless explicitly marked as a hosted serving provider.
- **Evidence source:** `PRICING_SOURCES.md` and `docs/research/RESEARCH_SOURCE_INDEX.md`.

## 1. Important coverage finding

The PRD asks for at least three models in each named provider group. As of this review, the official DeepSeek API model list and pricing page expose only two distinct current API model IDs: `deepseek-flash` and `deepseek-v4-pro`. Thinking modes and retired aliases are not separate model SKUs. Do not fabricate a third DeepSeek model. Keep this as an explicit, documented PRD exception unless a third distinct, currently supported DeepSeek-owned API model is verified before catalogue freeze.

Together AI is treated as a separate **hosted serving provider** for open-weight models. Store `publisher` separately from `servingProvider`; a Meta, Z.ai, or Qwen model billed through Together uses Together's endpoint and rate card, not its publisher's direct API pricing.

## 2. Candidate model catalogue

Standard prices below are USD/MTok. “Cached input” is included only where the official source publishes a model-specific rate. A dash or “not listed” is not zero.

| Serving provider | Provisional lineup category | Model | API / endpoint ID | Input | Output | Cached input | Notes |
|---|---|---|---|---:|---:|---:|---|
| OpenAI | Flagship | GPT-6.3 Astra | `gpt-6.3-astra` | 8.00 | 40.00 | 0.40 | Current high-end candidate. |
| OpenAI | Mid | GPT-6.2 Sol | `gpt-6.2-sol` | 2.00 | 10.00 | 0.10 | Balanced candidate. |
| OpenAI | Mid / additional | GPT-6.1 Terra | `gpt-6.1-terra` | 1.00 | 5.00 | 0.05 | Include as an additional option; it is missing from the initial three-model shortlist. |
| OpenAI | Smallest | GPT-6 Luna | `gpt-6-luna` | 0.10 | 0.50 | 0.01 | Lowest-priced model in this initial set. |
| Anthropic | Flagship | Claude Fable 5.2 | `claude-fable-5-2` | 8.00 | 40.00 | 0.20 | Provider describes it for demanding reasoning and long-horizon agents. |
| Anthropic | Mid / additional | Claude Opus 5.5 | `claude-opus-5-5` | 4.00 | 20.00 | 0.20 | Provider describes it for long-running agentic coding and knowledge work. |
| Anthropic | Mid | Claude Sonnet 5.5 | `claude-sonnet-5-5` | 2.00 | 10.00 | 0.10 | Provider describes it as a speed/intelligence balance. |
| Anthropic | Smallest | Claude Haiku 5.5 | `claude-haiku-5-5` | 0.10* | 0.50* | 0.01* | Provider describes it for high-volume classification, extraction, and routing. |
| Google Gemini Developer API | Flagship | Gemini 4 Carbon | `gemini-4-carbon` | 4.00 | 20.00 | 0.20 | Implicit caching only; explicit caching is not supported for this model. |
| Google Gemini Developer API | Mid | Gemini 4 Neon | `gemini-4-neon` | 3.00 | 15.00 | 0.15 | Implicit caching only; explicit caching is not supported for this model. |
| Google Gemini Developer API | Mid / additional | Gemini 4 Hydrogen | `gemini-4-hydrogen` | 1.50 | 7.50 | 0.075 | Implicit caching only; explicit caching is not supported for this model. |
| Google Gemini Developer API | Smallest | Gemini 3.5 Flash-Lite | `gemini-3.5-flash-lite` | 0.30 | 2.50 | 0.03 | Context cache also incurs $1.00 per 1M stored tokens per hour. |
| Mistral | Flagship | Mistral Large 4 | `mistral-large-4-0` (alias `mistral-large`) | 0.70 | 2.10 | 0.07 | Model-specific cached rate is published. |
| Mistral | Mid | Mistral Small 4 | `mistral-small-4-0-26-03` (alias `mistral-small-latest`) | 0.15 | 0.60 | Not listed | Do not assume a free or zero-cost cache rate. |
| Mistral | Smallest | Ministral 3 (3B) | `ministral-3-3b-25-12` (alias `ministral-3b-latest`) | 0.10 | 0.10 | Not listed | The provider's price table lists no cached-input price. |
| Mistral | Additional small option | Ministral 3 (8B) | Verify exact model endpoint ID | 0.15 | 0.15 | Not listed | Current official price table lists the model and price; resolve the exact active endpoint ID before inclusion. |
| Mistral | Additional option | Ministral 3 (14B) | Verify exact model endpoint ID | 0.20 | 0.20 | Not listed | Current official price table lists the model and price; resolve the exact active endpoint ID before inclusion. |
| DeepSeek API | Flagship candidate | DeepSeek V4-Pro | `deepseek-v4-pro` | 0.66–1.32 | 1.98–3.96 | 0.022–0.044 | Rates vary by UTC peak/off-peak period; cached price shown is cache-hit input. |
| DeepSeek API | Small / efficient candidate | DeepSeek V4.1 Flash | `deepseek-flash` | 0.15–0.30 | 0.60–1.20 | 0.003–0.006 | The public API name remains `deepseek-flash`; current deployment is V4.1-Flash-1214. |
| Together AI (hosted) | Flagship candidate | Muse Spark Open 816B A42B | `meta-models/Muse-Spark-Open-816B-A42B` | 1.25 | 4.25 | 0.15 | Meta publisher; hosted and billed by Together. Verify licence scope/conditions before UI claims. |
| Together AI (hosted) | Mid candidate | GLM-5.3-Flash | `zai-org/GLM-5.3-Flash` | 0.15 | 0.50 | 0.03 | Z.ai publisher; Together-hosted endpoint. |
| Together AI (hosted) | Smallest candidate | Qwen3.5 9B | `Qwen/Qwen3.5-9B` | 0.17 | 0.25 | Not listed | Qwen publisher; Apache-2.0 model-card licence; Together-hosted endpoint. |

*Claude Haiku 5.5 uses $0.10 input / $0.50 output and $0.01 cache-hit pricing for prompts up to 100,000 tokens. For prompts over 100,000 tokens, standard input/output become $0.50 / $2.50 and cache-hit pricing becomes $0.05. Apply the threshold per request, not to monthly token totals.*

## 3. Provider-specific pricing and feature mechanics

### OpenAI

- Standard token and cache prices are model-specific, including 30-minute and 12-hour cache writes.
- The official pricing page lists model-specific Batch rates. Use those rows directly; do not stack a second blanket “50% Batch” multiplier on top.
- The page also describes separate 2-hour and 8-hour background-request pricing and Fast/Ultrafast modes. These are not interchangeable with the Batch API and must not be conflated with the PRD's “can wait up to 24h” field.
- Candidate GPT-6.1 Terra should be present as an additional alternative; it was missing from the initial shortlist even though it appears in the price table.

### Anthropic

- The active lineup includes Fable 5.2, Opus 5.5, Sonnet 5.5, and Haiku 5.5. Keep Opus 5.5 in the catalogue rather than omitting it from comparison.
- Prompt caching has 5-minute and 1-hour cache-write options and model-specific cache-hit prices.
- Batch applies a 50% discount to input and output tokens. Anthropic explicitly says Batch and prompt-caching discounts can be combined. Model the provider's actual cache multipliers; do not add percentages as if independent savings.
- Haiku's 100k input-prompt threshold applies per request and affects standard, batch, cache-write, and cache-hit pricing.

### Google Gemini Developer API (AI Studio)

- Use the Gemini Developer API / AI Studio price surface consistently. Do not mix it with Vertex AI rates.
- Carbon, Neon, and Hydrogen expose implicit caching only at the checked price snapshot; explicit context-cache creation is not supported for these three models.
- Gemini 3.5 Flash-Lite has a context-cache read price and a separate storage charge of $1 per 1M stored tokens per hour.
- The paid Gemini Developer API tier exposes Batch at a 50% cost reduction, with model-specific Batch price tables. Use the exact model's Batch table (including its cache rate/storage terms) rather than deriving one rate for all models.
- The published page states Gemini 4 cache-write pricing changes effective 2027-01-12. The price catalogue therefore needs effective dates and a future-dated rate record, not only one mutable price field.
- Gemini 3.8 Flash has a stated pricing change effective 2027-01-01. If it is added to the catalogue, preserve both effective windows.
- Gemini 4 Argon is deprecated effective 2026-12-15 and requests route to Carbon rates; do not count it as an independent current model.

### Mistral

- Official model price table lists Large 4, Small 4, and Ministral 3 sizes (3B, 8B, and 14B) with per-model standard and cached-input prices. A dash means no price is published for that cache path.
- Batch docs state 50% discount and availability for all models; job timeout defaults to 24 hours and is configurable. Until official documentation explicitly confirms combined cache+Batch rates for the relevant endpoint, do not stack caching with Batch in the calculator.
- Regional EU inference carries a published +10% price uplift where applicable; the MVP's chosen region/surface must be recorded in each price record.

### DeepSeek API

- The official API price table currently shows only `deepseek-flash` and `deepseek-v4-pro`.
- `deepseek-flash` is served by DeepSeek-V4.1-Flash-1214. Legacy aliases such as `deepseek-v4-flash` are retired and routed to Flash pricing; they are not separate SKUs.
- Cache-hit and cache-miss input are priced separately. Peak hours are 01:00–04:00 and 06:00–10:00 UTC Monday–Friday, excluding Chinese public holidays; all other times are off-peak. Off-peak rates are half the peak rates.
- The brief does not request peak-traffic share. Either add an optional share input or display a peak/off-peak estimate range. Do not silently assume a traffic mix.
- No DeepSeek-owned 24-hour Batch discount was found in the reviewed official API sources; mark it unavailable/not documented until verified otherwise.

### Together AI (hosted open-weight)

- Maintain separate `publisher` and `servingProvider` fields. Billing is based on Together's serverless route and price card.
- The pricing page exposes a separate Batch API price view, but the extracted page view does not unambiguously associate every candidate row with a specific batch rate. Do not enable Batch savings for a Together candidate until its exact Batch row and eligibility are verified.
- Qwen3.5 9B's public model card states Apache-2.0. That is a clean hosted open-weight candidate, subject to checking the model card/version associated with the endpoint.
- For each open-weight model, record the publisher, original licence URL, hosted endpoint ID, serving provider, and serving-provider pricing separately.

## 4. Catalogue data requirements

Every model record should contain:

- `publisher`, `servingProvider`, canonical `modelId`, documented aliases, and model version.
- Availability/lifecycle (`active`, `deprecated`, `retired`), `checkedAt`, `effectiveFrom`, and optional `effectiveTo`.
- Input/output rate and units/currency.
- Cache-hit/read rate, cache-write rate and TTL, cache storage cost, and whether the mechanism is implicit or explicit.
- Batch eligibility and exact Batch rates or an explicitly defined documented discount rule, including timeout/window semantics.
- Provider-specific constraints such as prompt-length thresholds, peak/off-peak time windows, regional multipliers, and multimodal billing caveats.
- Exact official source URL for every rate/capability and a reviewer status.

Do not represent these mechanics as only `cacheDiscountPct` or `batchDiscountPct`.

## 5. Decisions still open before catalogue freeze

1. Resolve the DeepSeek two-SKU exception honestly; no fabricated third native model.
2. Resolve exact endpoint IDs for the extra Ministral 8B and 14B candidates, or omit those extras.
3. Decide whether Together Batch is in scope for the chosen models after inspecting exact rate rows.
4. Confirm cache+Batch stacking separately per provider/model; only Anthropic is explicitly confirmed to stack in the reviewed sources. Google's model-specific Batch tables show cache pricing; Mistral and Together remain conservative pending more precise evidence.
5. Decide how DeepSeek peak/off-peak distribution is represented.
6. Recheck all prices, availability, and model versions on the final submission date and store an immutable snapshot for each report.
