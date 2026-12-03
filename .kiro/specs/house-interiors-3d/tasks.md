# Tasks: 3D houses and dollhouse interiors

## Phase 1: Blackwood Manor end to end
- [ ] `lib/ghostSchedule.ts` + **PBT:** `activeAt` handles wrap past midnight; residents shown never exceed `ghostCount`
- [ ] `lib/houseLayouts.ts` schema + Blackwood layout; test every ghost anchor lies inside its room
- [ ] Prop kit (primitives, toon + outlines)
- [ ] Blackwood 3D exterior on detail page with orbit and idle
- [ ] Dollhouse cutaway with room labels and picking
- [ ] Room view, camera rig, limited look-around, back control
- [ ] Ghosts in rooms, time-of-night control, ghost card
- [ ] Spatial audio + new effects (whisper, footsteps, knock, sting); extend sound policy PBT
- [ ] `lib/jumpScare.ts` + **PBT:** never fires in Faint or reduced motion, respects cooldown and the toggle
- [ ] Jump scare presentation (no full-screen flash, max 3 flashes/s) and scare toggle
- [ ] Aria-live room description and keyboard navigation
- [ ] 2D interior fallback (`RoomList2D`)
- [ ] Faint of Heart and reduced-motion pass on every new animation, camera move, flash and sound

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
