# NEVERMORE ESTATES — Master Brief for the Kiro Agent

> Read this whole file first. It is the source of truth for the project.
> Your first job is to turn it into Kiro's native structure: steering docs, specs, hooks, MCP config.
> Do not start coding features until Phase 0 is done.

---

## 0. Mission and hard constraints

**Project:** Nevermore Estates — a real estate listings site that sells haunted houses. It is a working product (search, filters, listings, booking) wearing a dark, funny, animated haunted-house costume.

**Hackathon:** Kiroween 2026 (Devpost), category: **Costume Contest** ("a haunting user interface that's polished and unforgettable; spooky design elements that enhance the app's function").

**Deadline:** Friday Dec 4, 2026, 2:00 PM PT = **11:00 PM WAT**. Target submission: **Dec 4, 6:00 PM WAT** (5-hour buffer). Treat the buffer as sacred.

**Non-negotiable submission requirements (never violate):**
1. Public GitHub repo with an open source license file (MIT) visible in the repo's About section.
2. `/.kiro` directory at repo root, committed. **Never add `.kiro` or its subfolders to `.gitignore`.**
3. Repo contains all source, assets, and run instructions (README).
4. Working deployed app URL.
5. Demo video under 3 minutes, public on YouTube, no copyrighted music or third-party trademarks.
6. A write-up of how Kiro was used (see section 12). Log this continuously as we build, not at the end.

**Legal and IP rules:**
- Visual inspiration is "chunky, friendly-spooky cartoon". Do NOT use or imitate any existing game's characters, names, logos, music, or assets.
- All audio and 3D assets must be original, procedurally generated, or CC0. Log every external asset and its license in `ASSETS.md`.

**Scope: 5 properties only.** Anything beyond the "Must have" list is cut if we fall behind schedule.

---

## 1. Product description

Nevermore Estates is a realtor for haunted houses. Tagline: *"Some homes are never really empty."*

Every property has:
- **Ghost count** (number of resident spirits)
- **Scare level** (1 to 5)
- **Creepy backstory**
- **Known residents** (name, year of death, cause, temperament, active hours)
- **Seller disclosure** (stamped legal-form box)
- **Standard listing data** (price, beds, baths, era, location)

Users can **search, filter, sort**, open a property, and **book a viewing**. A "Faint of Heart" toggle tones down gore and motion.

**Why it scores (map to judging criteria):**
- *Design / Presentation:* unforgettable cartoon-horror UI, 3D hero, sound.
- *Potential Impact:* it is a real, usable listings product with real filtering, plus accessibility (reduced motion, mute, tame mode).
- *Technological Implementation:* deep, documented use of Kiro (specs, steering, hooks, MCP, PBT, custom agents).
- *Innovation:* a horror-comedy twist on real estate UX, with a scroll-driven 3D camera.

---

## 2. Tech stack (locked, do not change without asking)

| Layer | Choice |
|---|---|
| Frontend | React + Vite + TypeScript |
| Styling | Tailwind CSS + CSS variables for design tokens |
| 3D | three.js via `@react-three/fiber`, `@react-three/drei` (Outlines, ScrollControls, Html), `@react-three/postprocessing` |
| Animation | GSAP (+ ScrollTrigger) for scroll and sequences; Framer Motion for UI micro-interactions |
| Audio | Howler.js + Web Audio API synthesized fallbacks |
| Data | Frontend only. Seed data is a typed JSON/TS module bundled into the app. No backend, no database. |
| Validation | zod schemas for the booking form and filter params |
| Testing | Vitest + fast-check (PBT), Playwright (smoke test) |
| Deploy | Static frontend on Vercel (Netlify or GitHub Pages as fallback) |

**No-backend decision:** the project is frontend only. Five static records and pure filter/sort functions do not justify a server, and a cold-starting free-tier backend risks a broken demo for judges. Bookings are validated client-side with zod and saved to `localStorage`; the confirmation card is shown from that. A FastAPI backend is out of scope. Do not add one without asking.

---

## 3. Repository structure

```
nevermore-estates/
├── design/                # approved mockups + DESIGN.md (reference only)
├── .kiro/
│   ├── steering/          # product.md, tech.md, structure.md, design-system.md, ...
│   ├── specs/             # one folder per feature: requirements.md, design.md, tasks.md
│   ├── hooks/             # *.kiro.hook files
│   └── settings/mcp.json  # MCP servers
├── frontend/              # React app
│   └── src/{components,pages,three,audio,lib,styles}
├── ASSETS.md              # every external asset + license
├── KIRO_USAGE_LOG.md      # running log for the hackathon write-up
├── LICENSE                # MIT
└── README.md              # run + deploy instructions, judge test notes
```

---

## 4. Phase 0 — Kiro setup (do this first, ~45 min)

1. Create the repo structure above, add MIT `LICENSE`, and make the first commit **with `.kiro/` included**.
2. Generate the **steering docs** (section 5) as files in `.kiro/steering/`.
3. Generate the **specs** (section 6) with requirements, design, and tasks. Get my approval on each requirements.md before implementing.
4. Create the **hooks** (section 7).
5. Configure **MCP** (section 8).
6. Create `KIRO_USAGE_LOG.md` and start logging.

---

## 5. Steering docs to create (`.kiro/steering/`)

Use front matter to control inclusion (`inclusion: always` for core docs, `fileMatch` with `fileMatchPattern` for scoped ones, `manual` for rarely needed ones).

### `product.md` (always)
- What Nevermore Estates is (section 1), the five properties, the tone, the "Costume Contest" goal.
- Rule: **every spooky element must carry real information or feedback** (rotting = overdue, flame = state, color = temperament). No decoration that doesn't mean something.
- Voice: dread with charm. Microcopy is in character everywhere: buttons, errors, empty states, loading.

### `tech.md` (always)
- Stack from section 2, version constraints, scripts, and the fallback rule.
- Code standards: TypeScript strict, no `any`, small components, pure functions for filtering and sorting (shared and testable), seed data and booking input typed and validated with zod schemas (types inferred from the schemas).

### `structure.md` (always)
- Repo layout from section 3 and naming conventions.

### `design-system.md` (always)
**Palette (use these tokens exactly):**
| Token | Hex | Use |
|---|---|---|
| `--void` | #0A0909 | page background |
| `--crypt` | #151313 | cards |
| `--ash` | #3A3836 | borders, dividers |
| `--smoke` | #8A8580 | muted text |
| `--bone` | #E6DCC6 | main text |
| `--blood-dry` | #6E1416 | primary red: fills, big shapes, drips |
| `--crust` | #3F0A0C | shadows, red borders |
| `--rust` | #8A3A22 | thin outline on drips |
| `--blood-wet` | #B01E23 | hover state and small red text only |
| `--candle` | #C99A3B | one lit window or lamp per screen, used sparingly |
| `--rot` | #5B6B3A | harmless/lonely ghost tag only |

**Contrast rule:** dried blood on near-black is low contrast. Never use `--blood-dry` for body or small text. Use `--blood-wet` or `--bone` for any red text.

**Typography (from `design/nevermore_estates/DESIGN.md`):** UnifrakturCook (logo only), Domine (headings, prices, big numbers), EB Garamond (body, backstories), Space Mono (disclosures, metadata, legal forms, labels). Type scale and breakpoints come from DESIGN.md.

**Design reference:** the `design/` folder holds the approved mockups (`screen.png` + `code.html` per screen) and `DESIGN.md`. Use them for layout, component anatomy and states only. Do NOT reuse their hotlinked AI-generated photos; every house is an original SVG illustration. The brief's seed data (section 11) wins over any data shown in the mockups. Do not build the mockups' dev-only pages (Component System, dolly timeline panel), profile avatar or PDF buttons. Candle amber stays sparing (not on every price). Red text uses `--blood-wet` or `--bone`, never `--blood-dry`.

**Visual language:** chunky, rounded cartoon shapes; thick even dark outlines; flat fills; hard-edged cel shadows; no soft gradients; slightly wobbly edges; oversized windows, crooked rooflines; round friendly ghosts with big eyes. Blood drips hang from card tops and button hovers, **never over text**. Film grain and vignette on top, subtle.

**Motion language:**
- 2D: "boiling line" SVG filter (feTurbulence + feDisplacementMap, reseeded about 8 to 12 fps), stepped easing for idle loops, squash-and-stretch on hover/press, overshoot on UI transitions.
- 3D: toon shading (`MeshToonMaterial` with a 3-step gradient map), ink outlines via drei `<Outlines>`, everything idles (breathing house, blinking windows, swaying tree, bats).

### `accessibility.md` (always)
- Respect `prefers-reduced-motion`: disable boiling lines, parallax, and camera dolly; show static frames.
- **"Faint of Heart" toggle** in the header: reduces blood, hides jump scares, lowers motion. Persist in `localStorage`.
- Sound: **never autoplay**. Start audio only after an explicit click ("Enter if you dare"). Always visible mute button.
- No rapid strobing (photosensitivity). Max 3 flashes per second, none full-screen.
- Visible focus outlines (bone color), keyboard-navigable filters and booking, alt text on illustrations, 4.5:1 text contrast.

### `audio.md` (fileMatch: `frontend/src/audio/**`)
- Sound map: ambient hum loop, door creak (entering), boing (hover on cards/ghosts), whoosh (bats, camera dolly), heartbeat (scroll depth), stamp (disclosure), paper rustle (filters), giggle (ghost peek). Prefer synthesized Web Audio for short effects, CC0 files for ambience. Log licenses in `ASSETS.md`.

### `testing.md` (fileMatch: `**/*.test.*`)
- Unit tests for behavior; **property-based tests for the filter/sort engine** (section 9).

### `hackathon-rules.md` (manual)
- The submission requirements from section 0 as a checklist. Include it when finalizing.

---

## 6. Specs to create (`.kiro/specs/`)

Write requirements in **EARS format** ("WHEN … THE SYSTEM SHALL …"). One spec per feature. Order = build order.

1. **`data-layer`** — types, zod schemas, seed data, and a client-side data access module.
   - `getProperties(params)` where params are `{ q, minGhosts, maxPrice, scare, era, afterMidnight, sort }`, also readable from and written to the URL query string.
   - `getProperty(id)`
   - `submitViewing(input)` validates (name, email, date, party size, acknowledgment checkbox) and stores the booking in `localStorage`.
   - Requirement example: *WHEN a user filters by minGhosts=N THE SYSTEM SHALL return only properties with ghostCount >= N.*
2. **`filter-engine`** — pure shared logic for search, filter, sort, with the PBT properties in section 9.
3. **`listings-page`** — search plaque, filter chips, sort dropdown, 5 animated property cards, empty state ("Nothing here. Or maybe something is, and it doesn't want to be found.").
4. **`property-detail`** — house illustration, ghost panel, backstory, known residents, seller disclosure stamp, sticky booking panel, similar listings.
5. **`booking-flow`** — form validation, confirmation card ("Your viewing is scheduled. We will be there. So will they.").
6. **`landing-3d-scroll`** — the hero and scroll choreography (section 10).
7. **`ghost-component`** — one parametric SVG ghost (body, eyes, mouth, accessory, color) used for all residents. Idle animation chosen by temperament. Eyes follow the cursor.
8. **`audio-and-atmosphere`** — sound manager, mute, ambient layers, boiling-line filter, grain, vignette, drips.
9. **`accessibility-and-faint-mode`** — reduced motion, Faint of Heart, keyboard support.
10. **`deploy-and-submission`** — deployment, README, LICENSE, demo script, write-up.

For each spec: `requirements.md` → `design.md` → `tasks.md`. Mark property-based tests as explicit tasks. Log in `KIRO_USAGE_LOG.md` how the spec shaped the output, and compare against what vibe coding would have done at least once.

---

## 7. Hooks to create (`.kiro/hooks/`)

If the hook schema in this Kiro version differs, create them through Kiro's Hooks UI. Example format:

```json
{
  "enabled": true,
  "name": "Reduced-motion guard",
  "description": "When animation or 3D code changes, verify prefers-reduced-motion and Faint of Heart are handled.",
  "version": "1",
  "when": { "type": "fileEdited", "patterns": ["frontend/src/**/*.tsx", "frontend/src/three/**/*"] },
  "then": { "type": "askAgent", "prompt": "Review the changed file. If it adds animation, camera motion, flashing, or sound, confirm it respects prefers-reduced-motion, the Faint of Heart setting, and the mute state. Fix anything missing and explain briefly." }
}
```

Create these hooks:
1. **Reduced-motion guard** (above).
2. **Palette police** — on save of CSS/TSX: flag any hex color outside the design-system palette or `--blood-dry` used for small text.
3. **Microcopy check** — on save of pages/components: flag generic UI text ("Submit", "Error", "No results") and rewrite it in character.
4. **Test-on-change** — on save of `frontend/src/lib/**` (filter engine, schemas, seed data): run the Vitest property-based tests and report failures.
5. **Asset license log** — on new files in `frontend/public/**`: ask me for the source and license and append to `ASSETS.md`.
6. **Usage-log reminder** — on spec task completion: append a one-line entry to `KIRO_USAGE_LOG.md` (what Kiro did, which feature, anything surprising).

---

## 8. MCP and powers

Configure in `.kiro/settings/mcp.json` (use only servers that actually install; skip any that fail after 10 minutes):
- **Docs lookup** (for example a Context7-style docs server) for up-to-date three.js, react-three-fiber, GSAP, and zod docs.
- **Playwright / browser MCP** to open the running app, take screenshots, and verify layout, console errors, and scroll behavior.
- **Fetch** server if needed to pull CC0 asset pages.

Also check the **Kiro powers** available in the IDE and install at least one relevant to frontend or web development. In `KIRO_USAGE_LOG.md`, record what each MCP server and power enabled that would have been hard otherwise.

---

## 9. Property-based testing (PBT) plan

Enable PBT in the `filter-engine` spec. Use **fast-check** on the pure TypeScript filter/sort logic and the zod booking schema. Required properties:

1. **Subset:** for any filter set, the result is a subset of all properties.
2. **Monotonic ghost filter:** raising `min_ghosts` never increases the result count.
3. **Conjunction:** applying filters A then B equals applying B then A.
4. **Idempotence:** applying the same filter twice equals applying it once.
5. **Sort correctness:** "Scariest first" is non-increasing by scare level; "Price low to high" is non-decreasing; sorting preserves the set (no loss, no duplicates).
6. **Search safety:** any random string as `q` never throws and always returns a subset.
7. **Booking validation:** random invalid payloads are always rejected by the zod schema (a validation result with errors), never thrown, and no booking is saved for them.

Log in `KIRO_USAGE_LOG.md` any bug PBT caught that example tests did not.

---

## 10. The landing page: 3D scroll choreography

A fixed `<Canvas>` behind the page. A cartoon manor on a hill at night: crooked, chunky, built from primitives in code (no downloaded models). Toon materials, ink outlines, flat colored fog layers, a big pale moon, one amber lit window, a leaning chimney with a ghost peeking out, a swaying bare tree, bats looping, and a "For Sale" sign on the lawn.

**Scroll drives the camera** (drei `ScrollControls` or GSAP ScrollTrigger). Scroll *down* = camera pulls back into the distance.

| Section | Content | Scroll behavior |
|---|---|---|
| 1. Hero | Headline "Some homes are never really empty." + button "Enter if you dare" | Camera starts close and low on the house. On scroll, **dolly back** into the distance; text recedes and fades into fog |
| 2. Featured listing | One large listing card | **Normal vertical scroll**; camera holds position (slight drift) |
| 3. The five properties | 5 property cards | **Dolly back again**; cards scale down into fog as they pass |
| 4. Meet the residents | Grid of animated ghost portraits | **Normal vertical scroll** |
| 5. Book a viewing | Big CTA; house seen from far away, amber window lit | **Dolly back**, final wide shot, footer |

**Performance rules:** cap pixel ratio at 1.5 to 2, keep draw calls low, use instancing for repeated meshes (fog layers, bats), pause animation when the tab is hidden, and show a lightweight 2D fallback if WebGL fails or the device is slow. Verify at 60fps on a mid-range laptop.

**Clicking "Enter if you dare":** unlocks audio, plays the door creak, and zooms the camera toward the door before scrolling to the content.

**Optional flagship (only if ahead of schedule):** one 3D hallway tour on Blackwood Manor with flickering lights and a ghost that appears behind you if you stare too long. Cut this first.

---

## 11. Seed data: the five properties

Cartoon-gothic tone. Cartoon violence only: funny, never realistic or gratuitous. Each needs a distinct house illustration (silhouette, color accent, one special feature).

1. **Blackwood Manor**: $480,000, 5 bed / 3 bath, built 1887, scare 4, ghosts 7. Backstory: built by a surgeon who never left; the nursery door locks itself at 3:07 a.m. Residents: Dr. Alder Blackwood (d. 1894, hostile), Little Mae (d. 1891, lonely), The Housekeeper (d. unknown, mischievous), plus 4 more. Disclosure: 3 deaths on premises, 1 exorcism (unsuccessful), cellar not included in square footage.
2. **Hollowmere Cottage**: $145,000, 2 bed / 1 bath, built 1923, scare 2, ghosts 2. A cozy cottage where the kettle boils itself and a grandmother ghost leaves too many cookies. Residents are mostly lonely or mischievous. Disclosure: unsolicited hugs from the walls.
3. **Saint Ember Chapel Conversion**: $320,000, 3 bed / 2 bath, built 1798, scare 3, ghosts 5. A former chapel with a choir that only sings at midnight, off-key. Disclosure: the bell rings when someone lies about the price.
4. **Marrow Point Lighthouse**: $275,000, 2 bed / 1 bath, built 1861, scare 5, ghosts 9. A lighthouse whose beam occasionally points at you personally. Highest ghost count, cold spots, wet footprints on the stairs. Disclosure: lamp keeper still on shift; no vacation days taken since 1889.
5. **Gallows Row Townhouse**: $210,000, 3 bed / 2.5 bath, built 1904, scare 3, ghosts 4. A narrow townhouse with a staircase that has one extra step. Residents argue about the thermostat. Disclosure: the portrait in the hall changes expression when haggling.

Each property needs: 3 to 7 residents (name, year, cause of death in cartoon-gothic style, temperament: `hostile | lonely | mischievous`, active hours), a 2-paragraph backstory, a one-line tagline, and a disclosure. Use existing temperaments consistently with the palette (hostile = wet red, lonely = rot green, mischievous = candle amber).

---

## 12. Kiro usage log and write-up

Keep `KIRO_USAGE_LOG.md` updated as we build. At the end, produce `KIRO_WRITEUP.md` with headings matching the judge questions:
- **Kiro IDE / CLI / Web / Crew:** what we used and how they differed.
- **Custom agents:** create at least two and describe their impact:
  - `art-director`: reviews UI against the design-system and microcopy rules, suggests animation polish.
  - `qa-auditor`: tests flows via the browser MCP, checks accessibility, reduced motion, and mobile.
- **Hooks:** the workflows automated (section 7) and what they caught.
- **Spec-driven development:** how specs were structured, and a concrete comparison with vibe coding.
- **Steering:** which steering doc made the biggest difference (likely `design-system.md` and `accessibility.md`).
- **MCP:** what MCP enabled that would have been hard otherwise.
- **PBT:** bugs caught, properties enabled.
- **Powers:** which ones we used.

---

## 13. Schedule (assume about 28 hours remain; cut scope, not sleep)

| Phase | Target | Output |
|---|---|---|
| 0. Kiro setup | 1 hour | repo, steering, specs, hooks, MCP |
| 1. Data layer, filter engine + PBT | 3 hours | data layer and filter engine working, tests green |
| 2. Listings and detail pages (2D, animated) | 5 hours | core product works end-to-end |
| 3. Landing 3D + scroll choreography | 6 hours | the wow moment |
| 4. Audio, atmosphere, accessibility, Faint mode | 3 hours | polish |
| 5. Deploy + README + test on a clean machine | 2 hours | live URL |
| 6. Demo video, write-up, blog, social, submit | 3 hours | submission |

**Cut order if behind:** flagship 3D hallway → peeking-ghost interactions → page transitions → boiling-line filter → extra sound layers. **Never cut:** working search/filter, the 3D hero, the ghost component, accessibility toggles, deployment, the `.kiro` folder.

---

## 14. Definition of done

- [ ] Search, every filter, and every sort work, and PBT passes.
- [ ] All 5 properties have complete data and distinct illustrations.
- [ ] Booking works and shows the confirmation card.
- [ ] Landing 3D scroll works on desktop; mobile has a graceful fallback.
- [ ] Sound is opt-in, mute works, Faint of Heart and reduced motion work.
- [ ] No console errors, no layout breaks at 375px, 768px, and 1440px.
- [ ] Deployed URL works from a clean browser; README has run steps.
- [ ] `LICENSE` (MIT) shows in the repo About section; `/.kiro` is committed and not gitignored.
- [ ] `ASSETS.md` is complete; nothing copyrighted.
- [ ] Demo video under 3 minutes, public on YouTube.
- [ ] Write-up complete and all Devpost fields filled.

**Demo video outline (under 3:00):** 0:00 hook (the house, "Some homes are never really empty") → 0:20 scroll dolly through the landing → 0:50 search and filter live → 1:20 open Blackwood Manor: ghost panel, residents, disclosure → 1:50 book a viewing → 2:10 Faint of Heart and mute → 2:25 the `.kiro` folder: specs, steering, hooks, PBT → 2:50 close.

**Bonus targets:** Social Blitz (post must start with `#KiroweenHackathon26`), Bonus Blog Prize (public blog post about Kiro and the project, mention Kiroween 2026), Best Demo. Best Student Project only if every team member qualifies and supplies the required details.

---

## 15. How to work with me

- Ask before any irreversible or large change; otherwise move fast.
- After each spec task, run the relevant tests and show me a short summary.
- If something is taking longer than its time-box in section 13, tell me and propose the cut.
- Keep commits small and frequent; commit message style: `feat:`, `fix:`, `chore:`, `docs:`.
- When in doubt between "more features" and "more polish on what exists," choose polish.