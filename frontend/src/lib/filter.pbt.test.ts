import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { filterProperties, queryProperties, sortProperties } from './filter'
import { PROPERTIES } from './seed'
import { SORT_KEYS } from './schemas'
import { filterParamsArb, propertiesArb } from './testing/arbitraries'

const RUNS = { numRuns: 200 }
const idSet = (l: readonly { id: string }[]) => new Set(l.map((p) => p.id))
const sortedIds = (l: readonly { id: string }[]) => l.map((p) => p.id).sort()

describe('filter engine properties', () => {
  it('1. subset: any filter set returns a subset of all properties', () => {
    fc.assert(
      fc.property(propertiesArb, filterParamsArb, (all, params) => {
        const all$ = idSet(all)
        return filterProperties(all, params).every((p) => all$.has(p.id))
      }),
      RUNS,
    )
  })

  it('2. monotonic: raising minGhosts never increases the count', () => {
    fc.assert(
      fc.property(propertiesArb, filterParamsArb, fc.nat(16), fc.nat(16), (all, base, a, b) => {
        const lo = Math.min(a, b)
        const hi = Math.max(a, b)
        return (
          filterProperties(all, { ...base, minGhosts: hi }).length <=
          filterProperties(all, { ...base, minGhosts: lo }).length
        )
      }),
      RUNS,
    )
  })

  it('3. conjunction: A then B equals B then A', () => {
    fc.assert(
      fc.property(propertiesArb, filterParamsArb, filterParamsArb, (all, a, b) => {
        const fa = { ...a, sort: undefined }
        const fb = { ...b, sort: undefined }
        const ab = filterProperties(filterProperties(all, fa), fb)
        const ba = filterProperties(filterProperties(all, fb), fa)
        return JSON.stringify(sortedIds(ab)) === JSON.stringify(sortedIds(ba))
      }),
      RUNS,
    )
  })

  it('4. idempotence: applying the same filter twice equals once', () => {
    fc.assert(
      fc.property(propertiesArb, filterParamsArb, (all, params) => {
        const once = filterProperties(all, params)
        const twice = filterProperties(once, params)
        return JSON.stringify(once.map((p) => p.id)) === JSON.stringify(twice.map((p) => p.id))
      }),
      RUNS,
    )
  })

  it('5a. scariest first is non-increasing by scare level', () => {
    fc.assert(
      fc.property(propertiesArb, (all) => {
        const s = sortProperties(all, 'scariest')
        return s.every((p, i) => i === 0 || (s[i - 1]?.scareLevel ?? 0) >= p.scareLevel)
      }),
      RUNS,
    )
  })

  it('5b. price low to high is non-decreasing', () => {
    fc.assert(
      fc.property(propertiesArb, (all) => {
        const s = sortProperties(all, 'price-asc')
        return s.every((p, i) => i === 0 || (s[i - 1]?.price ?? 0) <= p.price)
      }),
      RUNS,
    )
  })

  it('5c. every sort preserves the set (no loss, no duplicates)', () => {
    fc.assert(
      fc.property(propertiesArb, fc.constantFrom(...SORT_KEYS), (all, key) => {
        const s = sortProperties(all, key)
        return s.length === all.length && JSON.stringify(sortedIds(s)) === JSON.stringify(sortedIds(all))
      }),
      RUNS,
    )
  })

  it('6. search safety: any string as q never throws and returns a subset', () => {
    fc.assert(
      fc.property(fc.string({ unit: 'binary', maxLength: 200 }), (q) => {
        const out = queryProperties(PROPERTIES, { q })
        const all = idSet(PROPERTIES)
        return out.every((p) => all.has(p.id))
      }),
      { numRuns: 500 },
    )
  })

  it('6b. search safety on regex-looking and very long input', () => {
    for (const q of ['(', '[a-', '.*', '\\', '$^', 'a'.repeat(100_000), '\u0000', '👻'.repeat(500)]) {
      expect(() => queryProperties(PROPERTIES, { q })).not.toThrow()
    }
  })
})
