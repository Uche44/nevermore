export const SCARE_COOLDOWN_MS = 20_000
/** Chance that a check (made every few seconds inside a room) turns into a scare, once everything allows it. */
export const SCARE_CHANCE = 0.3

export interface ScareInput {
  scaresEnabled: boolean
  faint: boolean
  reducedMotion: boolean
  muted?: boolean
  /** A ghost must be visible to jump out of anywhere. */
  ghostPresent: boolean
  now: number
  /** When the last scare happened, or null if none yet this visit. */
  lastAt: number | null
  /** A random number in [0, 1). Injected so the rule stays pure and testable. */
  roll: number
}

/**
 * Should a jump scare fire now? Never when the user has not opted in, in Faint of Heart, with reduced motion,
 * with nobody to jump, or inside the cooldown. Muted users still get the visual, so `muted` does not matter here.
 */
export function shouldScare(i: ScareInput): boolean {
  if (!i.scaresEnabled || i.faint || i.reducedMotion || !i.ghostPresent) return false
  if (i.lastAt !== null && i.now - i.lastAt < SCARE_COOLDOWN_MS) return false
  return i.roll < SCARE_CHANCE
}

/** The scare lunge: the ghost rushes the camera and back. Short, a single pulse, no strobing. */
export const SCARE_DURATION_MS = 700
