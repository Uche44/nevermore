import { describe, expect, it } from 'vitest'
import { ROOM_D, allLayouts, getLayout, ghostsInHouse, ghostsInRoom, houseBounds, roomOrigin, roomWidth } from './houseLayouts'
import { PROPERTIES } from './seed'

describe('house layouts', () => {
  it('has a layout for every property in the seed', () => {
    for (const property of PROPERTIES) expect(getLayout(property.id), property.id).toBeDefined()
    expect(getLayout('nowhere')).toBeUndefined()
  })

  it.each(allLayouts().map((l) => [l.propertyId, l] as const))('%s: every resident has an existing room', (_id, l) => {
    const property = PROPERTIES.find((p) => p.id === l.propertyId)
    expect(property).toBeDefined()
    const roomIds = new Set(l.rooms.map((r) => r.id))
    for (const r of property?.residents ?? []) {
      expect(l.residentRoom[r.id], r.id).toBeDefined()
      expect(roomIds.has(l.residentRoom[r.id] as string)).toBe(true)
    }
    for (const id of Object.keys(l.residentRoom)) {
      expect(property?.residents.some((r) => r.id === id), `${id} is not a resident`).toBe(true)
    }
  })

  it.each(allLayouts().map((l) => [l.propertyId, l] as const))('%s: ghost anchors and props sit inside their rooms', (_id, l) => {
    for (const room of l.rooms) {
      const hw = roomWidth(room) / 2
      for (const [x, z] of room.ghostAnchors) {
        expect(Math.abs(x)).toBeLessThanOrEqual(hw - 0.4)
        expect(Math.abs(z)).toBeLessThanOrEqual(ROOM_D / 2 - 0.4)
      }
      for (const prop of room.props) {
        expect(Math.abs(prop.x), `${room.id}/${prop.kind}`).toBeLessThanOrEqual(hw)
        expect(Math.abs(prop.z), `${room.id}/${prop.kind}`).toBeLessThanOrEqual(ROOM_D / 2)
      }
    }
  })

  it.each(allLayouts().map((l) => [l.propertyId, l] as const))('%s: rooms do not overlap', (_id, l) => {
    const seen = new Set<string>()
    for (const r of l.rooms) {
      for (let c = r.colStart; c < r.colStart + r.colSpan; c++) {
        const key = `${c}:${r.floor}`
        expect(seen.has(key), key).toBe(false)
        seen.add(key)
      }
      expect(r.colStart + r.colSpan).toBeLessThanOrEqual(l.cols)
    }
  })

  it.each(allLayouts().map((l) => [l.propertyId, l] as const))('%s: every room has enough anchors for the residents housed there', (_id, l) => {
    const property = PROPERTIES.find((p) => p.id === l.propertyId)
    if (!property) throw new Error('missing fixture')
    for (const room of l.rooms) {
      const housed = property.residents.filter((r) => l.residentRoom[r.id] === room.id).length
      expect(room.ghostAnchors.length, room.id).toBeGreaterThanOrEqual(housed)
    }
  })

  it('places rooms on a grid centered on x = 0 with the lowest floor at y = 0', () => {
    const l = getLayout('blackwood-manor')
    if (!l) throw new Error('missing fixture')
    const byId = Object.fromEntries(l.rooms.map((r) => [r.id, roomOrigin(l, r)]))
    expect(byId.cellar?.[0]).toBe(0)
    expect(byId.cellar?.[1]).toBe(0)
    expect(byId.hall?.[0]).toBeLessThan(0)
    expect(byId.dining?.[0]).toBeGreaterThan(0)
    expect(byId.nursery?.[1]).toBeGreaterThan(byId.hall?.[1] ?? 0)
    expect(houseBounds(l).size[0]).toBe(12)
  })

  it('shows Barnaby and the Organist in the music room at midnight, and nobody at noon', () => {
    const l = getLayout('blackwood-manor')
    const property = PROPERTIES.find((p) => p.id === 'blackwood-manor')
    if (!l || !property) throw new Error('missing fixture')
    expect(ghostsInRoom(l, property, 'music', 0).map((g) => g.resident.id).sort()).toEqual(['barnaby-wick', 'the-organist'])
    expect(ghostsInHouse(l, property, 12)).toHaveLength(0)
  })

  it('Hollowmere: Granny is in the kitchen at teatime and Percival in the pantry after supper', () => {
    const l = getLayout('hollowmere-cottage')
    const property = PROPERTIES.find((p) => p.id === 'hollowmere-cottage')
    if (!l || !property) throw new Error('missing fixture')
    expect(ghostsInRoom(l, property, 'kitchen', 16).map((g) => g.resident.id)).toEqual(['granny-wren'])
    expect(ghostsInRoom(l, property, 'pantry', 21).map((g) => g.resident.id)).toEqual(['percival'])
    expect(ghostsInHouse(l, property, 4)).toHaveLength(0)
  })

  it('Saint Ember: Hob rings at noon in the belfry, the Soprano sings in the loft at midnight', () => {
    const l = getLayout('saint-ember-chapel')
    const property = PROPERTIES.find((p) => p.id === 'saint-ember-chapel')
    if (!l || !property) throw new Error('missing fixture')
    expect(ghostsInRoom(l, property, 'belfry', 13).map((g) => g.resident.id)).toEqual(['little-hob'])
    expect(ghostsInRoom(l, property, 'loft', 0).map((g) => g.resident.id)).toEqual(['the-soprano'])
    expect(ghostsInHouse(l, property, 10)).toHaveLength(0)
  })

  it('Marrow Point: the keeper is in the lantern room by night and gone by day', () => {
    const l = getLayout('marrow-point-lighthouse')
    const property = PROPERTIES.find((p) => p.id === 'marrow-point-lighthouse')
    if (!l || !property) throw new Error('missing fixture')
    expect(ghostsInRoom(l, property, 'lantern', 22).map((g) => g.resident.id)).toEqual(['keeper-hobb'])
    expect(ghostsInRoom(l, property, 'lantern', 12)).toHaveLength(0)
    expect(ghostsInRoom(l, property, 'landing', 7).map((g) => g.resident.id)).toEqual(['old-gull-eye'])
  })

  it('Gallows Row: the portrait watches in business hours and Mrs. Grimsby turns the dial at six', () => {
    const l = getLayout('gallows-row-townhouse')
    const property = PROPERTIES.find((p) => p.id === 'gallows-row-townhouse')
    if (!l || !property) throw new Error('missing fixture')
    expect(ghostsInRoom(l, property, 'hall', 12).map((g) => g.resident.id)).toEqual(['the-portrait'])
    expect(ghostsInRoom(l, property, 'parlour', 18).map((g) => g.resident.id)).toEqual(['mrs-grimsby'])
    expect(ghostsInRoom(l, property, 'parlour', 1).map((g) => g.resident.id)).toEqual(['tobias-the-lodger'])
  })
})
