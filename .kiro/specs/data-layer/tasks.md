# Tasks: Data layer

- [x] Define zod schemas and inferred types
- [x] Write the five properties (backstories, residents, disclosures) in `seed.ts`
- [x] Unit test: seed parses against the schema, residents 2 to 7 and never more than ghostCount, five properties, ghostCount matches spec
- [x] Implement `getProperties`, `getProperty`
- [x] Implement URL param parse/serialize with zod
- [x] Implement `submitViewing` with injectable storage
- [x] **PBT:** random invalid viewing payloads never throw and never save (fast-check)
- [x] **PBT:** URL params round-trip (serialize then parse equals input) for valid params
