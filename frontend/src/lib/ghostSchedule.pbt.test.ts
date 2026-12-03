import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { PROPERTIES } from './seed'
import { activeAt, hourLabel, residentsAt, unconfirmedCount } from './ghostSchedule'
import type { Resident } from './schemas'

const hourArb = fc.integer({ min: 0, max: 23 })
const residentArb: fc.Arbitrary<Resident> = fc.record({
  id: fc.constant('r'),
  name: fc.constant('R'),
  yearOfDeath: fc.constant(1900),
  cause: fc.constant('x'),
  temperament: fc.constantFrom('hostile', 'lonely', 'mischievous'),
  activeHours: fc.record({ startHour: hourArb, endHour: hourArb, label: fc.constant('l') }),
})

describe('ghost schedule properties', () => {
  it('a window that does not wrap is active exactly for start <= hour < end', () => {
    fc.assert(
      fc.property(residentArb, hourArb, (r, h) => {
        const { startHour: s, endHour: e } = r.activeHours
        fc.pre(s < e)
        return activeAt(r, h) === (h >= s && h < e)
      }),
    )
  })

  it('a window that wraps past midnight is active at its start and just before its end is not', () => {
    fc.assert(
      fc.property(residentArb, (r) => {
        const { startHour: s, endHour: e } = r.activeHours
        fc.pre(e < s)
        return activeAt(r, s) && activeAt(r, 23) && !activeAt(r, e) && activeAt(r, 0) === e > 0
      }),
    )
  })

  it('every non-empty window is active for exactly the expected number of hours', () => {
    fc.assert(
      fc.property(residentArb, (r) => {
        const { startHour: s, endHour: e } = r.activeHours
        fc.pre(s !== e)
        const active = Array.from({ length: 24 }, (_, h) => h).filter((h) => activeAt(r, h)).length
        return active === (s < e ? e - s : 24 - s + e)
      }),
    )
  })

  it('never shows more ghosts than the property has, at any hour', () => {
    fc.assert(
      fc.property(fc.constantFrom(...PROPERTIES), hourArb, (p, h) => residentsAt(p, h).length <= p.ghostCount),
    )
  })

  it('every shown resident is active and on the register', () => {
    fc.assert(
      fc.property(fc.constantFrom(...PROPERTIES), hourArb, (p, h) =>
        residentsAt(p, h).every((r) => activeAt(r, h) && p.residents.includes(r)),
      ),
    )
  })
})

describe('ghost schedule examples', () => {
  it('formats hours', () => {
    expect(hourLabel(0)).toBe('12:00 a.m.')
    expect(hourLabel(12)).toBe('12:00 p.m.')
    expect(hourLabel(15)).toBe('3:00 p.m.')
    expect(hourLabel(23)).toBe('11:00 p.m.')
  })
  it('counts unconfirmed ghosts', () => {
    const blackwood = PROPERTIES.find((p) => p.id === 'blackwood-manor')
    expect(blackwood && unconfirmedCount(blackwood)).toBe(0)
    const lighthouse = PROPERTIES.find((p) => p.id === 'marrow-point-lighthouse')
    expect(lighthouse && unconfirmedCount(lighthouse)).toBeGreaterThan(0)
  })
  it('Barnaby Wick is up at midnight but not at noon', () => {
    const p = PROPERTIES.find((x) => x.id === 'blackwood-manor')
    expect(p && residentsAt(p, 0).map((r) => r.id)).toContain('barnaby-wick')
    expect(p && residentsAt(p, 12).map((r) => r.id)).not.toContain('barnaby-wick')
  })
})
