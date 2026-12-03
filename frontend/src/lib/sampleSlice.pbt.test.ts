import fc from 'fast-check'
import { describe, it } from 'vitest'
import { pickSlice } from './sampleSlice'

const unit = fc.double({ min: 0, max: 1, noNaN: true, maxExcluded: true })

describe('pickSlice', () => {
  it('always stays inside the recording, for any length', () => {
    fc.assert(
      fc.property(fc.double({ min: 0, max: 600, noNaN: true }), unit, unit, (len, a, b) => {
        const vals = [a, b]
        let i = 0
        const s = pickSlice(len, () => vals[i++ % 2] as number)
        return s.offset >= 0 && s.duration >= 0 && s.offset + s.duration <= len + 1e-9
      }),
    )
  })

  it('never returns NaN for odd lengths', () => {
    fc.assert(
      fc.property(fc.oneof(fc.constant(NaN), fc.constant(Infinity), fc.constant(-3), fc.double()), (len) => {
        const s = pickSlice(len, () => 0.5)
        return Number.isFinite(s.offset) && Number.isFinite(s.duration)
      }),
    )
  })

  it('plays a slice of 2 to 3.5 s from a long recording', () => {
    fc.assert(
      fc.property(fc.double({ min: 10, max: 600, noNaN: true }), unit, unit, (len, a, b) => {
        const vals = [a, b]
        let i = 0
        const s = pickSlice(len, () => vals[i++ % 2] as number)
        return s.duration >= 2 && s.duration <= 3.5
      }),
    )
  })
})
