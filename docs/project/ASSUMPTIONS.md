# ModelCents — Assumptions and Decisions Register

Record each ambiguity from the assignment, the assumption selected, why it is reasonable, who/what it affects, and when it must be revisited. Do not present assumptions as sourced provider facts.

| ID | Topic | Current assumption/decision | Rationale | Revisit trigger | Status |
|---|---|---|---|---|---|
| ASM-001 | Product name | ModelCents is the selected project identity; domain/trademark clearance is pending. | Naming is explicitly part of the assignment; identity must be stable for repo and UX. | Trademark/domain research returns a material conflict. | Provisional |
| ASM-002 | Release/deadline | Received 2026-12-15; deadline computed as 2026-12-21 23:59 IST using release date + 6 days. | Direct application of brief wording. | Organizer provides a different written timestamp. | Recorded |
| ASM-003 | Build-log window | Six daily entries dated 2026-12-15 through 2026-12-20; 2026-12-21 retained as submission buffer. | Six dated workdays precede release-date-plus-six deadline. | Clarification from organizer; otherwise keep this transparent. | Recorded |
| ASM-004 | Meterline discount | Flat 20% off list price only for eligible expenditure, labelled as an assignment assumption. | Explicitly specified in the assignment. | Never change without an explicit revised requirement. | Fixed by PRD |
| ASM-005 | LLM use | One LLM-assisted feature: natural-language workload extraction. | Explicitly specified in the assignment. | Never broaden required LLM use unless bonus scope is authorized. | Fixed by PRD |
| ASM-006 | Product audience | Developers, technical founders, and engineering leads who pay for or influence LLM API spend. | Initial audience hypothesis; must be refined through real conversations. | Customer interview evidence. | To validate |
| ASM-007 | Stack | Not locked yet. TypeScript is preferred; choose an allowed frontend and justify. | Avoid premature stack commitment before architecture review. | Day 1 architecture decision. | Open |
| ASM-008 | Routing split | Not set yet. Must be an explicit, documented assumption supported by task/workload rationale. | Assignment requires stated split and why. | Cost-engine design. | Open |
| ASM-009 | Savings interaction | Use sequential/cohort-level incremental savings rather than summing independent lever estimates. | Prevent overlapping traffic/token savings from being counted twice. | Final pricing mechanics research. | Open |
| ASM-010 | Domain/trademark | No availability or legal clearance claim is made. | Preliminary searches are not authoritative registry checks; historical domain references require current RDAP/WHOIS and trademark searches. | ICANN/RDAP and trademark searches completed. | Open |
| ASM-011 | DeepSeek model-count mismatch | Official DeepSeek API model-list/API schema reviewed on 2026-12-15 exposes two distinct current IDs (`deepseek-flash`, `deepseek-v4-pro`); do not fabricate a third or count retired aliases/thinking settings as models. | The assignment asks for flagship, mid-tier, and smallest model categories for every provider, but DeepSeek's published API inventory appears to have two SKUs. Record a transparent best-effort exception and recheck before submission. | A third distinct current DeepSeek API model is officially listed. | Open / PRD coverage gap |
| ASM-012 | Price effective dates | Store `checkedAt`, `effectiveFrom`, and optional `effectiveTo`; recheck all rates before final submission. | Several provider pages publish scheduled changes and provider model lifecycles change frequently. | Any price/model change or final catalogue freeze. | Adopted for research |
| ASM-013 | Publisher vs serving provider | Store separate `publisher` and `servingProvider` fields. A Together-hosted model is priced using Together's rate card. | Hosted providers serve models from multiple publishers; provider and model owner are not interchangeable. | Architecture/schema design. | Adopted for research |
| ASM-014 | Cache eligibility vs cache hits | Repeated-prefix share is an estimate of potentially reusable input, not a guaranteed cache-hit rate. Model potential savings with provider constraints and an explicit cache-hit assumption/uncertainty label. | Cache hits depend on matching prefixes, model behavior, TTL, token minimums, and provider cache semantics. | Cost-engine schema and calculation design. | Open |
| ASM-015 | DeepSeek time-dependent prices | If user does not provide peak traffic share, display an off-peak/peak estimate range instead of inventing a time distribution. | DeepSeek documents different peak/off-peak prices while the mandatory workload fields do not capture timing. | Workload input/results contract. | Open |
| ASM-016 | Batch/cache stacking | Stack only when an official provider statement or model-specific combined pricing table supports it. Anthropic explicitly supports stacking; apply provider-specific published combined rates elsewhere. | A generic additive discount can materially overstate savings. | Provider documentation confirms stacking or a combined rate. | Conservative rule adopted |
| ASM-017 | Hosted open-weight licence | Confirm the original publisher's licence/weights availability before marking a Together-hosted candidate as open-weight in the UI. | Hosted catalogue presence does not establish an open model licence. | Open-weight shortlist freeze. | Open |

## Decision record template

| ID | Date | Decision | Alternatives considered | Evidence/rationale | Consequences | Revisit trigger |
|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — |
