---
inclusion: always
---
# Design system

Reference: `design/nevermore_estates/DESIGN.md` and the mockups in `design/*/screen.png` + `code.html`. Use them for layout, anatomy and states. Do not copy their hotlinked photos. Seed data from AGENTS.MD wins over mockup data.

## Palette (use these tokens exactly)
| Token | Hex | Use |
|---|---|---|
| `--void` | #0A0909 | page background |
| `--crypt` | #151313 | cards |
| `--ash` | #3A3836 | borders, dividers |
| `--smoke` | #8A8580 | muted text |
| `--bone` | #E6DCC6 | main text, focus ring |
| `--blood-dry` | #6E1416 | primary red: fills, big shapes, drips |
| `--crust` | #3F0A0C | shadows, red borders |
| `--rust` | #8A3A22 | thin outline on drips |
| `--blood-wet` | #B01E23 | hover state and small red text only |
| `--candle` | #C99A3B | one lit window or lamp per screen, sparing. Also the thin temperament ring on a mischievous resident's portrait (see product.md) |
| `--rot` | #5B6B3A | harmless/lonely ghost tag only. Also the thin temperament ring on a lonely resident's portrait |
| `--ecto` | #C8D8A0 | text on `--rot` surfaces only (from component sheet) |

**Contrast:** never use `--blood-dry` for body or small text. Any red text is `--blood-wet` or `--bone`. Candle amber is not for every price; one accent per screen.

## Typography
- UnifrakturCook: logo only.
- Domine 600/700: headings, prices, big numbers (display 56/64, headline-xl 40/48, lg 32/40, md 24/32, sm 20/28; mobile display 36/44, xl 28/36).
- EB Garamond 400/600: body and backstories (18/28, 16/24, 14/20).
- Space Mono 400/700: disclosures, metadata, labels, legal forms (14, 12, 10; tracking 0.04 to 0.06em).

## Layout
12-col desktop (>=1024, margin 2.5rem, gutter 1.5rem), 6-col tablet (768 to 1023, margin 2rem), 4-col mobile (<768, margin 1.25rem, gutter 1rem). Listing grid 3-up with slight vertical stagger on desktop. Verify at 375, 768, 1440.

## Shapes and depth
- Radii: 0.5rem base, 1rem panels, 1.5rem display containers. Slightly wobbly edges, thick even dark outlines (2px).
- Hard cel shadows only, never blurred: `4px 4px 0 #000` or `4px 4px 0 var(--crust)`. Press = translate 2px,2px and shadow `2px 2px 0`.
- Focus ring: `0 0 0 2px var(--bone)` plus offset (bone color, visible). Candle amber ring only for highlighted active cards.
- No soft gradients.

## Components (from DESIGN.md)
- **Wax-seal button (primary):** `--blood-dry` fill, 2px `--rust` stroke, 3px `--crust` shadow, bone uppercase text. Hover `--blood-wet`. Press offset.
- **Wooden plaque (secondary, search):** `--crypt` fill, 2px `--ash`, corner nail dots in `--smoke`.
- **Listing card:** `--crypt`, 2px `--crust` outline, 4px hard black shadow, dripping-blood SVG trim on top (`--blood-dry` with `--rust` hairline). Drips never overlap text.
- **Ghost tag:** pill, `--rot` fill, `--ecto`/bone text, tiny ghost icon. Harmless only.
- **Skull meter:** 5 skulls. Empty `--ash` with `--crust` eyes. Filled `--bone` with `--candle` eyes.
- **Disclosure card:** dashed 2px `--ash` border, Space Mono, rotated stamp in `--blood-dry` uppercase.
- **Faint of Heart toggle:** gate-slot track in `--void`, jack-o'-lantern knob (`--candle`, spooky) that becomes a cheerful `--rot` knob when Faint is on.
- **Filter chips:** states idle, active, hover, friendly (rot), disabled.

## Motion
- 2D: "boiling line" SVG filter (feTurbulence + feDisplacementMap, reseed about 8 to 12 fps), stepped easing for idle loops, squash-and-stretch on hover/press, overshoot on UI transitions.
- 3D: `MeshToonMaterial` with 3-step gradient map, ink outlines via drei `<Outlines>`, everything idles (breathing house, blinking windows, swaying tree, bats).
- Film grain and vignette on top, subtle.

## Art
Every house is original, with a distinct silhouette, color accent and one special feature. Listing cards use the 2D SVG. The detail page shows a 3D house built from primitives in code (see `.kiro/specs/house-interiors-3d`), with the SVG as the fallback. Ghost sprites in the 3D houses and on the 404: round, friendly, big eyes. Resident portraits (detail page, ghost cards, landing, booking confirmation): hand-cast engraved-style SVG busts (black ink hatching on `--bone` paper, oval cameo), one per resident, built in code in `components/portrait/` and `lib/portraitSpecs.ts`. The frame ring carries temperament color, the face carries temperament expression, the small stamp is a clue to the cause of death. Never photographs or AI faces. No photographs, no AI images, no third-party art.
