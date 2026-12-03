# Design: Listings page

## Components
`SearchPlaque`, `FilterBar` (`GhostSlider`, `ScareFilter`, `EraChips`, `MidnightToggle`, `SortSelect`), `PropertyCard`, `SkullMeter`, `GhostTag`, `BloodDripTrim`, `EmptyState`, `ListingsPage`.
State lives in the URL (single source of truth) via a `useFilterParams` hook using `lib/urlParams.ts`; results from `lib/data.ts`.

## Decisions
- Cards use original SVG house illustrations (`HouseIllustration` with `variant` prop), never mockup photos.
- Ghost tag (rot green) only for harmless residents; temperament color rules from design-system.md.
- Responsive: 3-up desktop with stagger, 2-up tablet, 1-up mobile; filter bar collapses into a drawer below 768px.
