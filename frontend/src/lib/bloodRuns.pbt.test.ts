import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { LOBE_X, bloodRuns } from './bloodRuns'

const count = fc.integer({ min: 0, max: 7 })

describe('bloodRuns', () => {
  it('is deterministic for a seed and count', () => {
    fc.assert(fc.property(fc.string(), count, (seed, n) => JSON.stringify(bloodRuns(seed, n)) === JSON.stringify(bloodRuns(seed, n))))
  })

  it('draws exactly one streak per scare level, on distinct lobes of the trim', () => {
    fc.assert(
      fc.property(fc.string(), count, (seed, n) => {
        const runs = bloodRuns(seed, n)
        const xs = runs.map((r) => r.x)
        return runs.length === Math.min(n, LOBE_X.length) && new Set(xs).size === xs.length && xs.every((x) => LOBE_X.includes(x))
      }),
    )
  })

  it('never draws a streak for a nonsense count', () => {
    for (const n of [NaN, -3, Infinity * 0, 0]) expect(bloodRuns('x', n)).toHaveLength(0)
    expect(bloodRuns('x', 99)).toHaveLength(LOBE_X.length)
  })

  it('keeps every number finite, ordered and inside the art', () => {
    fc.assert(
      fc.property(fc.string(), count, (seed, n) =>
        bloodRuns(seed, n).every(
          (r) =>
            [r.l0, r.l1, r.w, r.fall, r.dur, r.offset].every(Number.isFinite) &&
            r.l0 > 0 &&
            r.l1 > r.l0 &&
            r.l1 + r.fall <= 190 &&
            r.dur >= 6 &&
            r.dur <= 11.5 &&
            r.offset >= 0 &&
            r.offset <= 10,
        ),
      ),
    )
  })

  it('gives the seeded houses different streaks', () => {
    const ids = ['blackwood-manor', 'saint-ember-chapel', 'marrow-point-lighthouse', 'gallows-row-townhouse']
    expect(new Set(ids.map((id) => JSON.stringify(bloodRuns(id, 3)))).size).toBe(ids.length)
  })
})
