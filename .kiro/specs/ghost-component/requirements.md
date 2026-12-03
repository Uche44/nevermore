# Requirements: Ghost component

One parametric SVG ghost used for every resident.

Status: **draft, awaiting approval** (build order 7 of 10).

## Rendering

1. THE SYSTEM SHALL render a ghost from props: body shape, eyes, mouth, accessory and color.
2. THE SYSTEM SHALL derive color from temperament: hostile = wet red, lonely = rot green, mischievous = candle amber.
3. THE SYSTEM SHALL derive a stable look from a resident id so the same resident always looks the same.

## Behavior

4. WHILE the ghost is visible THE SYSTEM SHALL play an idle animation chosen by temperament (hostile: jittery, lonely: slow drift, mischievous: bob and wink).
5. WHEN the cursor moves THE SYSTEM SHALL turn the eyes toward the cursor, within a limited range.
6. WHERE reduced motion is set or Faint of Heart is on THE SYSTEM SHALL show a static pose with no eye tracking, and hostile ghosts SHALL look neutral.

## Accessibility

7. THE SYSTEM SHALL provide an accessible name (resident name and temperament) or be hidden from assistive tech when decorative.

