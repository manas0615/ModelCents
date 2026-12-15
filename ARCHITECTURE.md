# ModelCents — Architecture

> Status: architecture decision pending. This file is a required deliverable and will be completed before implementation. Do not treat the outline below as a frozen design.

## 1. System overview

[Add Mermaid or ASCII system diagram after stack selection.]

## 2. Technology choices and rationale

Document the selected allowed frontend, TypeScript usage, backend/serverless approach, database, email provider, rate-limiting mechanism, validation library, test stack, and deployment platform. Explain trade-offs rather than listing tools.

## 3. Data flow: plain-English input to final report

Document request validation, budget reservation, server-side LLM extraction, structured response parsing, schema/domain validation, inferred-value marking, user review, deterministic engine execution, result persistence, lead capture, email, and public report serialization.

## 4. Core domain boundaries

- Workload input and validation.
- Provider/model catalogue.
- Versioned pricing and capability data.
- Task-specific model quality tiers.
- Deterministic baseline cost calculation.
- Recommendation and optimization pipeline.
- Report persistence and public-safe serialization.
- Lead capture and transactional email.

## 5. Optimization ordering and interaction rules

Define the precise ordered/cohort-based method for model downgrade, routing, caching, batch, and committed capacity. Explain exclusions and combinations where provider terms disallow stacking. Show how per-lever incremental contributions reconcile to the final optimized cost without double-counting.

## 6. LLM cost, latency, and failure controls

Document input/output limits, model selection, timeout, request rate limiting, atomic daily spend reservation, conservative timeout treatment, usage reconciliation, $5/day hard cap, and manual fallback. State what happens when the cap is hit.

## 7. Security and privacy

Document secret handling, database permissions, report identifiers, public/private field boundaries, validation, rate limiting, retention, email access, and abuse cases.

## 8. Scalability: 10,000 reports/day

Explain which parts would change (stateless app/serverless scaling, database indexes/connection pooling, queueing, caching immutable pricing snapshots, background email/OG rendering, observability, quota partitioning, and capacity testing). Distinguish changes actually implemented from future architecture proposals.

## 9. Deployment and operations

Document environments, migrations, required environment variables, CI/CD, health checks, logs, and rollback approach once selected.

## 10. Alternatives and five key trade-offs

Keep five actual decisions synchronized with the README Decisions section.
