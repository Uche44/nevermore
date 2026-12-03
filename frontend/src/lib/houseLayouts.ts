import { z } from 'zod'
import { activeAt } from './ghostSchedule'
import type { Property, Resident } from './schemas'

/** Every room in the cutaway is built from these units. Width scales with `colSpan`. */
export const ROOM_W = 6
export const ROOM_H = 3.4
export const ROOM_D = 5

export const PROP_KINDS = [
  'rug', 'portrait', 'clock', 'coatrack', 'stairs', 'table', 'chair', 'chandelier', 'sideboard', 'crib',
  'toybox', 'window', 'organ', 'bench', 'barrel', 'cabinet', 'candle', 'crate',
  'stove', 'shelves', 'bed', 'wardrobe', 'plate', 'altar', 'bell', 'lamp', 'radiator',
] as const
export const PropKindSchema = z.enum(PROP_KINDS)
export type PropKind = z.infer<typeof PropKindSchema>

const PropSchema = z.object({
  kind: PropKindSchema,
  /** Room-local position on the floor plane, centered on the room. */
  x: z.number(),
  z: z.number(),
  /** Height above the floor for wall hangings and tabletop items. */
  y: z.number().default(0),
  rotY: z.number().default(0),
  scale: z.number().positive().default(1),
})
export type PropSpec = z.infer<typeof PropSchema>

const RoomSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  /** Read aloud by screen readers when the room is entered. */
  blurb: z.string().min(1),
  colStart: z.number().int().min(0),
  colSpan: z.number().int().min(1).max(2).default(1),
  floor: z.number().int().min(-1).max(2),
  /** Wall color for the room shell. A palette token hex, see three/colors.ts. */
  wall: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  props: z.array(PropSchema).min(1),
  /** Where ghosts hover, in room-local x/z. One per resident housed here, at least. */
  ghostAnchors: z.array(z.tuple([z.number(), z.number()])).min(1),
})
export type RoomSpec = z.infer<typeof RoomSchema>

const LayoutSchema = z
  .object({
    propertyId: z.string().min(1),
    cols: z.number().int().min(1).max(3),
    rooms: z.array(RoomSchema).min(3).max(5),
    /** resident id -> room id. Every resident has exactly one room. */
    residentRoom: z.record(z.string(), z.string()),
  })
  .refine((l) => new Set(l.rooms.map((r) => r.id)).size === l.rooms.length, { message: 'room ids must be unique' })
export type HouseLayout = z.infer<typeof LayoutSchema>

const p = (kind: PropKind, x: number, zz: number, extra: Partial<Omit<PropSpec, 'kind' | 'x' | 'z'>> = {}): PropSpec =>
  PropSchema.parse({ kind, x, z: zz, ...extra })

const BLACKWOOD: HouseLayout = LayoutSchema.parse({
  propertyId: 'blackwood-manor',
  cols: 2,
  rooms: [
    {
      id: 'cellar',
      label: 'The Cellar',
      blurb: 'A low stone cellar with barrels, crates and a cabinet of curiosities that has never once been dusted.',
      colStart: 0,
      colSpan: 2,
      floor: -1,
      wall: '#3A3836',
      props: [
        p('cabinet', -3.6, -1.9),
        p('barrel', 2.2, -1.8),
        p('barrel', 3.1, -1.5, { scale: 0.9 }),
        p('crate', 0.4, -1.9),
        p('crate', 4.4, 1.2, { rotY: 0.5 }),
        p('rug', -0.5, 0.6),
        p('candle', 0.4, -1.9, { y: 0.8 }),
      ],
      ghostAnchors: [[-1.6, -0.2]],
    },
    {
      id: 'hall',
      label: 'The Front Hall',
      blurb: 'A grand front hall with a crooked staircase, a grandfather clock stuck at 3:07 and a coat that sometimes buttons itself.',
      colStart: 0,
      floor: 0,
      wall: '#3A3836',
      props: [
        p('stairs', -1.7, -1.3),
        p('clock', 2.3, -2.1),
        p('coatrack', 2.5, 0.9),
        p('portrait', 0.5, -2.45, { y: 2.0 }),
        p('rug', 0, 0.6),
        p('candle', 2.3, -2.1, { y: 0 }),
      ],
      ghostAnchors: [[-0.4, -0.3]],
    },
    {
      id: 'dining',
      label: 'The Dining Room',
      blurb: 'A long dining room set for a dinner that never ended. The silverware is rearranged when nobody is looking.',
      colStart: 1,
      floor: 0,
      wall: '#3A3836',
      props: [
        p('table', 0, 0.2),
        p('chair', -1.3, 0.2, { rotY: Math.PI / 2 }),
        p('chair', 1.3, 0.2, { rotY: -Math.PI / 2 }),
        p('chair', 0, 1.3, { rotY: Math.PI }),
        p('chair', 0, -0.9),
        p('chandelier', 0, 0.2),
        p('sideboard', -2.0, -2.1),
        p('window', 2.0, -2.45, { y: 1.7 }),
        p('candle', 0.5, 0.2, { y: 0.9 }),
      ],
      ghostAnchors: [[-1.9, -0.2], [1.9, -0.9]],
    },
    {
      id: 'nursery',
      label: 'The Nursery',
      blurb: 'A small nursery with a crib, a toy box and a door that locks itself at 3:07 a.m.',
      colStart: 0,
      floor: 1,
      wall: '#3A3836',
      props: [
        p('crib', -1.6, -1.3),
        p('toybox', 1.8, -1.7),
        p('window', 0.9, -2.45, { y: 1.7 }),
        p('rug', 0.2, 0.7, { scale: 0.9 }),
        p('candle', 1.8, -1.7, { y: 0.6 }),
      ],
      ghostAnchors: [[0.4, -0.4]],
    },
    {
      id: 'music',
      label: 'The Music Room',
      blurb: 'A music room with a pipe organ, a stool pushed back from the keys and a chandelier with opinions.',
      colStart: 1,
      floor: 1,
      wall: '#3A3836',
      props: [
        p('organ', 0.2, -1.9),
        p('bench', 0.2, -0.8),
        p('chandelier', -1.6, 0.4),
        p('window', -2.1, -2.45, { y: 1.7 }),
        p('portrait', 2.2, -2.45, { y: 2.0 }),
        p('candle', 2.2, -1.2, { y: 0 }),
      ],
      ghostAnchors: [[-1.5, -0.6], [1.7, -0.3]],
    },
  ],
  residentRoom: {
    'alder-blackwood': 'cellar',
    'cuthbert-pyne': 'hall',
    'the-housekeeper': 'dining',
    'lady-ottoline': 'dining',
    'little-mae': 'nursery',
    'the-organist': 'music',
    'barnaby-wick': 'music',
  },
})

const HOLLOWMERE: HouseLayout = LayoutSchema.parse({
  propertyId: 'hollowmere-cottage',
  cols: 2,
  rooms: [
    {
      id: 'kitchen',
      label: 'The Kitchen',
      blurb: 'A warm kitchen where the kettle boils itself at four and there is always a plate of cookies, and always too many.',
      colStart: 0,
      floor: 0,
      wall: '#3A3836',
      props: [
        p('stove', -2.2, -2.0),
        p('table', 0.4, 0.3, { scale: 0.8 }),
        p('chair', -0.9, 0.3, { rotY: Math.PI / 2 }),
        p('chair', 1.7, 0.3, { rotY: -Math.PI / 2 }),
        p('plate', 0.1, 0.3, { y: 0.7 }),
        p('window', 1.8, -2.45, { y: 1.7 }),
        p('rug', 0.4, 0.6),
        p('candle', 0.95, 0.3, { y: 0.7 }),
      ],
      ghostAnchors: [[-1.4, -0.1]],
    },
    {
      id: 'pantry',
      label: 'The Pantry',
      blurb: 'A narrow pantry of jars and tins. Somebody is humming in here, mostly off key.',
      colStart: 1,
      floor: 0,
      wall: '#3A3836',
      props: [
        p('shelves', -1.6, -2.2),
        p('shelves', 1.3, -2.2),
        p('window', -0.15, -2.45, { y: 1.7, scale: 0.8 }),
        p('barrel', 2.3, 0.6),
        p('crate', -2.2, 0.9),
        p('crate', -1.5, 1.3, { scale: 0.75, rotY: 0.5 }),
        p('candle', -2.2, 0.9, { y: 0.7 }),
      ],
      ghostAnchors: [[0.2, -0.3]],
    },
    {
      id: 'bedroom',
      label: 'The Bedrooms',
      blurb: 'Two small beds under one slanted roof, made up and turned down for guests. Granny will tuck you in whether you ask or not.',
      colStart: 0,
      colSpan: 2,
      floor: 1,
      wall: '#3A3836',
      props: [
        p('bed', -3.3, -1.5),
        p('bed', 3.3, -1.5),
        p('wardrobe', 0, -2.1),
        p('window', -1.8, -2.45, { y: 1.7 }),
        p('window', 1.8, -2.45, { y: 1.7 }),
        p('portrait', 4.9, -2.45, { y: 2.0 }),
        p('rug', 0, 0.8),
        p('candle', 1.9, -1.9, { y: 0 }),
      ],
      ghostAnchors: [[0, 0.2]],
    },
  ],
  residentRoom: {
    'granny-wren': 'kitchen',
    percival: 'pantry',
  },
})

const SAINT_EMBER: HouseLayout = LayoutSchema.parse({
  propertyId: 'saint-ember-chapel',
  cols: 2,
  rooms: [
    {
      id: 'crypt',
      label: 'The Crypt',
      blurb: 'A cool crypt under the nave. The offering box is down here, and so is someone who keeps counting it.',
      colStart: 0,
      colSpan: 2,
      floor: -1,
      wall: '#3A3836',
      props: [
        p('cabinet', -3.6, -1.9),
        p('crate', 2.4, -1.8),
        p('crate', 3.3, -1.4, { scale: 0.8, rotY: 0.4 }),
        p('barrel', 4.3, 1.0),
        p('rug', -0.4, 0.6),
        p('candle', -2.6, -1.4, { y: 0 }),
      ],
      ghostAnchors: [[0, -0.2]],
    },
    {
      id: 'nave',
      label: 'The Nave',
      blurb: 'A tall nave with crooked pews and a stained window that is pretty in daylight and rude at night.',
      colStart: 0,
      floor: 0,
      wall: '#3A3836',
      props: [
        p('altar', 0, -1.9),
        p('bench', -1.6, 0.2),
        p('bench', 1.6, 0.2),
        p('bench', -1.6, 1.4),
        p('bench', 1.6, 1.4),
        p('window', 0, -2.45, { y: 1.9 }),
        p('candle', 1.0, -1.9, { y: 0.9 }),
      ],
      ghostAnchors: [[0, -0.5]],
    },
    {
      id: 'vestry',
      label: 'The Vestry',
      blurb: 'A cramped vestry of robes and ledgers. The door has been shut a very long time, on purpose, by a cat.',
      colStart: 1,
      floor: 0,
      wall: '#3A3836',
      props: [
        p('wardrobe', -1.8, -2.1),
        p('shelves', 1.5, -2.2),
        p('table', 0.3, 0.4, { scale: 0.7 }),
        p('chair', -0.7, 0.4, { rotY: Math.PI / 2 }),
        p('candle', 0.3, 0.4, { y: 0.65 }),
      ],
      ghostAnchors: [[0.9, -0.2]],
    },
    {
      id: 'loft',
      label: 'The Choir Loft',
      blurb: 'A choir loft with an old organ and a view of the nave. Someone is still holding a note up here.',
      colStart: 0,
      floor: 1,
      wall: '#3A3836',
      props: [
        p('organ', 0, -1.9),
        p('bench', 0, -0.8),
        p('bench', -2.0, 0.9),
        p('window', -2.1, -2.45, { y: 1.8 }),
        p('window', 2.1, -2.45, { y: 1.8 }),
        p('candle', 2.2, -0.6, { y: 0 }),
      ],
      ghostAnchors: [[-1.2, 0.2]],
    },
    {
      id: 'belfry',
      label: 'The Belfry',
      blurb: 'A windy belfry with one great bell. Its rope moves when nobody is pulling it, usually at noon.',
      colStart: 1,
      floor: 1,
      wall: '#3A3836',
      props: [
        p('bell', 0, -0.2),
        p('crate', -2.2, -1.6),
        p('window', 2.2, -2.45, { y: 1.8 }),
        p('candle', -2.2, -1.6, { y: 0.55 }),
      ],
      ghostAnchors: [[1.4, 0.5]],
    },
  ],
  residentRoom: {
    'brother-tobias': 'nave',
    'sister-agnes': 'crypt',
    'old-moss': 'vestry',
    'the-soprano': 'loft',
    'little-hob': 'belfry',
  },
})

const MARROW_POINT: HouseLayout = LayoutSchema.parse({
  propertyId: 'marrow-point-lighthouse',
  cols: 1,
  rooms: [
    {
      id: 'boathouse',
      label: 'The Boat Store',
      blurb: 'A damp stone store at the foot of the tower, full of barrels and crates. Everything here is a little wet, and so are the footprints.',
      colStart: 0,
      floor: -1,
      wall: '#3A3836',
      props: [
        p('barrel', -2.2, -1.6),
        p('barrel', -1.3, -1.8, { scale: 0.9 }),
        p('crate', 2.0, -1.7),
        p('crate', 2.6, 0.6, { scale: 0.8, rotY: 0.5 }),
        p('rug', 0, 0.8, { scale: 0.8 }),
        p('candle', 2.0, -1.7, { y: 0.8 }),
      ],
      ghostAnchors: [[-0.6, -0.2], [1.2, 0.8]],
    },
    {
      id: 'quarters',
      label: "The Keeper's Quarters",
      blurb: 'A round little kitchen and bedroom with a stove, a narrow bed and a chair turned toward the sea. Someone is still waiting for a ship.',
      colStart: 0,
      floor: 0,
      wall: '#3A3836',
      props: [
        p('stove', -2.2, -1.9),
        p('bed', 2.3, -1.4),
        p('table', 0, 0.3, { scale: 0.75 }),
        p('chair', -1.0, 0.3, { rotY: Math.PI / 2 }),
        p('window', 0.3, -2.45, { y: 1.7 }),
        p('plate', 0, 0.3, { y: 0.7 }),
        p('candle', 0.6, 0.3, { y: 0.7 }),
      ],
      ghostAnchors: [[-1.2, 1.0], [1.0, 0.9]],
    },
    {
      id: 'landing',
      label: 'The Wet Stairs',
      blurb: 'A cold landing on the spiral stair, with a clock that runs on tide time. Wet footprints climb past here every night and do not dry.',
      colStart: 0,
      floor: 1,
      wall: '#3A3836',
      props: [
        p('stairs', -0.8, -1.2),
        p('clock', 2.3, -2.0),
        p('window', -2.2, -2.45, { y: 1.7 }),
        p('shelves', 2.3, 0.8, { rotY: -Math.PI / 2 }),
        p('candle', 2.3, -2.0, { y: 0 }),
      ],
      ghostAnchors: [[-1.6, 0.5], [0.9, 0.7]],
    },
    {
      id: 'lantern',
      label: 'The Lantern Room',
      blurb: 'The lamp room at the top, all glass and brass. The great lens turns on its own, and the keeper on shift watches you from beside it.',
      colStart: 0,
      floor: 2,
      wall: '#3A3836',
      props: [
        p('lamp', 0, -0.2),
        p('window', -2.4, -2.45, { y: 1.7 }),
        p('window', 2.4, -2.45, { y: 1.7 }),
        p('chair', -2.0, 1.2, { rotY: Math.PI / 4 }),
      ],
      ghostAnchors: [[-1.7, 0.2]],
    },
  ],
  residentRoom: {
    'keeper-hobb': 'lantern',
    'drowned-annie': 'boathouse',
    'captain-flint-lowe': 'boathouse',
    'the-cabin-boy': 'landing',
    'old-gull-eye': 'landing',
    'mrs-seabright': 'quarters',
    'the-fog-warden': 'quarters',
  },
})

const GALLOWS_ROW: HouseLayout = LayoutSchema.parse({
  propertyId: 'gallows-row-townhouse',
  cols: 1,
  rooms: [
    {
      id: 'hall',
      label: 'The Front Hall',
      blurb: 'A narrow hall with a very watchful portrait, a coat rack and a staircase. Thirteen steps up. Fourteen down. Please count.',
      colStart: 0,
      floor: 0,
      wall: '#3A3836',
      props: [
        p('stairs', -1.0, -1.2),
        p('portrait', 1.2, -2.45, { y: 2.0, scale: 1.2 }),
        p('coatrack', 2.4, 0.9),
        p('clock', 2.4, -1.9),
        p('rug', 0.2, 0.9, { scale: 0.8 }),
        p('candle', 2.4, -1.9, { y: 0 }),
      ],
      ghostAnchors: [[0.9, -0.3]],
    },
    {
      id: 'parlour',
      label: 'The Parlour and Landing',
      blurb: 'A cramped parlour at the top of the first flight, with a radiator that someone keeps adjusting. The landing is where the lodger paces.',
      colStart: 0,
      floor: 1,
      wall: '#3A3836',
      props: [
        p('radiator', -2.3, -2.1),
        p('table', 0.6, 0.3, { scale: 0.8 }),
        p('chair', -0.6, 0.3, { rotY: Math.PI / 2 }),
        p('chair', 1.8, 0.3, { rotY: -Math.PI / 2 }),
        p('window', 1.0, -2.45, { y: 1.7 }),
        p('rug', 0.6, 0.8),
        p('candle', 0.6, 0.3, { y: 0.7 }),
      ],
      ghostAnchors: [[-1.6, -0.6], [2.0, 1.3]],
    },
    {
      id: 'bedroom',
      label: 'The Cold Bedroom',
      blurb: 'A bedroom where the radiator is always off, by decision. Mr. Grimsby supervises the draught from his side of the bed.',
      colStart: 0,
      floor: 2,
      wall: '#3A3836',
      props: [
        p('bed', -1.8, -1.4),
        p('wardrobe', 2.3, -2.0),
        p('radiator', 0.9, -2.1),
        p('window', -0.1, -2.45, { y: 1.7 }),
        p('rug', 0, 0.8),
        p('candle', -0.1, -1.0, { y: 0 }),
      ],
      ghostAnchors: [[0.6, 0.3]],
    },
  ],
  residentRoom: {
    'the-portrait': 'hall',
    'mrs-grimsby': 'parlour',
    'tobias-the-lodger': 'parlour',
    'mr-grimsby': 'bedroom',
  },
})

const LAYOUTS: Readonly<Record<string, HouseLayout>> = {
  [BLACKWOOD.propertyId]: BLACKWOOD,
  [HOLLOWMERE.propertyId]: HOLLOWMERE,
  [SAINT_EMBER.propertyId]: SAINT_EMBER,
  [MARROW_POINT.propertyId]: MARROW_POINT,
  [GALLOWS_ROW.propertyId]: GALLOWS_ROW,
}

export function getLayout(propertyId: string): HouseLayout | undefined {
  return LAYOUTS[propertyId]
}

export function allLayouts(): readonly HouseLayout[] {
  return Object.values(LAYOUTS)
}

export function roomWidth(r: RoomSpec): number {
  return r.colSpan * ROOM_W
}

/** World position of the room's floor center. The house is centered on x = 0 and sits on y = 0 at its lowest floor. */
export function roomOrigin(l: HouseLayout, r: RoomSpec): [number, number, number] {
  const minFloor = Math.min(...l.rooms.map((x) => x.floor))
  return [(r.colStart + r.colSpan / 2 - l.cols / 2) * ROOM_W, (r.floor - minFloor) * ROOM_H, 0]
}

/** Overall size and center of the cutaway, for framing the camera. */
export function houseBounds(l: HouseLayout): { center: [number, number, number]; size: [number, number, number] } {
  const floors = l.rooms.map((r) => r.floor)
  const n = Math.max(...floors) - Math.min(...floors) + 1
  return { center: [0, (n * ROOM_H) / 2, 0], size: [l.cols * ROOM_W, n * ROOM_H, ROOM_D] }
}

export function getRoom(l: HouseLayout, roomId: string): RoomSpec | undefined {
  return l.rooms.find((r) => r.id === roomId)
}

/** Residents housed in a room, regardless of the hour. */
export function residentsHoused(l: HouseLayout, property: Pick<Property, 'residents'>, roomId: string): Resident[] {
  return property.residents.filter((r) => l.residentRoom[r.id] === roomId)
}

export interface PlacedGhost {
  resident: Resident
  roomId: string
  /** Room-local x/z where the ghost hovers. */
  anchor: [number, number]
}

/** Ghosts visible in a room at a given hour, each with a stable anchor (by order on the register). */
export function ghostsInRoom(l: HouseLayout, property: Pick<Property, 'residents' | 'ghostCount'>, roomId: string, hour: number): PlacedGhost[] {
  const room = getRoom(l, roomId)
  if (!room) return []
  const housed = residentsHoused(l, property, roomId)
  const shown = housed
    .map((resident, i) => ({ resident, i }))
    .filter(({ resident }) => activeAt(resident, hour))
  return shown
    .map(({ resident, i }) => ({
      resident,
      roomId,
      anchor: room.ghostAnchors[i % room.ghostAnchors.length] as [number, number],
    }))
    .slice(0, property.ghostCount)
}

/** Every ghost in the house at this hour, across all rooms, never more than `ghostCount`. */
export function ghostsInHouse(l: HouseLayout, property: Pick<Property, 'residents' | 'ghostCount'>, hour: number): PlacedGhost[] {
  return l.rooms.flatMap((r) => ghostsInRoom(l, property, r.id, hour)).slice(0, property.ghostCount)
}
