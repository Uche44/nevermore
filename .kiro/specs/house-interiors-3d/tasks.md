# Tasks: 3D houses and dollhouse interiors

## Phase 1: Blackwood Manor end to end
- [x] `lib/ghostSchedule.ts` + **PBT:** `activeAt` handles wrap past midnight; residents shown never exceed `ghostCount`
- [x] `lib/houseLayouts.ts` schema + Blackwood layout; test every ghost anchor lies inside its room
- [x] Prop kit (primitives, toon + outlines)
- [x] Blackwood 3D exterior on detail page with orbit and idle
- [x] Dollhouse cutaway with room labels and picking
- [x] Room view, camera rig, limited look-around, back control
- [x] Ghosts in rooms, time-of-night control, ghost card
- [x] Spatial audio + new effects (whisper, footsteps, knock, sting); extend sound policy PBT
- [x] `lib/jumpScare.ts` + **PBT:** never fires in Faint or reduced motion, respects cooldown and the toggle
- [x] Jump scare presentation (no full-screen flash, max 3 flashes/s) and scare toggle
- [x] Aria-live room description and keyboard navigation
- [x] 2D interior fallback (`RoomList2D`)
- [x] Faint of Heart and reduced-motion pass on every new animation, camera move, flash and sound

## Phase 2: remaining houses
- [ ] Hollowmere Cottage
- [ ] Saint Ember Chapel Conversion
- [ ] Marrow Point Lighthouse
- [ ] Gallows Row Townhouse
- [ ] Layouts and ghost placement for each; seed test that every resident has a room

## Phase 3: polish
- [ ] Performance pass (draw calls, instancing, mid-range laptop 60 fps)
- [ ] Playwright smoke: open detail, enter room, click ghost, reduced motion, keyboard-only
- [ ] Update README and KIRO_USAGE_LOG.md
