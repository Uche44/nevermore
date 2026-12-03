# Nevermore Estates

*Some homes are never really empty.*

A real estate listings site that sells haunted houses. Search, filter, sort, open a property, and book a viewing, all wearing a dark, funny, animated cartoon-haunted costume. Built for Kiroween 2026 (Costume Contest).

Status: Phase 0 done (Kiro setup). App code is not started yet.

## Stack
React, Vite, TypeScript, Tailwind, three.js (react-three-fiber), GSAP, Framer Motion, Howler, zod, Vitest, fast-check, Playwright. Frontend only, no backend.

## Run (once the app is scaffolded)
```bash
cd frontend
npm install
npm run dev      # local dev server
npm test         # unit + property-based tests
npm run build    # static build
```

## Kiro setup
The `.kiro/` folder holds steering docs, specs (requirements, design, tasks), hooks and MCP config. See `KIRO_USAGE_LOG.md`.

## Accessibility
Sound never autoplays. A mute button is always visible. "Faint of Heart" mode tones down blood and motion. `prefers-reduced-motion` is respected.

## License
MIT. See `LICENSE`. External assets are listed in `ASSETS.md`.
