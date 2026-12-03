import fc from 'fast-check'
import { describe, it } from 'vitest'
import { VIEWING_HOURS } from './schemas'
import { readViewings, submitViewing, type ViewingStorage } from './viewings'
import { makeDeps, validInput } from './testing/viewingFixtures'

function memory(): ViewingStorage & { size: () => number } {
  const m = new Map<string, string>()
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), size: () => m.size }
}

const anything = fc.anything({ withNullPrototype: true, withBigInt: true, withDate: true, withSparseArray: true })

describe('booking validation properties', () => {
  it('7a. arbitrary junk is rejected without throwing and without saving', () => {
    fc.assert(
      fc.property(anything, (junk) => {
        const storage = memory()
        const res = submitViewing(junk, makeDeps(storage))
        return !res.ok && storage.size() === 0
      }),
      { numRuns: 500 },
    )
  })

  it('7b. any single invalid field on an otherwise valid payload is rejected and nothing saved', () => {
    const badField = fc.oneof(
      fc.record({ name: fc.constantFrom('', ' ', 'a', 'x'.repeat(81)) }),
      fc.record({ email: fc.constantFrom('', 'nope', 'a@', '@b.c', 'a b@c.d') }),
      fc.record({ date: fc.constantFrom('', '2020-01-01', '2026-13-01', '2027-02-30', 'tomorrow') }),
      fc.record({ hour: fc.string().filter((s) => !(VIEWING_HOURS as readonly string[]).includes(s)) }),
      fc.record({ partySize: fc.oneof(fc.integer({ max: 0 }), fc.integer({ min: 7 }), fc.double({ noInteger: true }), fc.constant(NaN)) }),
      fc.record({ acknowledged: fc.oneof(fc.constant(false), fc.constant('true'), fc.constant(undefined)) }),
      fc.record({ propertyId: fc.string().filter((s) => s !== 'blackwood-manor').map((s) => `x-${s}`) }),
    )
    fc.assert(
      fc.property(badField, (bad) => {
        const storage = memory()
        const res = submitViewing({ ...validInput, ...bad }, makeDeps(storage))
        return !res.ok && storage.size() === 0 && readViewings(storage).length === 0
      }),
      { numRuns: 400 },
    )
  })

  it('7c. valid payloads are accepted and stored exactly once', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 6 }), fc.constantFrom(...VIEWING_HOURS), (partySize, hour) => {
        const storage = memory()
        const res = submitViewing({ ...validInput, partySize, hour }, makeDeps(storage))
        return res.ok && readViewings(storage).length === 1
      }),
      { numRuns: 100 },
    )
  })
})
