# Design: 3D houses and dollhouse interiors

## Structure
- `lib/houseLayouts.ts` (pure): per-house room list, ids, labels, size, furniture placements, ghost anchor points. Typed and zod-validated.
- `lib/ghostSchedule.ts` (pure): `activeAt(resident, hour)`, `residentsInRoom(property, roomId, hour)`, assignment of residents to rooms (deterministic from ids). Handles end < start wrap.
- `lib/jumpScare.ts` (pure): `shouldScare({settings, now, lastAt, scareEnabled})` with cooldown. Never true in Faint of Heart or reduced motion.
- `three/houses/`: one file per house exterior (`BlackwoodManor.tsx`, ...), sharing `toon.tsx`.
- `three/interior/`: `Dollhouse.tsx` (cutaway, room picking), `Room.tsx` (walls, floor, props from layout), `kit/` (Bed, Chair, Table, Stairs, Piano, Mirror, Portrait, Candle, Wardrobe, Window, Door), `GhostSprite.tsx`, `InteriorCameraRig.tsx` (dollhouse view <-> room view, limited look-around).
- `audio/spatial.ts`: panner-based positional sounds on top of `SoundManager`, plus new synthesized effects (whisper, footsteps, door knock, jump-scare sting). All gated by `soundAllowed`.
- `components/interior/`: `TimeOfNight.tsx`, `GhostCard.tsx`, `RoomList2D.tsx` (fallback and keyboard path), `ScareToggle.tsx`, live region.
- Routes: detail page lazy-loads the 3D view. State machine: `exterior -> dollhouse -> room`.

## Decisions
- One shared Canvas on the detail page, never one per card.
- Dollhouse and room share the same house model so there is no loading seam. Rooms not in view are not mounted in room view.
- Ghosts are camera-facing toon sprites or round meshes, per `Ghost` look rules. Hours come from seed data, so the time control is real information.
- Jump scare setting is a separate persisted flag (`scares`, default false). Faint of Heart overrides it.
- No new dependency. Positional audio uses native `PannerNode`.
- Update `design-system.md` Art rule: 3D houses are primary on the detail page, SVGs remain on cards and as fallback.

## Risks
- Scope: 5 houses x 3 to 5 rooms. Mitigate with the kit and build Blackwood Manor end to end first.
- Bundle size: lazy-load, split three chunk.
- Mobile GPUs: fallback path must be a complete experience, not a stub.
