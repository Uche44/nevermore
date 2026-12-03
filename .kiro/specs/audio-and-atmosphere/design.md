# Design: Audio and atmosphere

`audio/SoundManager.ts` (singleton, `unlock()`, `play(name)`, `setMuted`, reads Faint state), `audio/synth.ts` (one function per effect), `audio/ambience.ts` (Howler loop), `useSound` hook. `components/Atmosphere.tsx` (grain canvas/SVG + vignette), `BoilingFilter.tsx` (SVG defs, interval reseed paused when hidden or reduced), `BloodDripTrim`. A `SettingsContext` holds `muted`, `faint`, `reducedMotion`.
