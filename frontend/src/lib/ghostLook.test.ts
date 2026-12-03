import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { TEMPERAMENTS } from './schemas'
import { ACCESSORIES, BODIES, EYES, MOUTHS, TEMPERAMENT_COLOR, ghostLook } from './ghostLook'

describe('ghostLook', () => {
  it('PBT: deterministic and always valid, color follows temperament', () => {
    fc.assert(
      fc.property(fc.string(), fc.constantFrom(...TEMPERAMENTS), (seed, t) => {
        const a = ghostLook(seed, t)
        expect(a).toEqual(ghostLook(seed, t))
        expect(BODIES).toContain(a.body)
        expect(EYES).toContain(a.eyes)
        expect(MOUTHS).toContain(a.mouth)
        expect(ACCESSORIES).toContain(a.accessory)
        expect(a.color).toBe(TEMPERAMENT_COLOR[t])
      }),
    )
  })
})
