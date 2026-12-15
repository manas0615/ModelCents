# Agent Instructions — ModelCents

Before making changes, read `README.md`, `docs/project/ROADMAP.md`, `docs/project/REQUIREMENTS_TRACEABILITY.md`, and `docs/project/ANTIGRAVITY_WORKFLOW.md`, plus any package-specific document named in the task.

## Project invariants

1. The six MVP features in the original assignment are mandatory. Bonus features are deferred until MVP end-to-end acceptance.
2. Only plain-English workload extraction requires an LLM. Cost arithmetic, model selection, and recommendations must be deterministic and testable.
3. Every model price used must have an official pricing source and check date in `PRICING_SOURCES.md`.
4. Every model quality-tier placement must be supported by a public benchmark, leaderboard, or provider documentation, with engineering judgment labelled.
5. Optimization levers must not double-count. Model replacement, cache eligibility, batch eligibility, routing cohorts, and committed-capacity discount must be reconciled in a documented sequence.
6. The 20% Meterline committed-capacity discount is an assignment assumption, not a real quote or guaranteed provider discount.
7. Inferred values from AI intake must be marked and user-reviewed before calculation.
8. Manual intake and cost analysis must work when AI is unavailable or disabled.
9. Enforce a hard maximum $5/day LLM key budget server-side; do not trust client-side counters.
10. Never expose secrets, email addresses, or company names through public reports.
11. Do not invent interviews, quotes, prices, benchmark results, test results, deployment status, or completed work.
12. Preserve exact required root-level filenames from the assignment.

## Implementation discipline

- Work only within the requested package scope.
- Reuse established types and interfaces; avoid parallel competing implementations.
- Prefer simple, typed, testable abstractions.
- Add tests for changed behavior and regression cases.
- Do not update `BUILD_LOG.md` with work you did not actually perform. Provide factual notes for the owner to record.
- Do not create a commit unless explicitly asked; the owner reviews and commits after verification.
- Report actual test commands and results, changed files, assumptions, and known gaps.
