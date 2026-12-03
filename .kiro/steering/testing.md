---
inclusion: fileMatch
fileMatchPattern: "**/*.test.*"
---
# Testing

- Vitest for unit tests. Test behavior, not implementation.
- **Property-based tests (fast-check) for the filter/sort engine and the booking schema.** Required properties:
  1. Subset: any filter set returns a subset of all properties.
  2. Monotonic ghost filter: raising `minGhosts` never increases the count.
  3. Conjunction: filters A then B equals B then A.
  4. Idempotence: applying the same filter twice equals once.
  5. Sort correctness: scariest-first is non-increasing by scare; price low to high is non-decreasing; sorting preserves the set (no loss, no duplicates).
  6. Search safety: any random string as `q` never throws and returns a subset.
  7. Booking validation: random invalid payloads are rejected by the zod schema (result with errors, never thrown), and nothing is saved.
- PBT files are named `*.pbt.test.ts`. Use at least 100 runs. Keep failing seeds as regression examples.
- Log any bug PBT caught that example tests missed in `KIRO_USAGE_LOG.md`.
- Playwright: one smoke test covering search, filter, open a property, book, confirmation.
