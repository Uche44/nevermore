import type { SoundName } from './settings'
import type { Temperament } from './schemas'

export interface RoomGhost {
  temperament: Temperament
  /** Room-local x of the ghost, used to place the sound left or right. */
  x: number
}

export interface PlannedSound {
  name: Extract<SoundName, 'draft' | 'creak' | 'whisper' | 'footsteps' | 'knock'>
  pan: number
  gain: number
  /** Wait this long before the sound, in ms. */
  delayMs: number
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

/**
 * Choose the next ambient sound for a room. Sounds that point at a ghost only happen when a ghost is there:
 * whispers come from lonely and mischievous ghosts, footsteps and knocks from hostile and mischievous ones.
 * Pure: pass `rng` returning [0, 1).
 */
export function planRoomSound(ghosts: readonly RoomGhost[], halfWidth: number, rng: () => number): PlannedSound {
  const delayMs = 3500 + Math.floor(rng() * 5500)
  const spread = (x: number) => clamp((x / halfWidth) * 0.85, -1, 1)
  const randomPan = () => clamp((rng() * 2 - 1) * 0.9, -1, 1)

  const pool: PlannedSound['name'][] = ['draft', 'creak']
  const pick = (names: PlannedSound['name'][]) => names[Math.floor(rng() * names.length)] as PlannedSound['name']

  if (ghosts.length > 0) {
    const g = ghosts[Math.floor(rng() * ghosts.length)] as RoomGhost
    const options: PlannedSound['name'][] = [...pool]
    if (g.temperament !== 'hostile') options.push('whisper', 'whisper')
    if (g.temperament !== 'lonely') options.push('footsteps', 'knock')
    const name = pick(options)
    const fromGhost = name === 'whisper' || name === 'footsteps' || name === 'knock'
    return { name, pan: fromGhost ? spread(g.x) : randomPan(), gain: fromGhost ? 0.9 : 0.6, delayMs }
  }
  return { name: pick(pool), pan: randomPan(), gain: 0.55, delayMs }
}
