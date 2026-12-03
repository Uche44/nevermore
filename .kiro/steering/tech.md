---
inclusion: always
---
# Tech

**Frontend only. No backend, no database.** Do not add one without asking.

| Layer | Choice |
|---|---|
| App | React + Vite + TypeScript (strict) |
| Styling | Tailwind CSS + CSS variables for design tokens |
| 3D | three.js via `@react-three/fiber`, `@react-three/drei` (Outlines, ScrollControls, Html), `@react-three/postprocessing` |
| Animation | GSAP (+ ScrollTrigger) for scroll and sequences; Framer Motion for UI micro-interactions |
| Audio | Howler.js + Web Audio API synthesized fallbacks |
| Data | Typed seed module bundled in the app |
| Validation | zod (booking form, filter params). Infer TS types from schemas |
| Testing | Vitest + fast-check (PBT), Playwright (smoke) |
| Deploy | Static site on Vercel (Netlify or GitHub Pages as fallback) |

Bookings validate with zod and save to `localStorage`.

## Code standards
- TypeScript strict, no `any`, no unchecked casts.
- Small components. One responsibility each.
- Filtering, sorting and search are **pure functions** in `frontend/src/lib/`, no React imports, fully testable.
- No new dependency without a reason. Prefer what is in the table.
- Conventional commits: `feat:`, `fix:`, `chore:`, `docs:`. Small and frequent.

## Scripts (frontend/package.json)
`dev`, `build`, `preview`, `test` (vitest run), `test:watch`, `lint`, `typecheck`, `e2e` (playwright).

## Performance
Cap pixel ratio at 1.5 to 2, low draw calls, instancing for repeated meshes, pause animation when the tab is hidden, 2D fallback if WebGL fails or the device is slow. Target 60 fps on a mid-range laptop.
