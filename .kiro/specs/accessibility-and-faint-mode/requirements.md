# Requirements: Accessibility and Faint of Heart mode

Reduced motion, Faint of Heart, focus and keyboard support across the app.

Status: **draft, awaiting approval** (build order 9 of 10).

## Faint of Heart

1. WHEN the user toggles Faint of Heart in the header THE SYSTEM SHALL reduce blood, hide jump scares, lower motion and mute spectral sounds, and persist the choice.
2. THE SYSTEM SHALL show the toggle with the jack-o'-lantern (off) and cheerful rot-green (on) states and an accessible name and pressed state.

## Reduced motion

3. WHERE prefers-reduced-motion is set THE SYSTEM SHALL disable boiling lines, parallax and camera dolly, and show static frames.
4. WHEN the OS setting changes at runtime THE SYSTEM SHALL update without reload.

## Keyboard and contrast

5. THE SYSTEM SHALL show a visible bone-colored focus ring on every interactive element.
6. THE SYSTEM SHALL meet 4.5:1 contrast for text, and SHALL NOT use --blood-dry for small text.
7. THE SYSTEM SHALL NOT flash more than 3 times per second, and never full screen.
8. THE SYSTEM SHALL provide alt text for meaningful illustrations and mark decorative ones aria-hidden.

