# Kiro usage log

Running log for the Kiroween 2026 write-up. Append as we build.

## Task log
- 2026-12-03 | Phase 0 | Kiro (CLI) turned the master brief (`AGENTS.MD`) into 8 steering docs, 10 EARS specs (requirements, design, tasks), 6 hooks and MCP config in one session. Surprise: reading the design mockups exposed conflicts with the brief (fonts, seed data, hotlinked AI images, amber overuse), so we resolved them first and encoded the decisions in `design-system.md` and `AGENTS.MD` before any code.
- 2026-12-03 | data-layer + filter-engine | Kiro scaffolded Vite + React + TS (strict), zod schemas, seed, filter engine, URL params and viewing submission. 44 tests pass, including 7 property groups (subset, monotonic, conjunction, idempotence, sort + set preservation, search safety, booking validation) plus URL round-trip. Surprise: the brief asked for 3 to 7 residents per property, but Hollowmere has only 2 ghosts, so the schema now says 2 to 7 and never more than `ghostCount`. No PBT bug caught yet; the first runs passed.
- 2026-12-03 | listings-page, property-detail, booking-flow, ghost-component (partial) | Kiro built the design tokens (Tailwind + CSS variables), five original SVG houses, parametric ghost, filter bar with URL state, detail page, booking form and confirmation card. 56 tests pass (component tests with Testing Library plus a real-browser run on system Chromium: search, open property, book, reload confirmation, reduced-motion flag). Surprises: the Playwright MCP server cannot find Chrome on this machine (`/opt/google/chrome`), so screenshots used a direct Playwright script with `/usr/bin/chromium`. Screenshot review caught a heading bug ("The chronicles of Saint") and a mobile overlap between the disclosure stamp and its heading, both fixed.
- 2026-12-03 | landing-3d-scroll | Kiro built the r3f scene (manor from primitives, toon materials, instanced bats and fog, moon, stars, swaying tree, chimney ghost, For Sale sign), a pure camera-path function with 4 property-based checks (finite and bounded for any input including NaN, continuous, never moves closer while scrolling down, holds in the normal-scroll sections), GSAP ScrollTrigger scroll progress, the door-zoom "Enter if you dare" sequence with a synthesized creak, and a 2D fallback. Screenshots caught two real bugs a unit test would not: `body { background }` was painting over the fixed canvas (negative z-index sits under a body background when html also has one), and the first camera framing put the house behind the headline. Headless software GL trips the slow-device guard, which proved the fallback works; `?3d=force` and `?3d=off` exist for testing.
- 2026-12-03 | house-interiors-3d (phase 2) | Kiro built the other four houses from primitives: Hollowmere Cottage, Saint Ember Chapel, Marrow Point Lighthouse and Gallows Row Townhouse, each with an exterior, a room layout, ghost anchors and new props (altar, bell, lamp, radiator). The seed test "every resident has a room" and the anchor-count test now run for every layout, so a new house cannot ship half-wired. Screenshots caught a roof prism that was the wrong way round on the chapel and a four-floor lighthouse that was clipped by the camera, so the camera distance now follows the house height.
- 2026-12-03 | audio | Whispers became the main room sound (entry whisper plus a steady murmur, in empty and haunted rooms). Sound plan properties had to be rewritten on purpose ("an empty room never whispers" flipped). A recorded whisper (ElevenLabs, made by the owner) replaced the synth and plays as random 2 to 3.5 s slices through the same mute / Faint of Heart policy. Surprise: the first recording peaked at 0.04 (about -46 dBFS) and would have been inaudible, so it is loudness-normalized.
- 2026-12-03 | blood runs and portraits (no spec) | Kiro made the card blood trim run down the art (creeping streak, swelling bulb, falling drop, clipped so it never reaches text) and drew 25 engraved-style SVG resident portraits from per-resident specs. Both were done without a spec, and the art-director agent's later review flagged exactly what a spec would have forced up front: the streaks are seeded noise (they bleed on the "Friendly" Hollowmere card too), and the temperament ring colors conflict with the one-amber-accent rule.
- 2026-12-03 | custom agents | Kiro created `art-director` (read-only visual critic) and `qa-auditor` (report-only gate) in `.kiro/agents/` and ran both on the real repo.

## Decisions Kiro helped make
- **Backend dropped.** Kiro compared three options (full FastAPI, frontend-only, frontend-first with optional backend) on deploy risk (free-tier cold starts, ephemeral SQLite) and time. We went frontend-only. Specs, PBT plan and hooks were rewritten to match.

## Spec vs vibe coding
- **With a spec:** `house-interiors-3d` required a room for every resident and ghost anchors inside their rooms. Those became tests that run for every layout, so adding four more houses was mostly data plus an exterior, and a missing resident or an anchor outside a room failed immediately.
- **Without a spec:** the blood-run trim and the engraved portraits were requested in a sentence and built directly. They look good, but the art-director review then found what a spec's requirements step would have caught: streaks that mean nothing (the product rule is "spooky must mean something") and ring colors that clash with the palette rules. Tests passed on both, because the tests checked the numbers, not the intent.

## MCP servers
- context7: configured in `.kiro/settings/mcp.json` for current library docs. (Add one concrete lookup you used.)
- playwright: configured, but the server could not find Chrome on this machine (`/opt/google/chrome`). Browser checks and screenshots used a direct Playwright script with system Chromium instead.
- fetch: configured for reading web pages. (Add one concrete use.) Note: audio.com sits behind a Cloudflare challenge, so a recording had to be supplied as a file.

## Powers
- No Powers were installed or used in this project.

## Hooks: what they caught
- Six hooks are configured in `.kiro/hooks/`: test-on-change, palette police, reduced-motion guard, microcopy check, asset license log and usage-log reminder. (Add one concrete moment a hook flagged something. I could not verify that from the repo.)

## PBT: bugs caught that example tests missed
- No production bug has been caught by a property yet; most properties passed on the first run, so far they act as guardrails.
- They did act as change detectors: when the product decision flipped (whispers in every room), the old sound-plan properties ("an empty room never whispers", "hostile ghosts never whisper") failed immediately and pointed at the exact behavior being changed. The new properties encode the new rule.
- Property tests also pin down the numbers behind generated art: blood-streak lengths stay inside the card art for any seed, and audio slices stay inside the recording for any length, including NaN and Infinity.

## Custom agents
- `art-director` (`.kiro/agents/art-director.md`, read-only): reviewed the portraits and the card blood trim against `design-system.md`. It found streaks that carry no meaning, a conflict between temperament ring colors and the one-accent rule, a pointer listener per portrait that re-renders every frame, an off-scale font size, background hatch that is too thin at small sizes, and a squashed border on the scaled streak. Everything is a concrete file and line.
- `qa-auditor` (`.kiro/agents/qa-auditor.md`, report-only): ran typecheck, lint, tests and build (all pass: 192 tests) and produced a pass/fail table. It found a missing `KIRO_WRITEUP.md`, a stale README, no Playwright smoke test, `favicon.svg` missing from `ASSETS.md`, `lib/` files that import React or the DOM, and a whoosh sound that plays under Faint of Heart.

## Submission answer: how the project meets the Kiro requirement
Kiro drove the whole build. I used **Kiro CLI** as my build environment. It wrote the code, ran the tests, typechecker and linter, and used a browser for screenshots. It kept the specs and this log up to date. The order was always steering first, then specs, hooks and agents, then code, tests and screenshots.

**Steering** (`.kiro/steering/`, 8 docs). Product, design system, accessibility, tech stack, project structure, audio, testing and hackathon rules. They are always-on rules. Every task followed the same palette tokens, type scale, "spooky must mean something" rule, frontend-only constraint and accessibility checklist (reduced motion, Faint of Heart, mute). When a rule had to change, the steering doc changed with it.

**Specs** (`.kiro/specs/`, 11 specs). Each feature has EARS requirements, a design and a task list: data layer, filter engine, listings, property detail, booking, ghost component, 3D landing, audio, accessibility, house interiors in 3D, and deploy. The house-interiors spec required a room for every resident, and that became tests run for every house. That is why adding four more 3D houses was mostly data plus an exterior. Features I built without a spec (the blood trim and the portraits) later needed fixes that a spec would have caught up front.

**Hooks** (`.kiro/hooks/`, 6). Test-on-change runs the suite when `lib/` changes. Palette police checks edited components against the design-system palette. Reduced-motion guard checks that new animation, camera moves, flashes and sounds respect reduced motion, Faint of Heart and mute. Microcopy check flags generic UI text such as "Submit". Asset license log asks for a source and licence when a file is added to `public/`. Usage-log reminder appends to this log after each spec task.

**Custom agents** (`.kiro/agents/`). `art-director` is a read-only visual critic. It judges art and UI against the design system, and its review led to real fixes: blood tied to scare level, one shared pointer listener for the portraits, and a trail animation that no longer squashes its border. `qa-auditor` is a report-only gate that runs typecheck, lint, tests and build. It also checks accessibility, the submission checklist and asset coverage. Its audit led to a Playwright smoke suite, `lib/` made pure again, the whoosh sound gated under Faint of Heart, and a complete README.

**MCP** (`.kiro/settings/mcp.json`). Context7 serves current library docs. Playwright automates the browser. Fetch reads web pages. The Playwright MCP server could not find Chrome on my machine, so I ran Playwright directly against system Chromium for screenshots and checks.

**Property-based testing** (fast-check with Vitest). Properties cover filtering, sorting, search safety, ghost schedules across midnight, the jump-scare policy, sound planning, booking validation, the camera path, blood-streak generation and audio slicing. Most pass on the first run, so they act as guardrails. They also work as change detectors: when whispers became the main room sound, the old sound-plan properties failed at once and pointed at exactly that change. About 190 tests in total.

**Powers.** No Powers were used.
