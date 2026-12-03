import type { Property, Resident } from './schemas'

/** Is the resident active at this clock hour (0 to 23)? A window with end < start wraps past midnight. */
export function activeAt(r: Resident, hour: number): boolean {
  const { startHour: s, endHour: e } = r.activeHours
  if (s === e) return true // a zero-length window is read as "always around"
  return s < e ? hour >= s && hour < e : hour >= s || hour < e
}

/** "12:00 a.m." style label for a clock hour. */
export function hourLabel(hour: number): string {
  const h = ((Math.floor(hour) % 24) + 24) % 24
  const suffix = h < 12 ? 'a.m.' : 'p.m.'
  const twelve = h % 12 === 0 ? 12 : h % 12
  return `${twelve}:00 ${suffix}`
}

/** Residents who are active at this hour, at most `ghostCount` of them. */
export function residentsAt(p: Pick<Property, 'residents' | 'ghostCount'>, hour: number): Resident[] {
  return p.residents.filter((r) => activeAt(r, hour)).slice(0, p.ghostCount)
}

/** Ghosts in the house that are not on the guest register. They are present, but nobody has asked their name. */
export function unconfirmedCount(p: Pick<Property, 'residents' | 'ghostCount'>): number {
  return Math.max(0, p.ghostCount - p.residents.length)
}
