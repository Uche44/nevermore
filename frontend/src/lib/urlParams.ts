import { EraSchema, SortKeySchema, type FilterParams } from './schemas'

function intIn(raw: string | null, min: number, max: number): number | undefined {
  if (raw === null || !/^\d+$/.test(raw)) return undefined
  const n = Number(raw)
  return Number.isSafeInteger(n) && n >= min && n <= max ? n : undefined
}

/** Parses filter params from a query string. Invalid values are ignored. */
export function parseFilterParams(search: string | URLSearchParams): FilterParams {
  const sp = typeof search === 'string' ? new URLSearchParams(search) : search
  const out: FilterParams = {}
  const q = sp.get('q')
  if (q !== null && q.trim() !== '') out.q = q
  const minGhosts = intIn(sp.get('min_ghosts'), 0, 99)
  if (minGhosts !== undefined) out.minGhosts = minGhosts
  const maxPrice = intIn(sp.get('max_price'), 1, 100_000_000)
  if (maxPrice !== undefined) out.maxPrice = maxPrice
  const scare = intIn(sp.get('scare'), 1, 5)
  if (scare !== undefined) out.scare = scare
  const era = EraSchema.safeParse(sp.get('era'))
  if (era.success) out.era = era.data
  if (sp.get('after_midnight') === '1') out.afterMidnight = true
  const sort = SortKeySchema.safeParse(sp.get('sort'))
  if (sort.success) out.sort = sort.data
  return out
}

/** Serializes only the params that are set. */
export function serializeFilterParams(p: FilterParams): string {
  const sp = new URLSearchParams()
  if (p.q !== undefined && p.q.trim() !== '') sp.set('q', p.q)
  if (p.minGhosts !== undefined) sp.set('min_ghosts', String(p.minGhosts))
  if (p.maxPrice !== undefined) sp.set('max_price', String(p.maxPrice))
  if (p.scare !== undefined) sp.set('scare', String(p.scare))
  if (p.era !== undefined) sp.set('era', p.era)
  if (p.afterMidnight === true) sp.set('after_midnight', '1')
  if (p.sort !== undefined) sp.set('sort', p.sort)
  return sp.toString()
}
