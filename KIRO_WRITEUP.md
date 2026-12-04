# How Nevermore Estates uses Kiro

Kiro drove the whole build: steering first, then specs, hooks and agents, then code, tests and screenshots. The day-by-day record is in `KIRO_USAGE_LOG.md`.

## Kiro products used
- **Kiro CLI**: the main build environment. Kiro wrote the code, ran the tests, typechecker and linter, drove a browser for screenshots, and kept the specs and log up to date.
- **Kiro IDE, Web, Crew**: not used in this project.

## Steering (`.kiro/steering/`, 8 docs)
Product, design system, accessibility, tech stack, project structure, audio, testing and hackathon rules. They are always-on rules, so every task followed the same palette tokens, type scale, "spooky must mean something" rule, frontend-only constraint and accessibility checklist (reduced motion, Faint of Heart, mute). When a rule had to change (for example the temperament ring colors on resident portraits), the steering doc was updated, so the rules and the code stay in step.

## Specs and spec-driven development (`.kiro/specs/`, 11 specs)
Each feature has EARS requirements, a design and a task list: data layer, filter engine, listings, property detail, booking, ghost component, 3D landing, audio and atmosphere, accessibility and Faint of Heart, house interiors in 3D, and deploy.

A concrete comparison from this project:
- **With a spec**, `house-interiors-3d` required a room for every resident and ghost anchors inside their rooms. Those became tests that run for every layout, so adding four more houses was mostly data plus an exterior, and any half-wired house failed at once.
- **Without a spec**, the blood-run card trim and the engraved portraits were built from a single sentence each. They looked right, and tests passed, but the `art-director` agent's later review found what a requirements step would have forced up front: streaks that carried no meaning, and ring colors that conflicted with the palette rules. Both were then fixed: the blood now has one streak per scare level and none on a friendly house, and the rule was written into the design system.

## Hooks (`.kiro/hooks/`, 6 hooks)
- *Test-on-change* runs the suite when a file in `lib/` changes.
- *Palette police* reviews edited components against the design-system palette.
- *Reduced-motion guard* checks that new animation, camera moves, flashes and sounds respect reduced motion, Faint of Heart and mute.
- *Microcopy check* flags generic UI text ("Submit", "Error") that breaks the in-character voice.
- *Asset license log* asks for a source and licence when a file is added to `public/`.
- *Usage-log reminder* appends to the usage log after a spec task finishes.

## Custom agents (`.kiro/agents/`)
- **`art-director`**: a read-only visual critic that judges art and UI against the design system and product rules and returns prioritized fixes with file and line pointers. Its review of the portraits and blood trim led to real fixes: blood tied to scare level, one shared pointer listener instead of one per portrait, off-scale font sizes, and a trail animation that no longer squashes its border.
- **`qa-auditor`**: a report-only gate that runs typecheck, lint, tests and build and checks accessibility, the hackathon checklist and asset coverage. Its audit led to real fixes: a Playwright smoke suite and `e2e` script, `lib/` made pure again by moving two React hooks out, the whoosh sound gated under Faint of Heart, a complete `ASSETS.md`, and a real README.

## MCP (`.kiro/settings/mcp.json`)
Context7 (current library docs), Playwright (browser automation) and Fetch (web pages) are configured. The Playwright MCP server could not find Chrome on the build machine, so browser checks and screenshots ran through a direct Playwright script against system Chromium instead.

## Property-based testing (fast-check + Vitest)
Properties cover the pure logic: filter subset, monotonic and idempotent behavior, sort and search safety, ghost active hours across midnight, the jump-scare policy (never fires in Faint of Heart or reduced motion), sound planning, booking validation, camera path, blood-streak generation and audio slicing. Most passed on the first run, so they act as guardrails. They also work as change detectors: when whispers became the main room sound, the old sound-plan properties failed at once and pointed at exactly the behavior being changed. The suite is about 190 tests.

## Powers
No Powers were used.
