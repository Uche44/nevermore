import { PROPERTIES } from '../seed'
import type { SubmitDeps, ViewingStorage } from '../viewings'

export function makeDeps(storage: ViewingStorage): SubmitDeps {
  return {
    storage,
    today: '2026-12-03',
    now: () => new Date('2026-12-03T10:00:00Z'),
    makeRef: () => 'NEV-1887-TEST1',
    knownPropertyIds: PROPERTIES.map((p) => p.id),
  }
}

export const validInput = {
  propertyId: 'blackwood-manor',
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  date: '2026-12-31',
  hour: 'Witching Hour (12:00 AM)',
  partySize: 2,
  acknowledged: true,
}
