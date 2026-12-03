import { describe, expect, it } from 'vitest'
import { PropertySchema } from './schemas'
import { PROPERTIES } from './seed'

describe('seed data', () => {
  it('has exactly five properties with unique ids', () => {
    expect(PROPERTIES).toHaveLength(5)
    expect(new Set(PROPERTIES.map((p) => p.id)).size).toBe(5)
  })

  it.each(PROPERTIES.map((p) => [p.name, p] as const))('%s matches the schema', (_name, p) => {
    expect(PropertySchema.safeParse(p).success).toBe(true)
  })

  it('matches the brief for price, ghosts and scare', () => {
    const got = PROPERTIES.map((p) => [p.id, p.price, p.ghostCount, p.scareLevel])
    expect(got).toEqual([
      ['blackwood-manor', 480_000, 7, 4],
      ['hollowmere-cottage', 145_000, 2, 2],
      ['saint-ember-chapel', 320_000, 5, 3],
      ['marrow-point-lighthouse', 275_000, 9, 5],
      ['gallows-row-townhouse', 210_000, 4, 3],
    ])
  })

  it('Blackwood has the three named residents from the brief', () => {
    const names = PROPERTIES[0]?.residents.map((r) => r.name) ?? []
    expect(names).toEqual(expect.arrayContaining(['Dr. Alder Blackwood', 'Little Mae', 'The Housekeeper']))
  })
})
