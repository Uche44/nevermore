import fc from 'fast-check'
import { describe, it } from 'vitest'
import { SOUND_NAMES, motionAllowed, soundAllowed, type Settings } from './settings'

const settingsArb: fc.Arbitrary<Settings> = fc.record({
  faint: fc.boolean(),
  muted: fc.boolean(),
  reducedMotion: fc.boolean(),
})
const soundArb = fc.constantFrom(...SOUND_NAMES)

describe('settings properties', () => {
  it('motion is never allowed when reducedMotion or faint is on', () => {
    fc.assert(
      fc.property(settingsArb, (s) => !(s.reducedMotion || s.faint) || !motionAllowed(s)),
    )
  })
  it('muted or locked audio never plays anything', () => {
    fc.assert(
      fc.property(settingsArb, soundArb, fc.boolean(), (s, n, unlocked) =>
        !(s.muted || !unlocked) || !soundAllowed(s, n, unlocked),
      ),
    )
  })
  it('Faint of Heart never plays heartbeat or giggle', () => {
    fc.assert(
      fc.property(settingsArb, fc.constantFrom('heartbeat', 'giggle'), (s, n) =>
        !s.faint || !soundAllowed(s, n, true),
      ),
    )
  })
})
