# Kiro usage log

Running log for the Kiroween 2026 write-up. Append as we build.

## Task log
- 2026-12-03 | Phase 0 | Kiro (CLI) turned the master brief (`AGENTS.MD`) into 8 steering docs, 10 EARS specs (requirements, design, tasks), 6 hooks and MCP config in one session. Surprise: reading the design mockups exposed conflicts with the brief (fonts, seed data, hotlinked AI images, amber overuse), so we resolved them first and encoded the decisions in `design-system.md` and `AGENTS.MD` before any code.
- 2026-12-03 | data-layer + filter-engine | Kiro scaffolded Vite + React + TS (strict), zod schemas, seed, filter engine, URL params and viewing submission. 44 tests pass, including 7 property groups (subset, monotonic, conjunction, idempotence, sort + set preservation, search safety, booking validation) plus URL round-trip. Surprise: the brief asked for 3 to 7 residents per property, but Hollowmere has only 2 ghosts, so the schema now says 2 to 7 and never more than `ghostCount`. No PBT bug caught yet; the first runs passed.
- 2026-12-03 | listings-page, property-detail, booking-flow, ghost-component (partial) | Kiro built the design tokens (Tailwind + CSS variables), five original SVG houses, parametric ghost, filter bar with URL state, detail page, booking form and confirmation card. 56 tests pass (component tests with Testing Library plus a real-browser run on system Chromium: search, open property, book, reload confirmation, reduced-motion flag). Surprises: the Playwright MCP server cannot find Chrome on this machine (`/opt/google/chrome`), so screenshots used a direct Playwright script with `/usr/bin/chromium`. Screenshot review caught a heading bug ("The chronicles of Saint") and a mobile overlap between the disclosure stamp and its heading, both fixed.
- 2026-12-03 | landing-3d-scroll | Kiro built the r3f scene (manor from primitives, toon materials, instanced bats and fog, moon, stars, swaying tree, chimney ghost, For Sale sign), a pure camera-path function with 4 property-based checks (finite and bounded for any input including NaN, continuous, never moves closer while scrolling down, holds in the normal-scroll sections), GSAP ScrollTrigger scroll progress, the door-zoom "Enter if you dare" sequence with a synthesized creak, and a 2D fallback. Screenshots caught two real bugs a unit test would not: `body { background }` was painting over the fixed canvas (negative z-index sits under a body background when html also has one), and the first camera framing put the house behind the headline. Headless software GL trips the slow-device guard, which proved the fallback works; `?3d=force` and `?3d=off` exist for testing.

## Decisions Kiro helped make
- **Backend dropped.** Kiro compared three options (full FastAPI, frontend-only, frontend-first with optional backend) on deploy risk (free-tier cold starts, ephemeral SQLite) and time. We went frontend-only. Specs, PBT plan and hooks were rewritten to match.

## Spec vs vibe coding (fill in with a concrete example)
- TODO: after the first spec is implemented, compare what the spec required (e.g. all seven PBT properties, URL-as-state) with what an unplanned prompt would likely have produced.

## MCP servers
- context7: TODO what it enabled.
- playwright: TODO what it enabled.
- fetch: TODO what it enabled.

## Powers
- TODO: record which power was installed and what it did.

## Hooks: what they caught
- TODO

## PBT: bugs caught that example tests missed
- TODO

## Custom agents
- `art-director`: TODO
- `qa-auditor`: TODO
