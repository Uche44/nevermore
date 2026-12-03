import { hourLabel } from './ghostSchedule'
import { getRoom, ghostsInHouse, ghostsInRoom, type HouseLayout } from './houseLayouts'
import type { Property } from './schemas'

export const EMPTY_ROOM = "Nothing here. Or maybe something is, and it doesn't want to be found."

function names(list: { name: string; temperament: string }[]): string {
  return list.map((r) => `${r.name} (${r.temperament})`).join(', ')
}

/** Text for the aria-live region: where you are, the hour, and who is around. */
export function describeView(
  l: HouseLayout,
  property: Pick<Property, 'name' | 'residents' | 'ghostCount'>,
  view: 'exterior' | 'dollhouse' | 'room',
  roomId: string | null,
  hour: number,
): string {
  const time = hourLabel(hour)
  if (view === 'exterior') return `${property.name}, seen from the road. Step inside to see the rooms.`
  if (view === 'dollhouse') {
    const all = ghostsInHouse(l, property, hour)
    const where = all.length === 0 ? 'No spirits are about.' : `${all.length} spirit${all.length === 1 ? '' : 's'} about.`
    return `Cutaway of ${property.name} with ${l.rooms.length} rooms. It is ${time}. ${where}`
  }
  const room = roomId ? getRoom(l, roomId) : undefined
  if (!room) return `Cutaway of ${property.name}.`
  const here = ghostsInRoom(l, property, room.id, hour).map((g) => g.resident)
  const who = here.length === 0 ? EMPTY_ROOM : `Present at ${time}: ${names(here)}.`
  return `${room.label}. ${room.blurb} ${who}`
}
