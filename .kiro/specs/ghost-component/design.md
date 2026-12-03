# Design: Ghost component

`components/Ghost.tsx` takes `{ seed, temperament, accessory?, size, decorative? }`. `lib/ghostLook.ts` is a pure function `ghostLook(seed, temperament) -> { body, eyes, mouth, accessory, color }`. Eye tracking in a `useEyeTarget` hook that clamps offset. Idle via CSS stepped keyframes selected by temperament class. Single boiling-line filter shared with atmosphere.
