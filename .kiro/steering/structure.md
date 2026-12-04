---
inclusion: always
---
# Structure

```
nevermore/
├── design/                 # local-only reference mockups + DESIGN.md (gitignored, never imported)
├── .kiro/                  # steering, specs, hooks, agents, settings/mcp.json (always committed)
├── frontend/
│   ├── src/{components,pages,three,audio,lib,styles}
│   └── public/             # every file here must be logged in ASSETS.md
├── ASSETS.md
├── KIRO_USAGE_LOG.md
├── LICENSE                 # MIT
└── README.md
```

## Naming
- Components and pages: `PascalCase.tsx`. Hooks: `useThing.ts`. Utilities: `camelCase.ts`.
- Tests sit next to code: `thing.test.ts(x)`.
- Property-based tests: `thing.pbt.test.ts`.
- Spec folders: kebab-case under `.kiro/specs/`.
- CSS variables: `--void`, `--crypt`, etc. (see design-system.md). Tailwind theme maps to them.

## Boundaries
- `lib/` is pure TS: no React, no DOM, no three.
- `three/` holds all r3f code. `audio/` holds all sound code.
- Components never import from `design/`.
- Never add `.kiro` or its subfolders to `.gitignore`.
