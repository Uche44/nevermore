# Requirements: Landing 3D scroll

Hero and scroll choreography over a fixed r3f canvas: a cartoon manor on a hill at night, built from primitives. Reference: `design/nevermore_estates_home` (layout) and AGENTS.MD section 10.

Status: **draft, awaiting approval** (build order 6 of 10).

## Scene

1. THE SYSTEM SHALL render a fixed Canvas with a crooked manor, big pale moon, one amber lit window, leaning chimney with a peeking ghost, swaying bare tree, looping bats, "For Sale" sign and flat fog layers, using toon materials and ink outlines and no downloaded models.
2. THE SYSTEM SHALL idle: house breathes, windows blink (max 3 flashes per second, never full screen), tree sways, bats loop.

## Choreography

3. WHEN the user scrolls down through the hero THE SYSTEM SHALL dolly the camera back while the text recedes into fog.
4. WHILE the user is in the featured listing and residents sections THE SYSTEM SHALL scroll normally with the camera holding (slight drift).
5. WHEN the user scrolls through the five properties THE SYSTEM SHALL dolly back again and scale cards down into fog.
6. WHEN the user reaches the booking call to action THE SYSTEM SHALL show a wide final shot with the amber window lit.

## Enter

7. WHEN the user clicks "Enter if you dare" THE SYSTEM SHALL unlock audio, play the door creak, zoom toward the door, then scroll to the content.

## Performance and fallback

8. THE SYSTEM SHALL cap pixel ratio at 1.5 to 2, instance bats and fog, and pause when the tab is hidden.
9. IF WebGL is unavailable, the device is slow, the viewport is mobile, or prefers-reduced-motion is set THEN THE SYSTEM SHALL show a static 2D SVG fallback of the manor with no camera motion.

