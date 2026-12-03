# Tasks: Accessibility and Faint of Heart mode

- [x] `FaintToggle` component and persistence
- [x] `html` data attributes and global CSS switches
- [x] `useMotionAllowed` hook and migration of animated components
- [x] Global focus-ring styles
- [x] Skip link and landmarks
- [x] Contrast audit of tokens (`lib/contrast.ts` + test; 4 prescribed pairs fall below 4.5:1, see KNOWN_LOW_CONTRAST)
- [x] **PBT:** `motionAllowed(settings)` is false whenever reducedMotion is true, for all settings combinations
- [ ] Playwright check: emulate reduced motion, no animations running
- [ ] Keyboard-only walkthrough of filters and booking
