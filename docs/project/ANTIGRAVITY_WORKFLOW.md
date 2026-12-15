# Antigravity Agent Workflow

## Purpose

Use Antigravity agents to accelerate scoped implementation while keeping engineering decisions, quality, and authorship accountable to the project owner.

## Roles

### ChatGPT — research and engineering specification
- Interpret the supplied PRD.
- Research current provider, pricing, benchmark, and technical facts when needed.
- Draft architecture and data contracts.
- Define acceptance criteria and test cases.
- Produce precise, bounded Antigravity prompts.
- Review agent reports and reason about failures or trade-offs.

### Antigravity — implementation agents
- Implement only the package and files explicitly assigned.
- Read the relevant project documents before changing code.
- Follow existing types, interfaces, architecture, and conventions.
- Add or update tests with implementation.
- Do not silently broaden scope or change architecture.
- Report files changed, design decisions, tests run, results, and known limitations.

### Project owner
- Supplies prompts to Antigravity.
- Reviews diffs and generated code.
- Runs tests and verifies behavior locally/against deployment.
- Rejects unsupported claims or unverified completion reports.
- Updates documentation/build log and makes the final Git commit.

## Standard execution cycle

1. Research requirement and dependencies.
2. Write/approve a specification.
3. Define a package with a single clear goal.
4. Give Antigravity the relevant context and exact files in scope.
5. Specify acceptance criteria, tests, non-goals, and completion-report format.
6. Run the agent on the local repository.
7. Inspect the diff and ensure only intended files changed.
8. Run lint, type-check, relevant unit/integration tests, and manual checks.
9. Fix or re-prompt on failures; do not mark done based only on the agent's claim.
10. Update docs and BUILD_LOG with actual outcomes.
11. Commit with a meaningful Conventional Commit message.
12. Update docs/project/REQUIREMENTS_TRACEABILITY.md with evidence and status.

## Prompt template

```text
ROLE
You are the [specific engineering role] working on ModelCents.

CONTEXT
Read README.md, docs/project/ROADMAP.md, docs/project/REQUIREMENTS_TRACEABILITY.md, ARCHITECTURE.md (if present), AGENTS.md, and the specified relevant files.

TASK
Implement only: [one bounded package].

IN SCOPE
- [exact functionality]
- [exact files/modules]

OUT OF SCOPE
- [explicit non-goals]
- Do not implement later packages or optional bonuses.

CONSTRAINTS
- Follow the existing stack and TypeScript conventions.
- Do not introduce secrets or call an LLM from the browser.
- Do not use an LLM for deterministic calculations/recommendations.
- Do not invent pricing, benchmarks, provider capabilities, or product behavior.
- Preserve existing APIs/types unless a change is specified.

ACCEPTANCE CRITERIA
- [observable criterion]
- [observable criterion]

TESTS
- Add/update tests for [scenarios].
- Run [exact commands, once stack is finalized].
- Report actual command output; never claim tests passed if not run.

COMPLETION REPORT
1. Summary
2. Files changed
3. Decisions made
4. Tests/commands run and actual results
5. Known limitations/blockers
6. Requirements IDs addressed
7. Follow-up work (do not implement without authorization)
```

## Multi-agent coordination rules

- Parallel agents may work only on independent packages with agreed interfaces.
- Do not let multiple agents edit the same file simultaneously.
- One integration owner reconciles branches/diffs.
- The cost engine and shared schemas require a single source of truth.
- Agent-generated pricing or benchmark data must be independently checked against sources.
- The project owner performs final commits after review.

## Prohibited workflow shortcuts

- One-shot generation of the entire application.
- Accepting an agent's completion summary without inspecting code/tests.
- Using fabricated test output, interview notes, or research.
- Letting agents change dependencies or architecture without documenting the reason.
- Committing secrets, local environment files, or unverified generated data.
