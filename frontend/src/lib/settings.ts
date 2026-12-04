export interface Settings {
  /** Faint of Heart: less blood, no jump scares, less motion. */
  faint: boolean
  muted: boolean
  /** Opt-in jump scares inside houses. Off by default. Faint of Heart and reduced motion override it. */
  scares: boolean
  /** From the OS `prefers-reduced-motion` setting. */
  reducedMotion: boolean
}

export const DEFAULT_SETTINGS: Settings = { faint: false, muted: false, scares: false, reducedMotion: false }

/** Motion is allowed only when neither reduced motion nor Faint of Heart is on. */
export function motionAllowed(s: Settings): boolean {
  return !s.reducedMotion && !s.faint
}

export const SOUND_NAMES = ['creak', 'boing', 'whoosh', 'heartbeat', 'stamp', 'rustle', 'giggle', 'drip', 'draft', 'whisper', 'footsteps', 'knock', 'sting'] as const
export type SoundName = (typeof SOUND_NAMES)[number]

/** Faint of Heart hides blood and calms motion, so the drip goes with it, and the camera whoosh goes with the camera move. */
const FAINT_BLOCKED: readonly SoundName[] = ['heartbeat', 'giggle', 'drip', 'whisper', 'footsteps', 'knock', 'sting', 'whoosh']

/** Whether a sound may play under the given settings. */
export function soundAllowed(s: Settings, name: SoundName, unlocked: boolean): boolean {
  if (!unlocked || s.muted) return false
  if (s.faint && FAINT_BLOCKED.includes(name)) return false
  if (s.reducedMotion && (name === 'whoosh' || name === 'drip')) return false
  // Jump-scare sting: only when the user opted in, and never with Faint of Heart or reduced motion.
  if (name === 'sting' && (!s.scares || s.faint || s.reducedMotion)) return false
  return true
}

/** Target gain for the ambient hum. Silent until audio is unlocked or when muted; quieter in Faint of Heart. */
export function ambienceGain(s: Settings, unlocked: boolean): number {
  if (!unlocked || s.muted) return 0
  return s.faint ? 0.06 : 0.13
}
