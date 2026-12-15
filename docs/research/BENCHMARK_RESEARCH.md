# ModelCents — Benchmark Research (Pass 1)

> **Research status: first-pass working notes (2026-12-15).** Recheck the exact model ID, current availability, price row, effective date, provider capability, and source URL before importing any entry into production data or using it in a recommendation. A source link is not a substitute for row-level verification. Unverified candidates must remain excluded or explicitly marked pending.

- **Research snapshot:** 2026-12-15
- **Purpose:** Define defensible evidence sources and comparison rules for the six task types in the Meterline PRD.
- **Status:** Benchmark-source map only. This is not a completed model-tier assignment. No model is promoted to a task tier solely because of price, provider marketing, or a broad composite rank.

## 1. Core conclusion

There is no single benchmark that establishes quality across chat, classification/extraction, summarisation, code generation, RAG/Q&A, and agentic/multi-step work. ModelCents must use task-specific evidence and preserve benchmark limitations. A score from a benchmark that evaluates an entire agent or RAG pipeline must not be presented as a pure base-model score.

## 2. Evidence sources by task

| PRD task | Primary evidence to collect | What it measures | Important limitation | Initial use in ModelCents |
|---|---|---|---|---|
| Chat | LMArena Text Arena / official Arena leaderboard dataset | Human preference from blind pairwise comparisons; Bradley–Terry ratings, vote counts and confidence intervals are available in the dataset | Preference is not the same as factuality, instruction compliance, domain accuracy, or safety. Record board type, date, votes and interval. | Use as broad conversational quality evidence, never as the only evidence for factual or high-stakes chat. |
| Classification / extraction | CLINC150 intent classification and out-of-scope detection; MTEB classification task results where applicable; provider structured-output/function-calling documentation | CLINC150 tests intent classification including out-of-scope queries; MTEB includes classification tasks such as Banking77 | MTEB is principally an embedding benchmark; embedding results do not directly establish generative LLM extraction quality. Provider support for JSON/schema output is a capability, not a quality score. | Prefer exact-match / field-level accuracy, schema-validity, and false-positive/false-negative evidence from comparable task-specific evaluations. If unavailable, mark placement as a reasoned judgment and uncertainty. |
| Summarisation | SummEval; LongBench summarisation tasks; GovReport for long-document summaries | SummEval contains human judgments across coherence, consistency, fluency and relevance; LongBench includes long-context summarisation; GovReport is long-document summarisation | SummEval is older and CNN/DailyMail-focused. LongBench is long-context and multi-task. Do not treat ROUGE alone as factuality or faithfulness. | Require evidence relevant to the expected document length and summary style. For high-trust summaries, inspect factual consistency/faithfulness in addition to fluency. |
| Code generation | LMArena WebDev/Code Arena for human preference on web development; SWE-bench Verified for issue-resolution capability | WebDev Arena captures comparative user preference on web-development tasks; SWE-bench Verified evaluates resolution of real GitHub issues under a specified agent harness | SWE-bench is an agent/system evaluation affected by scaffold, tools, budget and runtime, not a pure autocomplete benchmark. WebDev Arena is narrower than all software engineering. | Match evidence to actual use: code completion versus repository-level issue solving. Preserve harness and configuration. |
| RAG / Q&A | CRAG; RAGAS metrics; LongBench single-/multi-document QA | CRAG evaluates factual QA across domains, question categories, long-tail entities and temporal dynamics; RAGAS defines retrieval and generation metrics including context precision/recall, faithfulness and response relevancy | RAG benchmark scores include retrieval, context construction and generation; they do not isolate the LLM unless retrieval is held constant. RAGAS metrics may use an LLM judge and require careful judge calibration. | Separate generator quality from retriever/pipeline quality. Keep retrieval corpus and context fixed for model comparisons. Track answer correctness, groundedness and abstention. |
| Agentic / multi-step | Berkeley Function Calling Leaderboard (BFCL) V4; LMArena Agent Arena | BFCL evaluates function/tool calling, multi-turn interaction and holistic agentic behaviour; Arena Agent subsets track task outcomes and reliability signals | Agent scores are highly harness- and tool-dependent. A ranking is only comparable when the scaffold, tool definitions, reasoning effort and budgets match. | Record model, serving endpoint, native tool-call mode versus prompt-based mode, harness, tool set, success rate, cost and latency. |

## 3. Source register

### Chat and general preference
- LMArena official leaderboard dataset: https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset
- Dataset card describes historical leaderboard snapshots, text and other arenas, Bradley–Terry ratings, confidence bounds, vote/session counts, and publication dates. It also records methodology changes.
- Accessed: 2026-12-15. Latest repository snapshot surfaced a 2026-12-13 WebDev update; always record the exact leaderboard publication date used for a placement.

### Classification and extraction
- CLINC150 dataset repository: https://github.com/clinc/oos-eval
- The repository describes 150 in-scope intent classes and out-of-scope prediction examples.
- MTEB available benchmarks: https://docs.mteb.org/overview/available_benchmarks/
- MTEB lists classification tasks (including Banking77) but is an embedding benchmark. Do not transfer embedding model scores to generative LLM quality tiers.
- Accessed: 2026-12-15.

### Summarisation
- SummEval paper: https://aclanthology.org/2021.tacl-1.24/
- SummEval repository and annotations: https://github.com/Yale-LILY/SummEval
- LongBench v2 paper/project: https://arxiv.org/abs/2412.15204 and https://longbench2.github.io
- GovReport dataset card: https://huggingface.co/datasets/launch/gov_report
- SummEval's human annotations cover coherence, consistency, fluency and relevance. LongBench v2 focuses on realistic long-context multitasks. GovReport contains government reports and associated summaries.
- Accessed: 2026-12-15.

### Code generation
- Official SWE-bench leaderboard: https://www.swebench.com/
- SWE-bench Verified is a human-filtered subset and its displayed results are tied to an evaluation setting/harness. Store the harness and run date with any used score.
- LMArena dataset includes WebDev/Code Arena data: https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset
- Accessed: 2026-12-15.

### RAG / Q&A
- CRAG benchmark repository: https://github.com/facebookresearch/CRAG/
- CRAG NeurIPS 2024 benchmark paper: https://proceedings.neurips.cc/paper_files/paper/2024/hash/1435d2d0fca85a84d83ddcb754f58c29-Abstract-Datasets_and_Benchmarks_Track.html
- RAGAS metrics documentation: https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/
- CRAG describes 4,409 QA pairs, five domains and eight question categories, with mock APIs to simulate web and knowledge-graph search. RAGAS documents context precision/recall, faithfulness and response relevancy among other metrics.
- Accessed: 2026-12-15.

### Agentic / multi-step
- Berkeley Function Calling Leaderboard V4: https://gorilla.cs.berkeley.edu/leaderboard
- LMArena official leaderboard dataset: https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset
- BFCL describes real-world function-calling evaluation including multi-turn and holistic agentic evaluation; the board reports cost and latency and distinguishes native function calling from prompt-based approaches.
- Accessed: 2026-12-15.

## 4. Model-placement protocol

For each provider/model/task combination:

1. Resolve the exact model ID and version. Do not use a family label where the benchmark evaluated a different version.
2. Collect at least one task-relevant public benchmark/leaderboard or provider capability source. Prefer independent evaluation when available.
3. Record score, rank, uncertainty/confidence interval, sample/vote count, publication date, and benchmark/harness version when provided.
4. Check whether the evaluation measures the base model, a tool-calling interface, a retrieval-augmented pipeline, or an agent scaffold.
5. Compare only equivalent configurations. Do not blend incomparable scales into a fabricated composite score.
6. Assign a quality tier only after reviewing evidence for the relevant task. Identify judgment explicitly.
7. If the evidence is insufficient or the benchmark does not include the exact model, label it **Unclassified** and withhold it from automated downgrade recommendations. It may still appear in the catalogue with a clear evidence-pending label.

## 5. Tier semantics and guardrails

The catalogue category (flagship / mid-tier / smallest) describes a provider's product lineup. The task-specific quality tier (frontier / mid / small) describes evidence-backed suitability for a particular task. These are different concepts and must not be conflated.

- **Frontier:** Supported by relevant evidence for demanding task variants; not a blanket claim across every task.
- **Mid:** Meets a documented task-specific threshold but has a meaningful trade-off versus the frontier candidate.
- **Small:** Meets the minimum task-specific threshold for simpler or narrower workloads.
- **Unclassified:** Evidence is missing, stale, version-mismatched, or not comparable. Not eligible for automatic recommendation.

The user's quality requirement is interpreted against task-specific tier eligibility, but ModelCents must show that this is a proxy for quality, not a guarantee of equivalent output. The live spot-check is a separate bonus feature and does not replace benchmark evidence.

## 6. Open work

- Retrieve current exact-model scores from the relevant primary leaderboards for every final catalogue candidate.
- Confirm that sources cover selected model versions and serving configurations.
- For classification/extraction, determine whether public generative-LLM score evidence exists for selected models; otherwise use transparent judgment and a small reproducible task-specific evaluation rather than borrowing embedding scores.
- For RAG, define whether ModelCents tiers represent generator-only capability or whole RAG-stack capability. The current plan is generator-only where possible, with full-pipeline scores labelled separately.
- No final model-to-tier placements are approved in this pass.
