import type { ActiveHours, Era, FilterParams, Property, SortKey } from './schemas'

export const DEFAULT_SORT: SortKey = 'scariest'

/** Midnight to 4:00 a.m. (hours 0, 1, 2, 3). */
const AFTER_MIDNIGHT_HOURS: readonly number[] = [0, 1, 2, 3]

export function eraOf(builtYear: number): Era {
  if (builtYear < 1800) return '1700s'
  if (builtYear < 1900) return '1800s'
  return '1900s'
}

/** True when the window covers the given clock hour. start === end means all day. */
export function windowCoversHour(w: ActiveHours, hour: number): boolean {
  if (w.startHour === w.endHour) return true
  if (w.startHour < w.endHour) return hour >= w.startHour && hour < w.endHour
  return hour >= w.startHour || hour < w.endHour
}

export function isActiveAfterMidnight(p: Property): boolean {
  return p.residents.some((r) => AFTER_MIDNIGHT_HOURS.some((h) => windowCoversHour(r.activeHours, h)))
}

function haystack(p: Property): string {
  return [p.name, p.tagline, p.location, eraOf(p.builtYear), ...p.residents.map((r) => r.name)]
    .join(' \n ')
    .toLowerCase()
}

export function matchesSearch(p: Property, q: string): boolean {
  const tokens = q.toLowerCase().split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return true
  const text = haystack(p)
  return tokens.every((t) => text.includes(t))
}

type Predicate = (p: Property) => boolean

function predicates(params: FilterParams): Predicate[] {
  const list: Predicate[] = []
  if (params.q !== undefined) {
    const q = params.q
    list.push((p) => matchesSearch(p, q))
  }
  if (params.minGhosts !== undefined) {
    const n = params.minGhosts
    list.push((p) => p.ghostCount >= n)
  }
  if (params.maxPrice !== undefined) {
    const max = params.maxPrice
    list.push((p) => p.price <= max)
  }
  if (params.scare !== undefined) {
    const s = params.scare
    list.push((p) => p.scareLevel >= s)
  }
  if (params.era !== undefined) {
    const e = params.era
    list.push((p) => eraOf(p.builtYear) === e)
  }
  if (params.afterMidnight === true) list.push(isActiveAfterMidnight)
  return list
}

/** AND of all active filters. Order of the input list is preserved. */
export function filterProperties(all: readonly Property[], params: FilterParams): Property[] {
  const preds = predicates(params)
  return all.filter((p) => preds.every((fn) => fn(p)))
}

const byName = (a: Property, b: Property) => a.name.localeCompare(b.name)

const COMPARATORS: Record<SortKey, (a: Property, b: Property) => number> = {
  scariest: (a, b) => b.scareLevel - a.scareLevel || b.ghostCount - a.ghostCount || byName(a, b),
  'price-asc': (a, b) => a.price - b.price || byName(a, b),
  'price-desc': (a, b) => b.price - a.price || byName(a, b),
  'ghosts-desc': (a, b) => b.ghostCount - a.ghostCount || byName(a, b),
  oldest: (a, b) => a.builtYear - b.builtYear || byName(a, b),
}

/** Returns a new sorted array. The input is not mutated. */
export function sortProperties(list: readonly Property[], sort: SortKey): Property[] {
  return [...list].sort(COMPARATORS[sort])
}

export function queryProperties(all: readonly Property[], params: FilterParams): Property[] {
  return sortProperties(filterProperties(all, params), params.sort ?? DEFAULT_SORT)
}
