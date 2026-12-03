# Design: Data layer

## Modules
- `lib/schemas.ts`: zod schemas (`ResidentSchema`, `PropertySchema`, `ViewingInputSchema`, `FilterParamsSchema`), inferred types.
- `lib/seed.ts`: the five properties as a `Property[]`, parsed through `PropertySchema` on import in tests.
- `lib/data.ts`: `getProperties(params)`, `getProperty(id)`, thin wrappers over `lib/filter.ts`.
- `lib/viewings.ts`: `submitViewing(input)` returns a discriminated result `{ ok: true, booking } | { ok: false, errors }`. Storage behind an interface so tests use an in-memory fake.
- `lib/urlParams.ts`: parse/serialize filter params with zod.

## Decisions
- Types come from zod (`z.infer`), one source of truth.
- Result objects instead of exceptions for validation.
- Seed text follows AGENTS.MD section 11; the mockups' data is ignored.
