import fc from 'fast-check'
import { ERAS, SORT_KEYS, TEMPERAMENTS, type FilterParams, type Property, type Resident } from '../schemas'

const hour = fc.integer({ min: 0, max: 23 })

export const residentArb: fc.Arbitrary<Resident> = fc.record({
  id: fc.uuid(),
  name: fc.string({ minLength: 1, maxLength: 20 }),
  yearOfDeath: fc.option(fc.integer({ min: 1700, max: 2000 }), { nil: null }),
  cause: fc.string({ minLength: 1, maxLength: 30 }),
  temperament: fc.constantFrom(...TEMPERAMENTS),
  activeHours: fc.record({ startHour: hour, endHour: hour, label: fc.string({ minLength: 1, maxLength: 12 }) }),
})

export const propertyArb: fc.Arbitrary<Property> = fc.record({
  id: fc.uuid(),
  name: fc.string({ minLength: 1, maxLength: 24 }),
  tagline: fc.string({ minLength: 1, maxLength: 40 }),
  location: fc.string({ minLength: 1, maxLength: 24 }),
  price: fc.integer({ min: 1_000, max: 2_000_000 }),
  beds: fc.integer({ min: 1, max: 9 }),
  baths: fc.constantFrom(1, 1.5, 2, 2.5, 3),
  builtYear: fc.integer({ min: 1700, max: 1999 }),
  scareLevel: fc.integer({ min: 1, max: 5 }),
  ghostCount: fc.integer({ min: 7, max: 15 }),
  backstory: fc.tuple(fc.string({ minLength: 1 }), fc.string({ minLength: 1 })),
  disclosure: fc.array(fc.string({ minLength: 1 }), { minLength: 1, maxLength: 3 }),
  residents: fc.array(residentArb, { minLength: 2, maxLength: 7 }),
})

/** Unique ids matter: set comparisons use the id. */
export const propertiesArb = fc.uniqueArray(propertyArb, { selector: (p) => p.id, maxLength: 20 })

export const filterParamsArb: fc.Arbitrary<FilterParams> = fc.record(
  {
    q: fc.string({ maxLength: 12 }),
    minGhosts: fc.integer({ min: 0, max: 16 }),
    maxPrice: fc.integer({ min: 1, max: 2_500_000 }),
    scare: fc.integer({ min: 1, max: 5 }),
    era: fc.constantFrom(...ERAS),
    afterMidnight: fc.boolean(),
    sort: fc.constantFrom(...SORT_KEYS),
  },
  { requiredKeys: [] },
)
