import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { FilterParamsSchema } from './schemas'
import { parseFilterParams, serializeFilterParams } from './urlParams'
import { filterParamsArb } from './testing/arbitraries'

describe('url params', () => {
  it('ignores invalid values', () => {
    expect(parseFilterParams('min_ghosts=abc&scare=9&era=1600s&sort=nope&max_price=-4')).toEqual({})
  })
  it('reads valid values', () => {
    expect(parseFilterParams('q=manor&min_ghosts=5&scare=3&era=1800s&after_midnight=1&sort=price-asc')).toEqual({
      q: 'manor', minGhosts: 5, scare: 3, era: '1800s', afterMidnight: true, sort: 'price-asc',
    })
  })
  it('PBT: serialize then parse round-trips valid params', () => {
    fc.assert(
      fc.property(filterParamsArb, (p) => {
        const clean = { ...p }
        if (clean.q !== undefined && clean.q.trim() === '') delete clean.q
        if (clean.afterMidnight === false) delete clean.afterMidnight
        expect(parseFilterParams(serializeFilterParams(clean))).toEqual(clean)
      }),
      { numRuns: 300 },
    )
  })
  it('PBT: parsing arbitrary query strings always yields schema-valid params', () => {
    fc.assert(
      fc.property(fc.string({ maxLength: 120 }), (s) => FilterParamsSchema.safeParse(parseFilterParams(s)).success),
      { numRuns: 500 },
    )
  })
})
