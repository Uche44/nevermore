import { z } from 'zod'
import { MAX_PARTY, VIEWING_HOURS, ViewingRecordSchema, type ViewingRecord } from './schemas'

export interface ViewingStorage {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

export const STORAGE_KEY = 'nevermore.viewings.v1'

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function isRealDate(s: string): boolean {
  if (!DATE_RE.test(s)) return false
  const d = new Date(`${s}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s
}

/** `today` is a YYYY-MM-DD string, injected so the schema stays pure and testable. */
export function makeViewingInputSchema(today: string, knownPropertyIds: readonly string[]) {
  return z.object({
    propertyId: z.string().refine((id) => knownPropertyIds.includes(id), {
      message: 'We have no such house on our books. Try one that exists.',
    }),
    name: z
      .string()
      .trim()
      .min(2, 'The spirits need a name to put on the guest list.')
      .max(80, 'Even the dead find that name too long.'),
    email: z
      .string()
      .trim()
      .max(254, 'That address is longer than a crypt corridor.')
      .pipe(z.email('That address will not reach the living, or the dead.')),
    date: z
      .string()
      .refine(isRealDate, 'Pick a real date. Time is strange here, but not that strange.')
      .refine((d) => d >= today, 'We cannot haunt the past. Pick today or later.'),
    hour: z.enum(VIEWING_HOURS, { error: 'Choose an hour the house will be awake.' }),
    partySize: z
      .number({ error: 'How many mortals are coming?' })
      .int('Whole mortals only, please.')
      .min(1, 'Somebody has to come.')
      .max(MAX_PARTY, `The house seats ${MAX_PARTY} mortals at most.`),
    acknowledged: z.literal(true, { error: 'Sign the waiver. The house insists.' }),
  })
}
export type ViewingInput = z.infer<ReturnType<typeof makeViewingInputSchema>>

export type FieldErrors = Partial<Record<keyof ViewingInput, string>>

export type ViewingResult =
  | { ok: true; booking: ViewingRecord }
  | { ok: false; errors: FieldErrors }

export interface SubmitDeps {
  storage: ViewingStorage
  today: string
  now: () => Date
  makeRef: () => string
  knownPropertyIds: readonly string[]
}

export function readViewings(storage: ViewingStorage): ViewingRecord[] {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (raw === null) return []
    const parsed = z.array(ViewingRecordSchema).safeParse(JSON.parse(raw))
    return parsed.success ? parsed.data : []
  } catch {
    return []
  }
}

export function getViewing(storage: ViewingStorage, ref: string): ViewingRecord | undefined {
  return readViewings(storage).find((v) => v.ref === ref)
}

/** Never throws for bad input. Saves nothing unless validation passes. */
export function submitViewing(input: unknown, deps: SubmitDeps): ViewingResult {
  const parsed = makeViewingInputSchema(deps.today, deps.knownPropertyIds).safeParse(input)
  if (!parsed.success) {
    const errors: FieldErrors = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (typeof key === 'string' && !(key in errors)) {
        errors[key as keyof ViewingInput] = issue.message
      }
    }
    if (Object.keys(errors).length === 0) errors.name = 'The paperwork came back unreadable. Try again.'
    return { ok: false, errors }
  }
  const v = parsed.data
  const booking: ViewingRecord = {
    ref: deps.makeRef(),
    propertyId: v.propertyId,
    name: v.name,
    email: v.email,
    date: v.date,
    hour: v.hour,
    partySize: v.partySize,
    createdAt: deps.now().toISOString(),
  }
  try {
    deps.storage.setItem(STORAGE_KEY, JSON.stringify([...readViewings(deps.storage), booking]))
  } catch {
    return { ok: false, errors: { name: 'The ledger is full or sealed. Your viewing was not saved.' } }
  }
  return { ok: true, booking }
}

export function makeDossierRef(rand: () => number = Math.random): string {
  const n = Math.floor(rand() * 36 ** 5)
  return `NEV-1887-${n.toString(36).toUpperCase().padStart(5, '0')}`
}
