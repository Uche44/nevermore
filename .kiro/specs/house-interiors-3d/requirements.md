# Requirements: 3D houses and dollhouse interiors

The five properties become 3D models built in code from primitives, shown on the property detail page. Listing cards keep their 2D SVG houses. From the 3D house the user opens a dollhouse cutaway, then enters a room to look around, meet ghosts and hear positional sound.

Status: **draft, awaiting approval.**

Decisions (from the user): dollhouse interiors; 3D on the detail page only; everything built in code; all five houses get interiors; jump scares are in scope.

## Exterior

1. THE SYSTEM SHALL render each property's 3D house on its detail page from primitives with toon material and ink outlines, with a distinct silhouette, color accent and one special feature per house, and no downloaded models.
2. WHEN the user drags THE SYSTEM SHALL orbit the house within limits. THE SYSTEM SHALL idle (breathing, blinking windows, swaying props) when motion is allowed.
3. THE SYSTEM SHALL keep the 2D SVG house on listing cards and as the detail-page fallback.

## Dollhouse

4. WHEN the user clicks the house or "Step inside" THE SYSTEM SHALL open a cutaway showing every room of that house, each labelled.
5. THE SYSTEM SHALL give every house 3 to 5 rooms, built from a shared furniture kit with per-house variation.
6. WHEN the user clicks a room (or activates it by keyboard) THE SYSTEM SHALL move the camera into it. The user can look around within limits and click hotspots. A back control returns to the dollhouse.

## Ghosts carry information

7. THE SYSTEM SHALL place each known resident in a room, colored by temperament (hostile `--blood-wet`, lonely `--rot`, mischievous `--candle`).
8. THE SYSTEM SHALL show a time-of-night control. Residents appear only while the chosen hour is inside their `activeHours` (wrapping past midnight when end < start).
9. WHEN the user clicks a ghost THE SYSTEM SHALL show its card: name, year of death, cause, temperament, active hours.
10. THE SYSTEM SHALL show at most `ghostCount` ghosts in a house and mark unaccounted ghosts as "unconfirmed" rather than inventing residents.

## Sound

11. THE SYSTEM SHALL play positional (panned) synthesized sounds per room: room tone, creaks, whispers, footsteps. THE SYSTEM SHALL NOT start audio before the explicit click and SHALL honor mute.
12. THE SYSTEM SHALL offer opt-in jump scares (default off, set with a visible control, persisted). A jump scare is a sudden ghost pop plus a sting. Never full-screen flashing, at most 3 flashes per second, and a cooldown of at least 20 seconds.

## Accessibility and Faint of Heart

13. IN Faint of Heart mode THE SYSTEM SHALL show warmer light, friendly ghosts, no blood, no jump scares and no spectral sounds.
14. IF prefers-reduced-motion is set THEN camera moves SHALL be instant cuts or fades and idle animation SHALL stop.
15. THE SYSTEM SHALL be fully keyboard-operable (rooms, ghosts, time control, back) and describe the current room, visible ghosts and hour in an aria-live region.
16. IF WebGL is unavailable, the device is slow, or the viewport is narrow THEN THE SYSTEM SHALL show a 2D interior fallback: a room list with the same ghost cards, time control and sounds.

## Performance

17. THE SYSTEM SHALL lazy-load the interior code, mount only the current room, instance repeated props, cap pixel ratio at 1.5 to 2, and pause when the tab is hidden.

## Voice

18. All microcopy (buttons, hints, empty rooms, errors) SHALL be in character. An empty room at the chosen hour reads like "Nothing here. Or maybe something is, and it doesn't want to be found."
