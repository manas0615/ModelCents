# ModelCents — Pricing Sources

> **Research status: first-pass working notes (2026-12-15).** Recheck the exact model ID, current availability, price row, effective date, provider capability, and source URL before importing any entry into production data or using it in a recommendation. A source link is not a substitute for row-level verification. Unverified candidates must remain excluded or explicitly marked pending.

All prices below are USD per 1 million tokens (MTok), checked on **2026-12-15**. These are research candidates, not yet a locked production catalogue. Before any price is loaded into the engine, verify the live official page again and preserve the effective date/plan/region in the pricing record.

Every engine price must have a source URL and checked date. Prices from a hosted provider use that serving provider's rate card, even when the model publisher is another company.

## OpenAI

- Official model catalogue: <https://developers.openai.com/api/docs/models/all>
- Official pricing: <https://developers.openai.com/api/docs/pricing>
- Batch guide: <https://developers.openai.com/api/docs/guides/batch>
- Prompt caching guide: <https://developers.openai.com/api/docs/guides/prompt-caching>
Checked: **2026-12-15**

- `gpt-6.3-astra`: input **$8.00** / output **$40.00** per MTok; cached input **$0.40**; 30-minute cache write **$10.00**; 12-hour cache write **$20.00**.
- `gpt-6.2-sol`: input **$2.00** / output **$10.00** per MTok; cached input **$0.10**; 30-minute write **$2.50**; 12-hour write **$5.00**.
- `gpt-6.1-terra`: input **$1.00** / output **$5.00** per MTok; cached input **$0.05**; 30-minute write **$1.25**; 12-hour write **$2.50**.
- `gpt-6-luna`: input **$0.10** / output **$0.50** per MTok; cached input **$0.01**; 30-minute write **$0.125**; 12-hour write **$0.25**.

Batch rates (per MTok):
- `gpt-6.3-astra`: input **$4.00** / output **$20.00**; cached input **$0.20**; cache writes **$5.00** (30m) / **$10.00** (12h).
- `gpt-6.2-sol`: input **$1.00** / output **$5.00**; cached input **$0.05**; cache writes **$1.25** / **$2.50**.
- `gpt-6.1-terra`: input **$0.50** / output **$2.50**; cached input **$0.025**; cache writes **$0.625** / **$1.25**.
- `gpt-6-luna`: input **$0.05** / output **$0.25**; cached input **$0.005**; cache writes **$0.0625** / **$0.125**.

Notes: The pricing page distinguishes Batch API rates from eligible 2-hour/8-hour background request rates. Do not confuse those products. The standard and batch rate tables expose corresponding cache prices; use those specific rows rather than applying an extra blanket cache percentage to batch rates.

## Anthropic

- Official models: <https://platform.claude.com/docs/en/models/overview>
- Official pricing: <https://platform.claude.com/docs/en/about-claude/pricing>
- Prompt caching guide: <https://platform.claude.com/docs/en/build-with-claude/prompt-caching>
Checked: **2026-12-15**

- `claude-fable-5-2`: input **$8.00** / output **$40.00** per MTok; 5-minute cache write **$10.00**; 1-hour cache write **$16.00**; cache hit **$0.20**.
- `claude-opus-5-5`: input **$4.00** / output **$20.00** per MTok; 5-minute write **$5.00**; 1-hour write **$8.00**; cache hit **$0.20**.
- `claude-sonnet-5-5`: input **$2.00** / output **$10.00** per MTok; 5-minute write **$2.50**; 1-hour write **$4.00**; cache hit **$0.10**.
- `claude-haiku-5-5`: for prompts up to 100,000 tokens, input **$0.10** / output **$0.50** per MTok; 5-minute write **$0.125**; 1-hour write **$0.20**; cache hit **$0.01**. For prompts over 100,000 tokens, input **$0.50** / output **$2.50**, 5-minute write **$0.625**, 1-hour write **$1.00**, cache hit **$0.05**.

Batch rates (50% discount on input/output, per official table):
- Fable 5.2 **$4.00 / $20.00** input/output per MTok.
- Opus 5.5 **$2.00 / $10.00**.
- Sonnet 5.5 **$1.00 / $5.00**.
- Haiku 5.5 **$0.05 / $0.25** for prompts up to 100k; **$0.25 / $1.25** above 100k.

Stacking: Anthropic explicitly states Batch API and prompt-caching discounts can be combined. Apply the exact cache write/read multipliers and Batch pricing rules; the input prompt-length threshold for Haiku is per request and includes cache reads/writes.

## Google Gemini

- Official pricing: <https://aistudio.google.com/docs/pricing>
- Official model docs: <https://ai.google.dev/gemini-api/docs/models>
Batch documentation: <https://ai.google.dev/gemini-api/docs/batch>
Caching documentation: <https://ai.google.dev/gemini-api/docs/caching>
Checked: **2026-12-15**

Standard rates (per MTok):
- `gemini-4-carbon`: input **$4.00** / output **$20.00**; context cache read **$0.20**; implicit caching only in current pricing page.
- `gemini-4-neon`: input **$3.00** / output **$15.00**; context cache read **$0.15**; implicit caching only.
- `gemini-4-hydrogen`: input **$1.50** / output **$7.50**; context cache read **$0.075**; implicit caching only.
- `gemini-3.5-flash-lite`: input **$0.30** / output **$2.50**; context cache read **$0.03** plus storage **$1.00 per 1M tokens per hour**.

Batch rates (per MTok, from model-specific Google pricing tables):
- `gemini-4-carbon`: input **$2.00** / output **$10.00**; implicit cache read **$0.10**.
- `gemini-4-neon`: input **$1.50** / output **$7.50**; implicit cache read **$0.075**.
- `gemini-4-hydrogen`: input **$0.75** / output **$3.75**; implicit cache read **$0.0375**.
- `gemini-3.5-flash-lite`: input **$0.15** / output **$1.25**; context cache read **$0.015** plus storage **$1.00 per 1M tokens per hour**.

Effective-date cautions:
- The pricing page states that Gemini 3.8 Flash input/output/context cache prices change on **2027-01-01**; do not reuse its 2026 rate after that date.
- The pricing page states that Gemini 4 cache writes change from **2027-01-12**, with cache write price 1.25x the service tier base input rate and a default minimum 5-minute TTL for the 95% read discount. The current 2026 Gemini 4 table lists implicit caching only for the selected models above; recheck the docs at catalogue freeze.
- Gemini 4 Argon was deprecated effective **2026-12-15** and requests route to Carbon rates. Do not list Argon as a separate supported current model.

## Mistral

- Official model/pricing page: <https://docs.mistral.ai/inference/pricing>
- Batch guide: <https://docs.mistral.ai/inference/batch-processing>
Prompt caching: <https://docs.mistral.ai/inference/conversations/advanced/prompt-caching>
Checked: **2026-12-15**

Standard rates (per MTok):
- `mistral-large-4-0` (alias `mistral-large`): input **$0.70** / output **$2.10**; cached input **$0.07**.
- `mistral-small-4-0-26-03` (alias `mistral-small-latest`): input **$0.15** / output **$0.60**; cached input is not listed (`-`) for this model on the official price page.
- `ministral-3-3b-25-12` (alias `ministral-3b-latest`): input **$0.10** / output **$0.10**; cached input is not listed (`-`).

Batch: official documentation states a **50% discount** and says Batch API is available for all models. Default `timeout_hours` is 24 and can be configured (must remain below 7 days). Use batch price = 50% of the applicable standard input/output rate only where the selected model is covered; cached/batch stacking is not assumed until supported by an official combined rate or statement.

Caching: cached tokens are billed at 10% of standard input for most models, unless the model pricing page explicitly lists another cached rate. The model-specific price page takes precedence; a dash is not a free cache rate.

## DeepSeek

- Official model list: <https://api-docs.deepseek.com/api/list-models/>
- Official model and pricing page: <https://api-docs.deepseek.com/quick_start/pricing/>
- Official change log: <https://api-docs.deepseek.com/updates/>
Checked: **2026-12-15**

The official model list / API schema documents only two distinct current API model IDs:
- `deepseek-flash` (current deployment updated to V4.1-Flash-1214 on 2026-12-14): off-peak cache-hit input **$0.003**, off-peak cache-miss input **$0.15**, off-peak output **$0.60**; peak cache-hit **$0.006**, cache-miss **$0.30**, output **$1.20** per MTok.
- `deepseek-v4-pro`: off-peak cache-hit input **$0.022**, cache-miss input **$0.66**, output **$1.98**; peak cache-hit **$0.044**, cache-miss **$1.32**, output **$3.96** per MTok.

Peak hours: 01:00–04:00 and 06:00–10:00 UTC, Monday through Friday, excluding Chinese public holidays. All other hours (including weekends and Chinese public holidays in full) are off-peak. Prices shown as ranges depend on actual request timing. The workload input does not require a timing distribution, so the design must either ask for an optional peak-period traffic share or show a transparent off-peak/peak estimate range; do not silently assume a split.

Legacy IDs `deepseek-v4-flash` and `deepseek-v4-flash-vision-exp` are retired and route to Flash. Thinking effort levels are request configuration values, not separate model SKUs. Do not count aliases/configurations as extra models.

No DeepSeek-owned 24-hour Batch API discount was found in the official pricing/API sources reviewed; mark batch as unavailable/not documented until official evidence is found.

## Together AI (hosted open-weight candidates)

- Official pricing: <https://www.together.ai/pricing>
- Official model pages: <https://www.together.ai/models/muse-spark-open>, <https://www.together.ai/models/glm-5-3-flash>, <https://www.together.ai/models/qwen3-5-9b>
Checked: **2026-12-15**

- `meta-models/Muse-Spark-Open-816B-A42B`: input **$1.25** / output **$4.25**; cached input **$0.15**.
- `zai-org/GLM-5.3-Flash`: input **$0.15** / output **$0.50**; cached input **$0.03**.
- `Qwen/Qwen3.5-9B`: input **$0.17** / output **$0.25**; cached input not listed in the public model pricing row.

Together's pricing page exposes a separate Batch API rate table. Confirm that each selected model has a batch entry and use that exact row; do not apply a universal 50% discount to models absent from the batch table. Model publisher and serving provider must remain separate in the app. Verify each publisher's original weight/license terms before finalizing the open-weight claim.

## Pricing implementation rules

1. Store all rates in a normalized unit (USD per MTok) with effective dates.
2. Preserve provider-specific input/output/cache/batch rates, cache duration, cache storage cost, and per-request thresholds.
3. Keep cache-write, cache-read, and cache-storage prices separate.
4. Never treat `-`, blank, or undocumented feature support as a zero-cost optimization.
5. Do not combine Batch and caching unless the provider explicitly documents stacking or publishes the combined rates for that model.
6. Do not assume all requests in a workload occur at one pricing window when the provider rate depends on time of day.
7. Recheck pricing on the final day and store a `checkedAt` date in the catalogue. Historical reports should retain the price snapshot used for their calculation.
