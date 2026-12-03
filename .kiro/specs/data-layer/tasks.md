# Tasks: Data layer

- [ ] Define zod schemas and inferred types
- [ ] Write the five properties (backstories, residents, disclosures) in `seed.ts`
- [ ] Unit test: seed parses against the schema, residents 3 to 7, five properties, ghostCount matches spec
- [ ] Implement `getProperties`, `getProperty`
- [ ] Implement URL param parse/serialize with zod
- [ ] Implement `submitViewing` with injectable storage
- [ ] **PBT:** random invalid viewing payloads never throw and never save (fast-check)
- [ ] **PBT:** URL params round-trip (serialize then parse equals input) for valid params
