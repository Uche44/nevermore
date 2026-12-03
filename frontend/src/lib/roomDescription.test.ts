import { describe, expect, it } from 'vitest'
import { getLayout } from './houseLayouts'
import { EMPTY_ROOM, describeView } from './roomDescription'
import { PROPERTIES } from './seed'

const l = getLayout('blackwood-manor')
const p = PROPERTIES.find((x) => x.id === 'blackwood-manor')

describe('describeView', () => {
  it('names the room, the hour and who is there', () => {
    if (!l || !p) throw new Error('fixture')
    const text = describeView(l, p, 'room', 'music', 0)
    expect(text).toContain('The Music Room')
    expect(text).toContain('12:00 a.m.')
    expect(text).toContain('Barnaby Wick (mischievous)')
  })
  it('uses the in-character line for an empty room', () => {
    if (!l || !p) throw new Error('fixture')
    expect(describeView(l, p, 'room', 'music', 12)).toContain(EMPTY_ROOM)
  })
  it('counts spirits in the cutaway', () => {
    if (!l || !p) throw new Error('fixture')
    expect(describeView(l, p, 'dollhouse', null, 12)).toContain('No spirits are about')
    expect(describeView(l, p, 'dollhouse', null, 0)).toContain('spirits about')
  })
})
