---
inclusion: always
---
# Accessibility

- Respect `prefers-reduced-motion`: disable boiling lines, parallax and camera dolly; show static frames.
- **Faint of Heart** toggle in the header: reduces blood (drips hidden), hides jump scares, lowers motion and spectral sounds. Persist in `localStorage`. It is a state in the app, readable by every animated component.
- Sound: **never autoplay**. Audio starts only after an explicit click ("Enter if you dare"). A mute button is always visible. Mute persists.
- No rapid strobing: max 3 flashes per second, none full-screen.
- Visible focus outlines (bone). Filters and booking fully keyboard-navigable.
- Alt text on illustrations (decorative ones get `alt=""` or `aria-hidden`).
- Text contrast 4.5:1 minimum. Never `--blood-dry` for small text.
- Any new animation, camera move, flash or sound must check all three: reduced motion, Faint of Heart, mute.
