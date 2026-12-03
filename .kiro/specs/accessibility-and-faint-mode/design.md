# Design: Accessibility and Faint of Heart mode

Uses the `SettingsContext` from audio-and-atmosphere. `useMotionAllowed()` = `!reducedMotion && !faintLowMotion`. CSS: a `data-faint` and `data-reduced-motion` attribute on `<html>` lets styles switch off animations globally. `FaintToggle` is a `role="switch"` button. A skip-link is the first focusable element.
