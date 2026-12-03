---
inclusion: fileMatch
fileMatchPattern: "frontend/src/audio/**"
---
# Audio

Sound map: ambient hum loop, door creak (entering), boing (hover on cards/ghosts), whoosh (bats, camera dolly), heartbeat (scroll depth), stamp (disclosure), paper rustle (filters), giggle (ghost peek).

- Prefer synthesized Web Audio for short effects. Use CC0 files only for ambience. Log every file and license in `ASSETS.md`.
- Never autoplay. Unlock the AudioContext only after the "Enter if you dare" click.
- Always honor mute and Faint of Heart (no heartbeat, giggle or jump-scare sounds in Faint mode).
- Respect reduced motion for whoosh tied to camera dolly.
- No copyrighted music. Keep the demo video clean of it too.
