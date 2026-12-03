import { describe, expect, it } from 'vitest'
import { eraOf, filterProperties, isActiveAfterMidnight, queryProperties, windowCoversHour } from './filter'
import { PROPERTIES } from './seed'

const ids = (list: readonly { id: string }[]) => list.map((p) => p.id)

describe('filters on the real seed', () => {
  it('returns all five with no filters', () => {
    expect(filterProperties(PROPERTIES, {})).toHaveLength(5)
  })
  it('minGhosts keeps ghostCount >= N', () => {
    expect(ids(filterProperties(PROPERTIES, { minGhosts: 7 })).sort()).toEqual(['blackwood-manor', 'marrow-point-lighthouse'])
  })
  it('maxPrice keeps price <= P', () => {
    expect(ids(filterProperties(PROPERTIES, { maxPrice: 210_000 })).sort()).toEqual(['gallows-row-townhouse', 'hollowmere-cottage'])
  })
  it('scare keeps scareLevel >= S', () => {
    expect(ids(filterProperties(PROPERTIES, { scare: 5 }))).toEqual(['marrow-point-lighthouse'])
  })
  it('era buckets by build year', () => {
    expect(eraOf(1798)).toBe('1700s')
    expect(eraOf(1887)).toBe('1800s')
    expect(eraOf(1900)).toBe('1900s')
    expect(ids(filterProperties(PROPERTIES, { era: '1700s' }))).toEqual(['saint-ember-chapel'])
  })
  it('search matches names, locations and resident names, case-insensitive', () => {
    expect(ids(filterProperties(PROPERTIES, { q: 'LITTLE mae' }))).toEqual(['blackwood-manor'])
    expect(ids(filterProperties(PROPERTIES, { q: 'gull rock' }))).toEqual(['marrow-point-lighthouse'])
  })
  it('combines filters with AND', () => {
    expect(ids(filterProperties(PROPERTIES, { minGhosts: 5, maxPrice: 300_000 }))).toEqual(['marrow-point-lighthouse'])
  })
  it('returns an empty list when nothing matches', () => {
    expect(filterProperties(PROPERTIES, { q: 'zzzz-nothing' })).toEqual([])
  })
})

describe('after midnight', () => {
  it('handles wrap-around windows', () => {
    expect(windowCoversHour({ startHour: 22, endHour: 2, label: '' }, 0)).toBe(true)
    expect(windowCoversHour({ startHour: 22, endHour: 2, label: '' }, 12)).toBe(false)
    expect(windowCoversHour({ startHour: 5, endHour: 7, label: '' }, 6)).toBe(true)
  })
  it('excludes houses whose residents are only active by day or evening', () => {
    const hollow = PROPERTIES.find((p) => p.id === 'hollowmere-cottage')
    expect(hollow && isActiveAfterMidnight(hollow)).toBe(false)
    expect(ids(filterProperties(PROPERTIES, { afterMidnight: true }))).not.toContain('hollowmere-cottage')
  })
})

describe('sorting', () => {
  it('defaults to scariest first', () => {
    expect(queryProperties(PROPERTIES, {})[0]?.id).toBe('marrow-point-lighthouse')
  })
  it('price-asc is cheapest first', () => {
    expect(queryProperties(PROPERTIES, { sort: 'price-asc' })[0]?.id).toBe('hollowmere-cottage')
  })
  it('does not mutate the input', () => {
    const before = ids(PROPERTIES)
    queryProperties(PROPERTIES, { sort: 'price-desc' })
    expect(ids(PROPERTIES)).toEqual(before)
  })
})
