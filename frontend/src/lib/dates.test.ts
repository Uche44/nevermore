import { describe, expect, it } from 'vitest'
import { formatPrice, localDateString } from './dates'

describe('dates', () => {
  it('formats local dates with padding', () => {
    expect(localDateString(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
  it('formats prices', () => {
    expect(formatPrice(480000)).toBe('$480,000')
  })
})
