import type { Temperament } from './schemas'

export const BODIES = ['round', 'tall', 'wavy'] as const
export const EYES = ['round', 'sleepy', 'wide'] as const
export const MOUTHS = ['o', 'smile', 'flat'] as const
export const ACCESSORIES = ['none', 'tophat', 'bow', 'monocle', 'crown'] as const
export type GhostColor = 'blood-wet' | 'rot' | 'candle'

export interface GhostLook {
  body: (typeof BODIES)[number]
  eyes: (typeof EYES)[number]
  mouth: (typeof MOUTHS)[number]
  accessory: (typeof ACCESSORIES)[number]
  color: GhostColor
}

export const TEMPERAMENT_COLOR: Record<Temperament, GhostColor> = {
  hostile: 'blood-wet',
  lonely: 'rot',
  mischievous: 'candle',
}

/** FNV-1a 32-bit. Stable across runs. */
export function hash(seed: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

function pick<T>(list: readonly T[], n: number): T {
  return list[n % list.length] as T
}

/** Same seed and temperament always give the same ghost. Mouth leans on temperament. */
export function ghostLook(seed: string, temperament: Temperament): GhostLook {
  const h = hash(seed)
  const mouths: Record<Temperament, GhostLook['mouth']> = { hostile: 'flat', lonely: 'o', mischievous: 'smile' }
  return {
    body: pick(BODIES, h),
    eyes: temperament === 'lonely' ? 'sleepy' : pick(EYES, h >>> 4),
    mouth: mouths[temperament],
    accessory: pick(ACCESSORIES, h >>> 8),
    color: TEMPERAMENT_COLOR[temperament],
  }
}
