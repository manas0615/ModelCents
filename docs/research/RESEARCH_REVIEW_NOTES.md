# ModelCents — Official Source Review Notes (2026-12-15)

This addendum records what was re-opened and checked on 2026-12-15. It is an audit trail, not a replacement for the provider's live documentation. Candidate prices in `PRICING_SOURCES.md` still require an exact row-level final recheck before they are imported into production data.

## Verified current facts

| Provider | Verified facts | Implementation consequence | Official sources |
|---|---|---|---|
| OpenAI | Pricing page shows standard rates for GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, and GPT-6 Luna; separate Batch table shows per-model rates including cache reads and writes. It also distinguishes background requests and Fast/Ultrafast processing. | Include GPT-6.1 Terra as an extra candidate; load Batch rates from the Batch table and keep background/Fast/Ultrafast as different modes. | https://developers.openai.com/api/docs/pricing |
| Anthropic | Current lineup includes Fable 5.2, Opus 5.5, Sonnet 5.5, and Haiku 5.5. The pricing page confirms 50% Batch reduction on input/output and explicitly says Batch and prompt caching can be combined. Haiku has a 100k input-prompt threshold. | Include Opus 5.5. Implement per-request Haiku threshold. Model cache + Batch stacking using documented multipliers. | https://platform.claude.com/docs/en/models/overview ; https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini Developer API | Current selected model IDs include Carbon, Neon, Hydrogen, and 3.5 Flash-Lite. Carbon/Neon/Hydrogen have implicit caching only; Flash-Lite has context cache and storage charge. Paid-tier Batch is 50% cheaper and has per-model Batch rows. Gemini 4 cache write pricing changes 2027-01-12. | Include Neon as an extra candidate. Distinguish implicit cache from explicit cache. Use the exact Batch table. Persist effective dates. | https://aistudio.google.com/docs/pricing ; https://ai.google.dev/gemini-api/docs/models |
| Mistral | Price table lists Large 4, Small 4, Ministral 3 (14B/8B/3B); cache prices are model-specific and some show “-”. Batch docs say all models are eligible for a 50% discount; timeout defaults to 24h and can be configured. | Never turn “-” into free cache. Use documented Batch rates. Leave cache+Batch stacking disabled unless explicitly evidenced. Resolve extra Ministral endpoint IDs before adding them. | https://docs.mistral.ai/inference/pricing ; https://docs.mistral.ai/inference/batch-processing |
| DeepSeek | Official model and pricing docs list `deepseek-flash` and `deepseek-v4-pro`, with current versions and different peak/off-peak prices; cache hit/miss rates differ. | The native DeepSeek three-model requirement remains unresolved. Keep only two native API IDs and expose a range or explicit peak traffic share. | https://api-docs.deepseek.com/api/list-models/ ; https://api-docs.deepseek.com/quick_start/pricing/ |
| Together AI | Pricing page shows model-specific standard prices for Muse Spark Open, GLM-5.3-Flash, and Qwen3.5 9B among others. The pricing page exposes a separate Batch API view but the retrieved table view does not unambiguously resolve all model-to-Batch price mappings. Qwen3.5-9B model card reports Apache-2.0. | Use Together as serving provider and separate publisher. Do not apply Batch discount until the chosen model's exact Batch row is verified. | https://www.together.ai/pricing ; https://huggingface.co/Qwen/Qwen3.5-9B |

## Benchmark status

`MODEL_TIERS.md` remains unpopulated by design. The benchmark-source map exists, but no exact current model-by-task score matrix has yet been reviewed and approved. Keep models `Unclassified` where the exact model/version and comparable evaluation are not available. Do not infer quality from price, parameter count, provider descriptions, or leaderboard positions for a different model snapshot.

## Known catalogue limitations

- Native DeepSeek API: two distinct supported model IDs in the reviewed API model list; aliases and thinking options are not separate models.
- Together Batch: exact per-model Batch prices are not resolved from the current retrieved page, so Batch must remain off for Together candidates pending direct row-level verification.
- Mistral extra Ministral endpoints: price rows exist for 8B and 14B, but exact current endpoint IDs still need model-card confirmation.
- Model quality: source discovery is not evidence of an individual model's result. No tier placements are approved yet.
- This is a 2026-12-15 snapshot; all rates and model lifecycle states may change before submission.
