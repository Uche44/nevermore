# Requirements: Listings page

Search plaque, filter chips, sort dropdown and five animated property cards. Layout reference: `design/nevermore_estates_property_listings`.

Status: **draft, awaiting approval** (build order 3 of 10).

## Search and filters

1. WHEN the user types in the search plaque THE SYSTEM SHALL update the results as they type (debounced) and write q to the URL.
2. WHEN the user changes a filter chip, slider or toggle THE SYSTEM SHALL update results and the URL, and play a paper-rustle sound if audio is enabled.
3. THE SYSTEM SHALL provide controls for ghost count, max price, scare level, era, after midnight, and sort, all reachable and operable by keyboard.
4. WHEN the user clicks 'Clear' THE SYSTEM SHALL reset all filters.

## Cards

5. THE SYSTEM SHALL render each result as a card with illustration, name, price, era/location, beds/baths, skull meter, ghost count, tagline and a link to its detail page.
6. WHEN the user hovers a card THE SYSTEM SHALL squash-and-stretch it and play a boing, unless reduced motion or mute applies.
7. WHERE Faint of Heart is on THE SYSTEM SHALL hide blood drips on cards.

## Empty state

8. WHEN no property matches THE SYSTEM SHALL show: "Nothing here. Or maybe something is, and it doesn't want to be found." with a control to clear filters.
9. WHILE results are updating THE SYSTEM SHALL announce the result count to screen readers via a live region.

