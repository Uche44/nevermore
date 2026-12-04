import fc from 'fast-check'
import { describe, it } from 'vitest'
import { SOUND_NAMES, ambienceGain, motionAllowed, soundAllowed, type Settings } from './settings'

const settingsArb: fc.Arbitrary<Settings> = fc.record({
  faint: fc.boolean(),
  muted: fc.boolean(),
  scares: fc.boolean(),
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
  it('Faint of Heart never plays heartbeat, giggle, drip, whisper, footsteps, knock, sting or whoosh', () => {
    fc.assert(
      fc.property(settingsArb, fc.constantFrom('heartbeat', 'giggle', 'drip', 'whisper', 'footsteps', 'knock', 'sting', 'whoosh'), (s, n) =>
        !s.faint || !soundAllowed(s, n, true),
      ),
    )
  })
  it('reduced motion never plays the drip sound, since the drips do not move', () => {
    fc.assert(fc.property(settingsArb, (s) => !s.reducedMotion || !soundAllowed(s, 'drip', true)))
  })
  it('the sting needs opt-in and never plays with Faint of Heart or reduced motion', () => {
    fc.assert(
      fc.property(settingsArb, (s) => {
        const ok = soundAllowed(s, 'sting', true)
        if (!s.scares || s.faint || s.reducedMotion) return !ok
        return ok === !s.muted
      }),
    )
  })
  it('ambience is silent when muted or locked, and Faint is never louder than normal', () => {
    fc.assert(
      fc.property(settingsArb, fc.boolean(), (s, unlocked) => {
        const g = ambienceGain(s, unlocked)
        if (s.muted || !unlocked) return g === 0
        return g > 0 && ambienceGain({ ...s, faint: true }, unlocked) <= ambienceGain({ ...s, faint: false }, unlocked)
      }),
    )
  })
})
