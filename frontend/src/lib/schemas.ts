import { z } from 'zod'

export const TEMPERAMENTS = ['hostile', 'lonely', 'mischievous'] as const
export const TemperamentSchema = z.enum(TEMPERAMENTS)
export type Temperament = z.infer<typeof TemperamentSchema>

export const ERAS = ['1700s', '1800s', '1900s'] as const
export const EraSchema = z.enum(ERAS)
export type Era = z.infer<typeof EraSchema>

export const SORT_KEYS = ['scariest', 'price-asc', 'price-desc', 'ghosts-desc', 'oldest'] as const
export const SortKeySchema = z.enum(SORT_KEYS)
export type SortKey = z.infer<typeof SortKeySchema>

const hour = z.number().int().min(0).max(23)

/** Active window in 24h clock hours. end < start means it wraps past midnight. */
export const ActiveHoursSchema = z.object({
  startHour: hour,
  endHour: hour,
  label: z.string().min(1),
})
export type ActiveHours = z.infer<typeof ActiveHoursSchema>

export const ResidentSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  yearOfDeath: z.number().int().nullable(), // null = unknown
  cause: z.string().min(1),
  temperament: TemperamentSchema,
  activeHours: ActiveHoursSchema,
})
export type Resident = z.infer<typeof ResidentSchema>

export const PropertySchema = z
  .object({
    id: z.string().min(1),
    name: z.string().min(1),
    tagline: z.string().min(1),
    location: z.string().min(1),
    price: z.number().int().positive(),
    beds: z.number().int().positive(),
    baths: z.number().positive(),
    builtYear: z.number().int(),
    scareLevel: z.number().int().min(1).max(5),
    ghostCount: z.number().int().min(0),
    backstory: z.tuple([z.string().min(1), z.string().min(1)]),
    disclosure: z.array(z.string().min(1)).min(1),
    residents: z.array(ResidentSchema).min(2).max(7),
  })
  .refine((p) => p.residents.length <= p.ghostCount, {
    message: 'known residents cannot outnumber ghostCount',
    path: ['residents'],
  })
export type Property = z.infer<typeof PropertySchema>

export const FilterParamsSchema = z.object({
  q: z.string().optional(),
  minGhosts: z.number().int().min(0).optional(),
  maxPrice: z.number().positive().optional(),
  scare: z.number().int().min(1).max(5).optional(),
  era: EraSchema.optional(),
  afterMidnight: z.boolean().optional(),
  sort: SortKeySchema.optional(),
})
export type FilterParams = z.infer<typeof FilterParamsSchema>

export const VIEWING_HOURS = ['Dusk (6:00 PM)', 'Witching Hour (12:00 AM)', 'Dead of Night (3:07 AM)'] as const
export const MAX_PARTY = 6

export const ViewingRecordSchema = z.object({
  ref: z.string(),
  propertyId: z.string(),
  name: z.string(),
  email: z.string(),
  date: z.string(),
  hour: z.string(),
  partySize: z.number(),
  createdAt: z.string(),
})
export type ViewingRecord = z.infer<typeof ViewingRecordSchema>
