# Design: Filter engine

## API
```ts
type FilterParams = { q?: string; minGhosts?: number; maxPrice?: number; scare?: number; era?: Era; afterMidnight?: boolean; sort?: SortKey }
filterProperties(all: Property[], p: FilterParams): Property[]
sortProperties(list: Property[], sort: SortKey): Property[]
queryProperties(all, p) = sortProperties(filterProperties(all, p), p.sort ?? 'scariest')
```
Each filter is a small predicate; `filterProperties` composes them. No React, no DOM, no globals.

## Properties (fast-check, `filter.pbt.test.ts`)
1. Subset. 2. Monotonic ghost filter. 3. Conjunction (order of filters irrelevant). 4. Idempotence. 5. Sort correctness and set preservation. 6. Search safety on arbitrary strings.
Generators: arbitrary `Property[]` (0 to 20 items) plus the real seed.
