# ModelCents — Official Research Source Index (2026-12-15)

This is a navigation index only. Exact rates and implementation caveats are in `PRICING_SOURCES.md`; model candidates are in `docs/research/PROVIDER_CATALOGUE_RESEARCH.md`.

| Provider / topic | Official source | Use |
|---|---|---|
| OpenAI models | <https://developers.openai.com/api/docs/models/all> | Model IDs and provider-described positioning |
| OpenAI pricing | <https://developers.openai.com/api/docs/pricing> | Standard, cached, cache-write, and Batch prices |
| OpenAI Batch | <https://developers.openai.com/api/docs/guides/batch> | Batch eligibility/behavior |
| OpenAI prompt caching | <https://developers.openai.com/api/docs/guides/prompt-caching> | Cache behavior/constraints |
| Anthropic models | <https://platform.claude.com/docs/en/models/overview> | Current model IDs and provider descriptions |
| Anthropic pricing | <https://platform.claude.com/docs/en/about-claude/pricing> | Base/cache/batch price tables and stacking |
| Google Gemini pricing | <https://aistudio.google.com/docs/pricing> | Standard/Batch tables and price effective dates |
| Google Gemini models | <https://ai.google.dev/gemini-api/docs/models> | Model catalogue and IDs |
| Google Batch | <https://ai.google.dev/gemini-api/docs/batch> | Batch behavior |
| Google caching | <https://ai.google.dev/gemini-api/docs/caching> | Context-cache behavior |
| Mistral pricing | <https://docs.mistral.ai/inference/pricing> | Model-specific standard/cached prices |
| Mistral model cards | <https://docs.mistral.ai/models> | Model IDs, lifecycle, capabilities and licences |
| Mistral Batch | <https://docs.mistral.ai/inference/batch-processing> | 50% Batch discount and timeout |
| Mistral prompt caching | <https://docs.mistral.ai/inference/conversations/advanced/prompt-caching> | Cache hit pricing and block rules |
| DeepSeek model list | <https://api-docs.deepseek.com/api/list-models/> | Current model identifiers and metadata |
| DeepSeek model/pricing | <https://api-docs.deepseek.com/quick_start/pricing/> | Peak/off-peak token and cache prices |
| DeepSeek change log | <https://api-docs.deepseek.com/updates/> | Model version and lifecycle updates |
| Together AI pricing | <https://www.together.ai/pricing> | Serving-provider token and model-specific Batch rates |
| Together AI models | <https://www.together.ai/models> | Hosted model candidates |

**Research hygiene:** Each source must be rechecked at final catalogue freeze. Search result snippets are discovery aids; official source pages are the evidence. Store the precise URL and checked date next to every value in the actual application catalogue.

## Benchmark and model-quality sources (checked 2026-12-15)

| Task | Source | Use / caveat |
|---|---|---|
| Chat preference | https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset | Official Arena leaderboard snapshots; use text board, publication date, votes and confidence interval. |
| Classification/extraction | https://github.com/clinc/oos-eval | CLINC150 intent classification and out-of-scope detection dataset. |
| Classification (embeddings) | https://docs.mteb.org/overview/available_benchmarks/ | MTEB includes Banking77 and other classification tasks; embedding results are not generative LLM quality results. |
| Summarisation | https://aclanthology.org/2021.tacl-1.24/ | SummEval human evaluation dimensions: coherence, consistency, fluency, relevance. |
| Long-context summarisation | https://arxiv.org/abs/2412.15204 | LongBench v2 long-context multitask benchmark. |
| Long-document summarisation | https://huggingface.co/datasets/launch/gov_report | Government reports and associated summaries. |
| Code / repo issue resolution | https://www.swebench.com/ | SWE-bench Verified; record harness and configuration. |
| Web development code preference | https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset | Arena WebDev subset; human preference, not full software correctness. |
| RAG factual QA | https://github.com/facebookresearch/CRAG/ | Comprehensive RAG benchmark; distinguish full-stack from generator-only score. |
| RAG metrics | https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/ | Context precision/recall, faithfulness, response relevancy and related metrics. |
| Agentic tool use | https://gorilla.cs.berkeley.edu/leaderboard | BFCL V4; function calling, multi-turn and agentic scope; record harness and tool mode. |

See `docs/research/BENCHMARK_RESEARCH.md` and `MODEL_TIERS.md` for methodology and limitations.
