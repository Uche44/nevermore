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
 * Choose the next ambient sound for a room. Whispers are the room's main voice: every room whispers, ghosts or not
 * (the house itself murmurs), and every temperament can whisper. Footsteps and knocks still point at a ghost and only
 * happen when a hostile or mischievous one is there. Pure: pass `rng` returning [0, 1).
 */
export function planRoomSound(ghosts: readonly RoomGhost[], halfWidth: number, rng: () => number): PlannedSound {
  const delayMs = 3000 + Math.floor(rng() * 4500)
  const spread = (x: number) => clamp((x / halfWidth) * 0.85, -1, 1)
  const randomPan = () => clamp((rng() * 2 - 1) * 0.9, -1, 1)
  const pick = (names: PlannedSound['name'][]) => names[Math.floor(rng() * names.length)] as PlannedSound['name']

  if (ghosts.length > 0) {
    const g = ghosts[Math.floor(rng() * ghosts.length)] as RoomGhost
    const options: PlannedSound['name'][] = ['draft', 'creak', 'whisper', 'whisper', 'whisper', 'whisper']
    if (g.temperament !== 'lonely') options.push('footsteps', 'knock')
    const name = pick(options)
    const fromGhost = name === 'whisper' || name === 'footsteps' || name === 'knock'
    return { name, pan: fromGhost ? spread(g.x) : randomPan(), gain: fromGhost ? 0.9 : 0.6, delayMs }
  }
  // An empty room: the walls whisper from somewhere.
  const name = pick(['draft', 'creak', 'whisper', 'whisper', 'whisper'])
  return { name, pan: randomPan(), gain: name === 'whisper' ? 0.75 : 0.55, delayMs }
}

/** The first whisper after stepping into a room: soon, so the room greets the visitor. */
export function planEntryWhisper(ghosts: readonly RoomGhost[], halfWidth: number, rng: () => number): PlannedSound {
  const delayMs = 900 + Math.floor(rng() * 1100)
  if (ghosts.length > 0) {
    const g = ghosts[Math.floor(rng() * ghosts.length)] as RoomGhost
    return { name: 'whisper', pan: clamp((g.x / halfWidth) * 0.85, -1, 1), gain: 0.9, delayMs }
  }
  return { name: 'whisper', pan: clamp((rng() * 2 - 1) * 0.9, -1, 1), gain: 0.75, delayMs }
}
