# Requirements: Filter engine

Pure shared logic for search, filter and sort in `frontend/src/lib/filter.ts`, with property-based tests. PBT is enabled for this spec.

Status: **draft, awaiting approval** (build order 2 of 10).

## Search

1. WHEN q is a non-empty string THE SYSTEM SHALL match case-insensitively against name, tagline, location, era and resident names.
2. WHEN q is any string, including unicode, regex characters or very long input, THE SYSTEM SHALL NOT throw and SHALL return a subset of all properties.

## Filters

3. WHEN minGhosts=N THE SYSTEM SHALL keep properties with ghostCount >= N.
4. WHEN maxPrice=P THE SYSTEM SHALL keep properties with price <= P.
5. WHEN scare=S THE SYSTEM SHALL keep properties with scareLevel >= S.
6. WHEN era is set THE SYSTEM SHALL keep properties whose era bucket matches.
7. WHEN afterMidnight is true THE SYSTEM SHALL keep properties having at least one resident whose active hours include 00:00 to 04:00.
8. THE SYSTEM SHALL combine all active filters with AND.

## Sorting

9. WHEN sort is scariest THE SYSTEM SHALL order by scareLevel descending, ties by ghostCount descending, then name.
10. WHEN sort is price-asc THE SYSTEM SHALL order by price ascending, ties by name.
11. THE SYSTEM SHALL support price-desc, ghosts-desc and oldest. Sorting SHALL be stable and SHALL NOT add, drop or duplicate items.

