import { describe, expect, it } from 'vitest'
import { makeDeps, validInput } from './testing/viewingFixtures'
import { STORAGE_KEY, getViewing, makeDossierRef, readViewings, submitViewing, type ViewingStorage } from './viewings'

function memoryStorage(): ViewingStorage & { data: Map<string, string> } {
  const data = new Map<string, string>()
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) }
}

describe('submitViewing', () => {
  it('saves a valid booking and returns a confirmation', () => {
    const storage = memoryStorage()
    const res = submitViewing(validInput, makeDeps(storage))
    expect(res.ok).toBe(true)
    expect(getViewing(storage, 'NEV-1887-TEST1')?.name).toBe('Ada Lovelace')
    expect(readViewings(storage)).toHaveLength(1)
  })
  it('rejects past dates without saving', () => {
    const storage = memoryStorage()
    const res = submitViewing({ ...validInput, date: '2026-12-02' }, makeDeps(storage))
    expect(res.ok).toBe(false)
    if (!res.ok) expect(res.errors.date).toMatch(/past/)
    expect(storage.data.size).toBe(0)
  })
  it('requires the acknowledgment', () => {
    const res = submitViewing({ ...validInput, acknowledged: false }, makeDeps(memoryStorage()))
    expect(res.ok).toBe(false)
    if (!res.ok) expect(res.errors.acknowledged).toBeDefined()
  })
  it('rejects impossible dates like Feb 30', () => {
    expect(submitViewing({ ...validInput, date: '2027-02-30' }, makeDeps(memoryStorage())).ok).toBe(false)
  })
  it('returns an error instead of throwing when storage fails', () => {
    const broken: ViewingStorage = { getItem: () => null, setItem: () => { throw new Error('quota') } }
    expect(submitViewing(validInput, makeDeps(broken)).ok).toBe(false)
  })
  it('ignores corrupt stored data', () => {
    const storage = memoryStorage()
    storage.setItem(STORAGE_KEY, '{not json')
    expect(readViewings(storage)).toEqual([])
  })
  it('makes dossier refs in the expected shape', () => {
    expect(makeDossierRef(() => 0.5)).toMatch(/^NEV-1887-[0-9A-Z]{5}$/)
  })
})
