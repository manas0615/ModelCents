# ModelCents — LLM Prompts and Output Schema

> The assignment requires the full prompt(s), output schema, rationale, and failed prompt attempts. This file will contain the exact prompts used in the application, not a summary.

## 1. Extraction use case

The LLM is used only to convert a user's plain-English workload description into candidate structured workload lines. The LLM does not calculate costs, choose recommendations, or make deterministic pricing decisions.

## 2. System prompt

Pending implementation and testing. Paste the exact version shipped to production here.

## 3. User prompt template

Pending implementation and testing. Paste the exact template shipped to production here.

## 4. Output schema

Pending architecture/schema selection. The final schema must cover all workload fields and explicitly distinguish user-provided values, inferred values, and unknown values requiring confirmation.

## 5. Validation

Document structural JSON/schema validation and domain validation (provider/model membership, positive request count, non-negative token volumes, allowed task/quality enums, and bounded percentages). No cost calculation may run until the user has reviewed and accepted the extracted values.

## 6. Prompt design rationale

To be completed from actual prompt iterations.

## 7. Failed inputs and iterations

Record a real input that broke an early prompt version, the observed invalid output, why validation caught it, and the exact change that fixed it. Required for RETRO.md question 3.

## 8. Privacy and safety

Do not send contact details or unnecessary sensitive content to the LLM. Define input length, retention, timeout, and provider handling in architecture documentation.
