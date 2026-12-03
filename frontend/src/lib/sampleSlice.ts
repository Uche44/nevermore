export interface SampleSlice {
  /** Where to start in the recording, in seconds. */
  offset: number
  /** How long to play, in seconds. */
  duration: number
}

const MIN_S = 2
const MAX_S = 3.5

/**
 * Pick a random stretch of a recording so a long sample never sounds like the same loop twice.
 * Always inside the recording: offset >= 0 and offset + duration <= length. Short recordings play whole.
 * Pure: pass `rng` returning [0, 1).
 */
export function pickSlice(length: number, rng: () => number): SampleSlice {
  if (!Number.isFinite(length) || length <= 0) return { offset: 0, duration: 0 }
  if (length <= MIN_S) return { offset: 0, duration: length }
  const duration = Math.min(length, MIN_S + rng() * (MAX_S - MIN_S))
  const offset = rng() * (length - duration)
  return { offset: Math.min(Math.max(0, offset), length - duration), duration }
}
