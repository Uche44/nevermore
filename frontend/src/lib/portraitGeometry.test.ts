import { describe, expect, it } from 'vitest'
import { faceMetrics, facePath } from './portraitGeometry'
import { AGES, FACES } from './portraitSpecs'

describe('face metrics', () => {
  for (const face of FACES) {
    for (const age of AGES) {
      it(`${face} ${age}: features sit in order inside the 120 x 140 box`, () => {
        const m = faceMetrics({ face, age })
        expect(m.top).toBeGreaterThan(20)
        expect(m.chin).toBeLessThan(100)
        expect(m.top).toBeLessThan(m.fringeY)
        expect(m.fringeY).toBeLessThan(m.eyeY)
        expect(m.eyeY).toBeLessThan(m.noseY)
        expect(m.noseY).toBeLessThan(m.mouthY)
        expect(m.mouthY).toBeLessThan(m.chin)
        expect(60 - m.w).toBeGreaterThan(20)
        expect(60 + m.w).toBeLessThan(100)
        expect(facePath(m)).not.toMatch(/NaN|undefined/)
      })
    }
  }
})
