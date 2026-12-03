import { describe, expect, it } from 'vitest'
import { KNOWN_LOW_CONTRAST, TEXT_PAIRS, TOKENS, contrastRatio } from './contrast'

describe('contrast', () => {
  it('matches known WCAG values', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1)
    expect(contrastRatio('#777777', '#777777')).toBeCloseTo(1, 5)
  })

  it.each(TEXT_PAIRS)('%s on %s reaches 4.5:1', (fg, bg) => {
    expect(contrastRatio(TOKENS[fg], TOKENS[bg])).toBeGreaterThanOrEqual(4.5)
  })

  it('blood-dry is too dark for text on void, as the rules say', () => {
    expect(contrastRatio(TOKENS['blood-dry'], TOKENS.void)).toBeLessThan(4.5)
  })

  it.each(KNOWN_LOW_CONTRAST)('known finding: %s on %s is below 4.5:1 but at least 2.5:1', (fg, bg) => {
    const r = contrastRatio(TOKENS[fg], TOKENS[bg])
    expect(r).toBeLessThan(4.5)
    expect(r).toBeGreaterThanOrEqual(2.5)
  })
})
