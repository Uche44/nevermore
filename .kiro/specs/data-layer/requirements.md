# Requirements: Data layer

Typed seed data for the five properties, zod schemas, and a client-side data access module. No backend.

Status: **approved, implemented** (build order 1 of 10).

## Property data

1. WHEN the app loads THE SYSTEM SHALL expose exactly five properties from a bundled typed seed module.
2. WHEN a property is read THE SYSTEM SHALL provide id, name, tagline, price, beds, baths, builtYear, era, location, scareLevel (1 to 5), ghostCount, a two-paragraph backstory, a disclosure, and 2 to 7 known residents (never more than ghostCount).
3. WHEN a resident is read THE SYSTEM SHALL provide name, yearOfDeath (or unknown), cause, temperament (hostile | lonely | mischievous) and activeHours.
4. THE SYSTEM SHALL validate the seed module against a zod schema at test time and fail the build on any invalid record.

## Querying

5. WHEN getProperties is called with params { q, minGhosts, maxPrice, scare, era, afterMidnight, sort } THE SYSTEM SHALL return the filtered, sorted list using the pure filter engine.
6. WHEN a user filters by minGhosts=N THE SYSTEM SHALL return only properties with ghostCount >= N.
7. WHEN getProperty is called with an unknown id THE SYSTEM SHALL return undefined and the UI SHALL show the in-character not-found page.
8. WHEN filter params are present in the URL query string THE SYSTEM SHALL parse them with zod and ignore invalid values.

## Viewings

9. WHEN submitViewing receives valid input (name, email, date, party size, acknowledgment checked) THE SYSTEM SHALL save the booking to localStorage and return a confirmation record with a dossier reference.
10. WHEN submitViewing receives invalid input THE SYSTEM SHALL return field-level errors, SHALL NOT throw, and SHALL NOT save anything.

