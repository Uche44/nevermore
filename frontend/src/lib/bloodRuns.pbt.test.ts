import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { LOBE_X, bloodRuns } from './bloodRuns'

describe('bloodRuns', () => {
  it('is deterministic for a seed', () => {
    fc.assert(fc.property(fc.string(), (seed) => JSON.stringify(bloodRuns(seed)) === JSON.stringify(bloodRuns(seed))))
  })

  it('gives 4 or 5 streaks on distinct lobes of the trim', () => {
    fc.assert(
      fc.property(fc.string(), (seed) => {
        const runs = bloodRuns(seed)
        const xs = runs.map((r) => r.x)
        return runs.length >= 4 && runs.length <= 5 && new Set(xs).size === xs.length && xs.every((x) => LOBE_X.includes(x))
      }),
    )
  })

  it('keeps every number finite, ordered and inside the art', () => {
    fc.assert(
      fc.property(fc.string(), (seed) =>
        bloodRuns(seed).every(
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
    const ids = ['blackwood-manor', 'hollowmere-cottage', 'saint-ember-chapel', 'marrow-point-lighthouse', 'gallows-row-townhouse']
    expect(new Set(ids.map((id) => JSON.stringify(bloodRuns(id)))).size).toBe(ids.length)
  })
})
