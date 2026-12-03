import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { SCARE_CHANCE, SCARE_COOLDOWN_MS, shouldScare, type ScareInput } from './jumpScare'

const inputArb: fc.Arbitrary<ScareInput> = fc.record({
  scaresEnabled: fc.boolean(),
  faint: fc.boolean(),
  reducedMotion: fc.boolean(),
  ghostPresent: fc.boolean(),
  now: fc.integer({ min: 0, max: 10_000_000 }),
  lastAt: fc.option(fc.integer({ min: 0, max: 10_000_000 }), { nil: null }),
  roll: fc.double({ min: 0, max: 1, noNaN: true, maxExcluded: true }),
})

describe('jump scare policy', () => {
  it('never fires without opt-in, in Faint of Heart, with reduced motion, or with no ghost', () => {
    fc.assert(
      fc.property(inputArb, (i) => {
        const blocked = !i.scaresEnabled || i.faint || i.reducedMotion || !i.ghostPresent
        return !blocked || !shouldScare(i)
      }),
    )
  })

  it('never fires inside the cooldown', () => {
    fc.assert(
      fc.property(inputArb, fc.integer({ min: 0, max: SCARE_COOLDOWN_MS - 1 }), (i, since) => {
        const input = { ...i, lastAt: i.now - since }
        return !shouldScare(input)
      }),
    )
  })

  it('fires only when the roll is under the chance', () => {
    fc.assert(
      fc.property(inputArb, (i) => !shouldScare(i) || i.roll < SCARE_CHANCE),
    )
  })

  it('fires when everything allows it and the roll is low', () => {
    expect(
      shouldScare({ scaresEnabled: true, faint: false, reducedMotion: false, ghostPresent: true, now: 100_000, lastAt: null, roll: 0 }),
    ).toBe(true)
    expect(
      shouldScare({ scaresEnabled: true, faint: false, reducedMotion: false, ghostPresent: true, now: 100_000, lastAt: 100_000 - SCARE_COOLDOWN_MS, roll: 0 }),
    ).toBe(true)
  })
})
