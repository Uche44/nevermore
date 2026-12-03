# Requirements: Property detail

House illustration, ghost panel, backstory, known residents, seller disclosure stamp, sticky booking panel and similar listings. Reference: `design/nevermore_estates_blackwood_manor_detail`.

Status: **draft, awaiting approval** (build order 4 of 10).

## Content

1. WHEN the user opens /properties/:id THE SYSTEM SHALL show name, price, beds, baths, year, location, tagline, scare skull meter and ghost count.
2. THE SYSTEM SHALL show a two-paragraph backstory in EB Garamond with a drop cap.
3. THE SYSTEM SHALL list every known resident as a ghost card with name, year, cause, temperament color and active hours.

## Disclosure

4. THE SYSTEM SHALL render the seller disclosure in a dashed Space Mono box with a rotated stamp.
5. WHEN the disclosure scrolls into view THE SYSTEM SHALL animate the stamp landing and play a stamp sound, unless reduced motion or mute applies.

## Booking and navigation

6. THE SYSTEM SHALL keep a booking panel sticky on desktop and fixed at the bottom on mobile.
7. THE SYSTEM SHALL show up to three other properties as similar listings.
8. WHEN the id is unknown THE SYSTEM SHALL show the in-character 404 room with a way home.

