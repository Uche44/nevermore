# Design: Landing 3D scroll

## Structure
`three/Scene.tsx` (canvas + lights + fog), `three/Manor.tsx`, `Moon`, `Tree`, `Bats` (InstancedMesh), `FogLayers` (instanced), `Sign`, `CameraRig` (reads scroll progress 0 to 1 and lerps between keyframes), `three/toon.ts` (3-step gradient map, outline helper).
Scroll: GSAP ScrollTrigger drives a single progress value; `CameraRig` reads it. Normal-scroll sections keep progress flat via keyframe plateaus.
`pages/Landing.tsx` overlays DOM sections. `Hero2DFallback.tsx` is the static fallback, chosen by `useCanUse3D` (WebGL probe, reduced motion, narrow viewport, frame-time sample).

## Decisions
- Camera keyframes are data, tested as a pure function (progress -> position/target).
- Dev-only timeline panel from the mockup is not built.
