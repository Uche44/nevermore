/** Where the lobes of the card trim hang, as a percent of card width. Streaks start under these so they look like they come from the trim. */
export const LOBE_X: readonly number[] = [27, 38, 49.3, 60.7, 72, 82.7, 93.7]

export interface BloodRun {
  /** Horizontal position, percent of card width. One of `LOBE_X`. */
  x: number
  /** Streak length at rest, in px. */
  l0: number
  /** Streak length just before the drop lets go, in px. Always longer than `l0`. */
  l1: number
  /** Streak width in px, close to the width of a lobe tip. */
  w: number
  /** Distance the detached drop falls below the tip, in px. */
  fall: number
  /** Seconds for one full drip cycle: swell, let go, fall, re-form. */
  dur: number
  /** Seconds into the cycle at page load, so no two streaks move in step. */
  offset: number
}

/** FNV-1a, then mulberry32: a tiny seeded generator so each card keeps the same streaks on every render. */
function seededRng(seed: string): () => number {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  let a = h >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return (((t ^ (t >>> 14)) >>> 0) % 1_000_000) / 1_000_000
  }
}

/**
 * Blood streaks for a card, deterministic for a given seed. One streak per scare level, so the blood is a gauge: a scare 5
 * house bleeds from five lobes, a scare 2 house from two. Blood runs down from the trim, a bulb swells at the tip, the drop
 * lets go and falls. Lengths are capped so everything stays in the top part of the card art.
 */
export function bloodRuns(seed: string, count: number): BloodRun[] {
  const rng = seededRng(seed)
  const lobes = [...LOBE_X]
  // Shuffle, then keep the first 4 or 5.
  for (let i = lobes.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    const a = lobes[i] as number
    lobes[i] = lobes[j] as number
    lobes[j] = a
  }
  const n = Number.isFinite(count) ? Math.min(LOBE_X.length, Math.max(0, Math.floor(count))) : 0
  return lobes.slice(0, n).map((x) => {
    const l0 = 22 + Math.round(rng() * 46)
    return {
      x,
      l0,
      l1: l0 + 12 + Math.round(rng() * 10),
      w: 6 + Math.round(rng() * 2),
      fall: 60 + Math.round(rng() * 30),
      dur: Math.round((6.5 + rng() * 4.5) * 10) / 10,
      offset: Math.round(rng() * 100) / 10,
    }
  })
}
