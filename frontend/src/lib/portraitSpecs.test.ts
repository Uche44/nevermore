import { describe, expect, it } from 'vitest'
import { PORTRAITS, PortraitSpecSchema, expressionFor, portraitKey, portraitSpec } from './portraitSpecs'
import { PROPERTIES } from './seed'

describe('portrait specs', () => {
  const residents = PROPERTIES.flatMap((p) => p.residents)

  it('every seeded resident has a hand-made portrait, and there are no strays', () => {
    for (const r of residents) expect(PORTRAITS[r.id], r.id).toBeDefined()
    const ids = new Set(residents.map((r) => r.id))
    for (const id of Object.keys(PORTRAITS)) expect(ids.has(id), `${id} is not a resident`).toBe(true)
  })

  it('every spec passes the schema', () => {
    for (const [id, spec] of Object.entries(PORTRAITS)) expect(PortraitSpecSchema.safeParse(spec).success, id).toBe(true)
  })

  it('no two residents share a look', () => {
    const keys = residents.map((r) => portraitKey(portraitSpec(r.id)))
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('unknown ids still get a stable portrait', () => {
    expect(portraitSpec('someone-new')).toEqual(portraitSpec('someone-new'))
    expect(PortraitSpecSchema.safeParse(portraitSpec('someone-new')).success).toBe(true)
  })

  it('temperament shows in the face, and Faint of Heart softens a hostile one', () => {
    expect(expressionFor('hostile', false).mouth).toBe('frown')
    expect(expressionFor('lonely', false).lids).toBe('sleepy')
    expect(expressionFor('mischievous', false).mouth).toBe('smirk')
    expect(expressionFor('hostile', true).mouth).toBe('smile')
    expect(expressionFor('lonely', true)).toEqual(expressionFor('lonely', false))
  })
})
