import { z } from 'zod'
import { hash } from './ghostLook'
import type { Temperament } from './schemas'

export const FACES = ['oval', 'long', 'round', 'square', 'gaunt'] as const
export const AGES = ['child', 'adult', 'old'] as const
export const HAIRS = ['none', 'balding', 'short', 'parted', 'tousled', 'curls', 'wispy', 'long', 'bun', 'braids', 'tonsure', 'updo', 'wig'] as const
export const HATS = ['none', 'bow', 'lacecap', 'feathered', 'wimple', 'skullcap', 'flatcap', 'keepercap', 'captain', 'knitcap', 'bonnet', 'sou', 'hood'] as const
export const BEARDS = ['none', 'mutton', 'full', 'goatee', 'pencil', 'handlebar', 'walrus'] as const
export const COLLARS = ['cravat', 'peterpan', 'highneck', 'bowtie', 'lace', 'open', 'cowl', 'habit', 'wrap', 'surplice', 'coat', 'sailor', 'cloak', 'jabot', 'napkin'] as const
export const EYEWEAR = ['none', 'monocle', 'spectacles', 'patch'] as const
/** Each emblem is a small ink stamp that says how the resident ended up here. */
export const EMBLEMS = [
  'jar', 'blocks', 'duster', 'tray', 'stairs', 'bowl', 'pipes', 'chandelier', 'cookie', 'cheese', 'book', 'note', 'bell',
  'coins', 'cat', 'lamp', 'anchor', 'rope', 'ship', 'gull', 'shell', 'fog', 'radiator', 'thermo', 'none',
] as const

export const PortraitSpecSchema = z.object({
  face: z.enum(FACES),
  age: z.enum(AGES),
  hair: z.enum(HAIRS),
  hat: z.enum(HATS),
  beard: z.enum(BEARDS),
  collar: z.enum(COLLARS),
  eyewear: z.enum(EYEWEAR).default('none'),
  earrings: z.boolean().default(false),
  emblem: z.enum(EMBLEMS).default('none'),
  /** A formal gilt frame instead of the oval cameo. Used for the hall portrait. */
  square: z.boolean().default(false),
})
export type PortraitSpec = z.infer<typeof PortraitSpecSchema>

const s = (spec: z.input<typeof PortraitSpecSchema>): PortraitSpec => PortraitSpecSchema.parse(spec)

/** One hand-cast portrait per seeded resident. */
export const PORTRAITS: Readonly<Record<string, PortraitSpec>> = {
  // Blackwood Manor
  'alder-blackwood': s({ face: 'long', age: 'old', hair: 'balding', hat: 'none', beard: 'mutton', collar: 'cravat', eyewear: 'monocle', emblem: 'jar' }),
  'little-mae': s({ face: 'round', age: 'child', hair: 'braids', hat: 'bow', beard: 'none', collar: 'peterpan', emblem: 'blocks' }),
  'the-housekeeper': s({ face: 'oval', age: 'adult', hair: 'bun', hat: 'lacecap', beard: 'none', collar: 'highneck', emblem: 'duster' }),
  'cuthbert-pyne': s({ face: 'long', age: 'adult', hair: 'parted', hat: 'none', beard: 'pencil', collar: 'bowtie', emblem: 'tray' }),
  'lady-ottoline': s({ face: 'oval', age: 'adult', hair: 'curls', hat: 'feathered', beard: 'none', collar: 'lace', earrings: true, emblem: 'bowl' }),
  'the-organist': s({ face: 'gaunt', age: 'adult', hair: 'long', hat: 'none', beard: 'none', collar: 'highneck', emblem: 'pipes' }),
  'barnaby-wick': s({ face: 'round', age: 'adult', hair: 'tousled', hat: 'none', beard: 'handlebar', collar: 'open', emblem: 'chandelier' }),
  // Hollowmere Cottage
  'granny-wren': s({ face: 'round', age: 'old', hair: 'bun', hat: 'none', beard: 'none', collar: 'wrap', eyewear: 'spectacles', emblem: 'cookie' }),
  percival: s({ face: 'round', age: 'adult', hair: 'short', hat: 'none', beard: 'none', collar: 'napkin', emblem: 'cheese' }),
  // Saint Ember Chapel
  'brother-tobias': s({ face: 'round', age: 'adult', hair: 'tonsure', hat: 'none', beard: 'none', collar: 'cowl', emblem: 'book' }),
  'sister-agnes': s({ face: 'square', age: 'adult', hair: 'none', hat: 'wimple', beard: 'none', collar: 'habit', emblem: 'coins' }),
  'old-moss': s({ face: 'long', age: 'old', hair: 'wispy', hat: 'skullcap', beard: 'full', collar: 'surplice', emblem: 'cat' }),
  'the-soprano': s({ face: 'oval', age: 'adult', hair: 'updo', hat: 'none', beard: 'none', collar: 'lace', earrings: true, emblem: 'note' }),
  'little-hob': s({ face: 'round', age: 'child', hair: 'tousled', hat: 'flatcap', beard: 'none', collar: 'open', emblem: 'bell' }),
  // Marrow Point Lighthouse
  'keeper-hobb': s({ face: 'square', age: 'old', hair: 'short', hat: 'keepercap', beard: 'full', collar: 'coat', emblem: 'lamp' }),
  'drowned-annie': s({ face: 'oval', age: 'adult', hair: 'long', hat: 'none', beard: 'none', collar: 'wrap', emblem: 'shell' }),
  'captain-flint-lowe': s({ face: 'square', age: 'adult', hair: 'short', hat: 'captain', beard: 'goatee', collar: 'coat', emblem: 'anchor' }),
  'the-cabin-boy': s({ face: 'round', age: 'child', hair: 'tousled', hat: 'knitcap', beard: 'none', collar: 'sailor', emblem: 'rope' }),
  'mrs-seabright': s({ face: 'oval', age: 'adult', hair: 'bun', hat: 'bonnet', beard: 'none', collar: 'highneck', emblem: 'ship' }),
  'old-gull-eye': s({ face: 'long', age: 'old', hair: 'none', hat: 'sou', beard: 'full', collar: 'cloak', eyewear: 'patch', emblem: 'gull' }),
  'the-fog-warden': s({ face: 'gaunt', age: 'adult', hair: 'none', hat: 'hood', beard: 'none', collar: 'cloak', emblem: 'fog' }),
  // Gallows Row Townhouse
  'mr-grimsby': s({ face: 'long', age: 'old', hair: 'balding', hat: 'none', beard: 'walrus', collar: 'wrap', emblem: 'thermo' }),
  'mrs-grimsby': s({ face: 'round', age: 'adult', hair: 'bun', hat: 'none', beard: 'none', collar: 'highneck', earrings: true, emblem: 'radiator' }),
  'tobias-the-lodger': s({ face: 'gaunt', age: 'adult', hair: 'parted', hat: 'none', beard: 'none', collar: 'open', eyewear: 'spectacles', emblem: 'stairs' }),
  'the-portrait': s({ face: 'oval', age: 'adult', hair: 'wig', hat: 'none', beard: 'none', collar: 'jabot', square: true }),
}

function pick<T>(list: readonly T[], n: number): T {
  return list[n % list.length] as T
}

/** The seeded cast has hand-made specs. Any other seed gets a stable one built from its hash, so the UI never has a gap. */
export function portraitSpec(id: string): PortraitSpec {
  const known = PORTRAITS[id]
  if (known) return known
  const h = hash(id)
  return s({
    face: pick(FACES, h),
    age: pick(AGES, h >>> 3),
    hair: pick(HAIRS, h >>> 6),
    hat: pick(['none', 'none', 'bonnet', 'skullcap', 'flatcap'] as const, h >>> 10),
    beard: pick(BEARDS, h >>> 13),
    collar: pick(COLLARS, h >>> 16),
    eyewear: pick(EYEWEAR, h >>> 20),
    emblem: 'none',
  })
}

export interface Expression {
  brows: 'furrowed' | 'worried' | 'arched' | 'soft'
  mouth: 'frown' | 'small' | 'smirk' | 'smile'
  lids: 'narrow' | 'sleepy' | 'wide' | 'normal'
}

/**
 * Temperament shows in the face, as well as the frame color. Hostile scowls, lonely droops, mischievous smirks.
 * In Faint of Heart mode a hostile resident relaxes into a small smile.
 */
export function expressionFor(temperament: Temperament, faint: boolean): Expression {
  if (temperament === 'hostile') return faint ? { brows: 'soft', mouth: 'smile', lids: 'normal' } : { brows: 'furrowed', mouth: 'frown', lids: 'narrow' }
  if (temperament === 'lonely') return { brows: 'worried', mouth: 'small', lids: 'sleepy' }
  return { brows: 'arched', mouth: 'smirk', lids: 'wide' }
}

/** Two residents with the same look would defeat the point. This key is what must be unique across the cast. */
export function portraitKey(spec: PortraitSpec): string {
  return [spec.face, spec.age, spec.hair, spec.hat, spec.beard, spec.collar, spec.eyewear, spec.earrings, spec.square].join('|')
}
