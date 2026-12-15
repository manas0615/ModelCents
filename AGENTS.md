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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
