import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { planEntryWhisper, planRoomSound, type RoomGhost } from './roomSounds'

const ghostArb: fc.Arbitrary<RoomGhost> = fc.record({
  temperament: fc.constantFrom('hostile', 'lonely', 'mischievous'),
  x: fc.double({ min: -6, max: 6, noNaN: true }),
})
const rngArb = fc.array(fc.double({ min: 0, max: 1, noNaN: true, maxExcluded: true }), { minLength: 1, maxLength: 12 })

function seeded(values: number[]): () => number {
  let i = 0
  return () => values[i++ % values.length] as number
}

describe('room sound plan', () => {
  it('pan stays in [-1, 1], gain in [0, 1], delay positive', () => {
    fc.assert(
      fc.property(fc.array(ghostArb, { maxLength: 4 }), rngArb, (ghosts, values) => {
        const s = planRoomSound(ghosts, 3, seeded(values))
        return s.pan >= -1 && s.pan <= 1 && s.gain >= 0 && s.gain <= 1 && s.delayMs > 0
      }),
    )
  })

  it('an empty room never walks or knocks, but it does whisper', () => {
    fc.assert(
      fc.property(rngArb, (values) => {
        const s = planRoomSound([], 3, seeded(values))
        return s.name === 'draft' || s.name === 'creak' || s.name === 'whisper'
      }),
    )
    const names = new Set<string>()
    for (let i = 0; i < 40; i++) names.add(planRoomSound([], 3, seeded([0.5, i / 40, 0.7])).name)
    expect(names.has('whisper')).toBe(true)
  })

  it('lonely ghosts never knock or walk, and every temperament can whisper', () => {
    fc.assert(
      fc.property(rngArb, fc.double({ min: -3, max: 3, noNaN: true }), (values, x) => {
        const lonely = planRoomSound([{ temperament: 'lonely', x }], 3, seeded(values)).name
        return lonely !== 'knock' && lonely !== 'footsteps'
      }),
    )
    for (const temperament of ['hostile', 'lonely', 'mischievous'] as const) {
      const names = new Set<string>()
      for (let i = 0; i < 60; i++) names.add(planRoomSound([{ temperament, x: 0 }], 3, seeded([0.01, i / 60, 0.5])).name)
      expect(names.has('whisper'), temperament).toBe(true)
    }
  })

  it('the entry whisper is always a whisper, soon, and panned inside [-1, 1]', () => {
    fc.assert(
      fc.property(fc.array(ghostArb, { maxLength: 4 }), rngArb, (ghosts, values) => {
        const s = planEntryWhisper(ghosts, 3, seeded(values))
        return s.name === 'whisper' && s.delayMs >= 900 && s.delayMs < 2100 && s.pan >= -1 && s.pan <= 1 && s.gain > 0 && s.gain <= 1
      }),
    )
  })
})
