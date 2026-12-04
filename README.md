# Nevermore Estates

*Some homes are never really empty.*

A real estate site that sells haunted houses. It is a working product (search, filters, sort, listings, booking) wearing a dark, funny, animated cartoon-haunted costume. Built for **Kiroween 2026, Costume Contest**.

**Live:** `<add your Vercel URL here>`

## What is in it
- **Five haunted properties** with 25 named residents, each with a backstory, temperament, cause of death, active hours and a seller disclosure.
- **Listings** with search, filters (era, scare level, ghost count, price, active after midnight) and sort. The state lives in the URL, so a search is shareable.
- **A 3D house on every detail page.** Orbit the exterior, step inside to a dollhouse cutaway, click a room to enter it, and move the time of night to see which residents are around. Falls back to a 2D room list if WebGL is unavailable.
- **Engraved resident portraits**, one per resident, drawn in code. The frame ring and the face show temperament, and a small stamp hints at how they died.
- **Booking** validated with zod and saved to `localStorage`.
- **Sound** made mostly with the Web Audio API, plus one recorded whisper. Whispers, footsteps and knocks come from ghosts that are really in the room.

## Notes for judges
- **Click "Enter if you dare"** on the landing page to start the sound. Nothing plays before that, by design. Use the sound button in the header to mute.
- **Try Faint of Heart** (header toggle). It hides the blood, turns off jump scares and spectral sounds, and softens the hostile faces. It is saved in `localStorage`.
- **Jump scares are opt-in**, inside a room, and never fire in Faint of Heart or with reduced motion.
- **Spooky means something.** The blood on a card is a gauge: one streak per scare level, and none on a friendly house. A ghost's color is its temperament: red hostile, green lonely, amber mischievous.
- **Try this path:** Listings, search "lighthouse", open it, "Step inside, if you dare", move the time of night, click the Lantern Room, then book a viewing.
- **Reduced motion** (OS setting) turns off the boiling lines, parallax, camera moves and drips.

## Run it
```bash
cd frontend
npm install
npm run dev          # local dev server
npm test             # unit and property-based tests (Vitest + fast-check)
npm run typecheck
npm run lint
npm run build        # static build into dist/
npm run preview      # serve the build
npm run e2e          # Playwright smoke tests (builds and serves the app itself)
```
For `e2e`, install a browser once with `npx playwright install chromium`, or point at one you already have: `CHROMIUM_PATH=/usr/bin/chromium npm run e2e`.

Add `?3d=off` to any URL to force the 2D fallback, or `?3d=force` to force 3D on a slow machine.

## Deploy
It is a static site. On Vercel: import the GitHub repo, set **Root Directory** to `frontend`, and deploy. `frontend/vercel.json` rewrites every route to `index.html` so deep links and refreshes work. No environment variables are needed.

## Stack
React, Vite, TypeScript (strict), Tailwind CSS, three.js with React Three Fiber and drei, GSAP, Framer Motion, the Web Audio API, zod, Vitest, fast-check and Playwright. Frontend only, no backend and no database.

## Built with Kiro
The `.kiro/` folder holds steering docs, specs (requirements, design, tasks), hooks, MCP config and two custom agents (`art-director`, `qa-auditor`). See `KIRO_WRITEUP.md` and `KIRO_USAGE_LOG.md`.

## Accessibility
Sound never autoplays and a mute button is always visible. Faint of Heart and `prefers-reduced-motion` are respected by every animated part. No effect flashes more than three times a second and none covers the full screen. Focus rings are visible and the filters, booking and house tour work from the keyboard.

## Assets and license
MIT, see `LICENSE`. Every external asset is logged in `ASSETS.md`. All houses, portraits, illustrations and effects are original and drawn or synthesized in code. The one recording is a whisper sound effect generated with [ElevenLabs](https://elevenlabs.io) (free plan, credited here and in the site footer).
