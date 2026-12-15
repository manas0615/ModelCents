# ModelCents — Model Quality Tiers

**Status:** Evidence protocol defined; model placements pending. Do not treat this file as a completed ranking until the candidate-by-candidate evidence matrix is populated and reviewed.

## 1. Required task types

1. Chat
2. Classification/extraction
3. Summarisation
4. Code generation
5. RAG/Q&A
6. Agentic/multi-step

## 2. Two separate classification systems

Do not confuse these concepts:

- **Catalogue category:** provider-lineup labels such as flagship, mid-tier, and smallest. These help satisfy the provider catalogue requirement.
- **Task quality tier:** evidence-backed suitability for one task type. A flagship model is not automatically frontier for every task; a smaller model is not automatically suitable for classification.

## 3. Quality requirement mapping

- **Must stay frontier:** only models with a task-specific Frontier placement are eligible.
- **Good enough is fine:** Mid or Frontier candidates may be considered if they meet the documented minimum threshold.
- **Cheapest that works:** select the lowest-cost candidate that passes the task-specific threshold. If no candidate has sufficient evidence, do not recommend it automatically.

## 4. Tier definitions

- **Frontier:** Relevant evidence supports demanding variants of this task; this is not a blanket claim across all task types.
- **Mid:** Meets a documented task threshold with a meaningful capability, latency, or reliability trade-off.
- **Small:** Meets the minimum threshold for simpler or narrower workload variants.
- **Unclassified:** Evidence is missing, stale, version-mismatched, or not comparable. Unclassified models remain visible in the catalogue but are excluded from automatic quality-based downgrades.

## 5. Evidence standard

Every placement must record:

- Exact provider, serving provider, model ID, and version.
- Task and task variant.
- Benchmark/leaderboard name, version, source URL, publication/check date.
- Score, rank, confidence interval, and sample/vote count where provided.
- Whether the benchmark evaluates a base model, model API, agent harness, retrieval pipeline, or full application.
- Limitations and any engineering judgment.

Prefer independent evaluations where the exact model/configuration is available. Do not compare incompatible scores, average arbitrary leaderboard scales, or cite provider launch claims as if they were independent benchmark results.

## 6. Benchmark-source map

See `docs/research/BENCHMARK_RESEARCH.md` for source descriptions, URLs, limitations, and the placement protocol. Initial sources include LMArena Text/WebDev/Agent Arena, CLINC150, MTEB classification tasks, SummEval, LongBench, GovReport, SWE-bench Verified, CRAG, RAGAS, and Berkeley Function Calling Leaderboard V4.

## 7. Candidate evidence matrix

| Provider | Exact model ID/version | Task type | Tier | Evidence URL + version/date | Score / uncertainty | Evaluation scope | Judgment / limitation | Status |
|---|---|---|---|---|---|---|---|---|
| — | — | — | Unclassified | — | — | — | No placements approved yet | Pending |

## 8. Recommendation guardrails

- Never recommend an alternative without a supported task-specific tier.
- Never state models are equivalent unless evidence supports that claim.
- Show quality tier and a plain-English trade-off with every recommendation.
- For evidence gaps, show “Insufficient public evidence” rather than silently infer quality from price or model size.
- Keep RAG pipeline scores separate from generator-only scores.
- Keep code-agent benchmark results separate from plain code-completion evidence.
- Keep function-calling/agent-harness results separate from ordinary chat scores.
