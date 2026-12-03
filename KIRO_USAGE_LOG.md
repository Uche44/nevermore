# Kiro usage log

Running log for the Kiroween 2026 write-up. Append as we build.

## Task log
- 2026-12-03 | Phase 0 | Kiro (CLI) turned the master brief (`AGENTS.MD`) into 8 steering docs, 10 EARS specs (requirements, design, tasks), 6 hooks and MCP config in one session. Surprise: reading the design mockups exposed conflicts with the brief (fonts, seed data, hotlinked AI images, amber overuse), so we resolved them first and encoded the decisions in `design-system.md` and `AGENTS.MD` before any code.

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
