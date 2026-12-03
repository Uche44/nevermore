import { filterProperties, queryProperties } from './filter'
import { PROPERTIES } from './seed'
import type { FilterParams, Property } from './schemas'

export function getProperties(params: FilterParams = {}): Property[] {
  return queryProperties(PROPERTIES, params)
}

export function getProperty(id: string): Property | undefined {
  return PROPERTIES.find((p) => p.id === id)
}

/** Other properties, nearest in scare level first, then nearest in price. */
export function getSimilar(id: string, count = 3): Property[] {
  const base = getProperty(id)
  if (!base) return []
  return PROPERTIES.filter((p) => p.id !== id)
    .sort(
      (a, b) =>
        Math.abs(a.scareLevel - base.scareLevel) - Math.abs(b.scareLevel - base.scareLevel) ||
        Math.abs(a.price - base.price) - Math.abs(b.price - base.price) ||
        a.name.localeCompare(b.name),
    )
    .slice(0, count)
}

export { filterProperties }
