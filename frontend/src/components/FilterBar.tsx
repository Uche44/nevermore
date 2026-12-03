import { useEffect, useState } from 'react'
import { ERAS, SORT_KEYS, type Era, type FilterParams, type SortKey } from '../lib/schemas'
import { formatPrice } from '../lib/dates'

const SORT_LABEL: Record<SortKey, string> = {
  scariest: 'Scariest first',
  'price-asc': 'Price, low to high',
  'price-desc': 'Price, high to low',
  'ghosts-desc': 'Most haunted first',
  oldest: 'Oldest first',
}
const PRICE_STEPS = [150_000, 250_000, 350_000, 500_000]
const MAX_GHOSTS = 9

interface Props {
  params: FilterParams
  onChange: (next: FilterParams) => void
}

const label = 'font-mono text-[11px] uppercase tracking-wider text-smoke'
const field = 'rounded-lg border-2 border-ash bg-void px-3 py-2 font-mono text-sm text-bone'

function omit<K extends keyof FilterParams>(p: FilterParams, k: K): FilterParams {
  const { [k]: _drop, ...rest } = p
  void _drop
  return rest
}

export function FilterBar({ params, onChange }: Props) {
  const [q, setQ] = useState(params.q ?? '')
  // Keep the box in sync when the URL changes elsewhere (clear, back button).
  useEffect(() => setQ(params.q ?? ''), [params.q])
  // Debounce typing into the URL.
  useEffect(() => {
    if (q === (params.q ?? '')) return
    const t = setTimeout(() => onChange(q.trim() === '' ? omit(params, 'q') : { ...params, q }), 200)
    return () => clearTimeout(t)
  }, [q, params, onChange])

  const hasFilters = Object.keys(params).some((k) => k !== 'sort') || q !== ''

  return (
    <section aria-label="Search and filters" className="flex flex-col gap-4">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="relative rounded-xl border-2 border-ash bg-crypt p-3 shadow-cel">
        <label htmlFor="q" className="sr-only">Search by manor name, resident, era or location</label>
        <input
          id="q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by manor, resident, era or haunt…"
          autoComplete="off"
          className={`${field} w-full text-base`}
        />
      </form>

      <div className="grid gap-4 rounded-xl border-2 border-ash bg-crypt p-4 shadow-cel md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ghosts" className={label}>
            Spirits: at least <span className="text-bone">{params.minGhosts ?? 0}</span>
          </label>
          <input
            id="ghosts"
            type="range"
            min={0}
            max={MAX_GHOSTS}
            value={params.minGhosts ?? 0}
            onChange={(e) => {
              const n = Number(e.target.value)
              onChange(n === 0 ? omit(params, 'minGhosts') : { ...params, minGhosts: n })
            }}
            className="accent-blood-wet"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="price" className={label}>Budget</label>
          <select
            id="price"
            className={field}
            value={params.maxPrice ?? ''}
            onChange={(e) => onChange(e.target.value === '' ? omit(params, 'maxPrice') : { ...params, maxPrice: Number(e.target.value) })}
          >
            <option value="">Any price</option>
            {PRICE_STEPS.map((n) => (
              <option key={n} value={n}>Up to {formatPrice(n)}</option>
            ))}
          </select>
        </div>

        <fieldset className="flex flex-col gap-1.5">
          <legend className={label}>Scare level: at least</legend>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={params.scare === n}
                aria-label={`At least ${n} skull${n === 1 ? '' : 's'}`}
                onClick={() => onChange(params.scare === n ? omit(params, 'scare') : { ...params, scare: n })}
                className={`press size-9 cursor-pointer rounded-lg border-2 font-mono text-sm font-bold ${
                  params.scare !== undefined && n <= params.scare
                    ? 'border-rust bg-blood-dry text-bone'
                    : 'border-ash bg-void text-smoke hover:text-bone'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex items-end">
          <label className="flex cursor-pointer items-center gap-3 font-mono text-sm text-bone">
            <input
              type="checkbox"
              checked={params.afterMidnight === true}
              onChange={(e) => onChange(e.target.checked ? { ...params, afterMidnight: true } : omit(params, 'afterMidnight'))}
              className="size-5 accent-blood-wet"
            />
            <span>
              Active after midnight
              <span className="block text-[11px] text-smoke">Spirits awake 12:00 to 4:00 a.m.</span>
            </span>
          </label>
        </div>

        <fieldset className="flex flex-col gap-1.5 md:col-span-2 lg:col-span-3">
          <legend className={label}>Era</legend>
          <div className="flex flex-wrap gap-2">
            {(['all', ...ERAS] as const).map((e) => {
              const active = e === 'all' ? params.era === undefined : params.era === e
              return (
                <button
                  key={e}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange(e === 'all' ? omit(params, 'era') : { ...params, era: e as Era })}
                  className={`press cursor-pointer rounded-full border-2 px-3 py-1 font-mono text-xs font-bold ${
                    active ? 'border-rust bg-blood-dry text-bone' : 'border-ash bg-void text-bone hover:border-smoke'
                  }`}
                >
                  {e === 'all' ? 'All eras' : e}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="sort" className={label}>Sort</label>
          <select id="sort" className={field} value={params.sort ?? 'scariest'} onChange={(e) => onChange({ ...params, sort: e.target.value as SortKey })}>
            {SORT_KEYS.map((k) => (
              <option key={k} value={k}>{SORT_LABEL[k]}</option>
            ))}
          </select>
        </div>
      </div>

      {hasFilters && (
        <div>
          <button
            type="button"
            onClick={() => {
              setQ('')
              onChange(params.sort ? { sort: params.sort } : {})
            }}
            className="press cursor-pointer rounded-lg border-2 border-ash bg-crypt px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-bone shadow-cel hover:border-smoke"
          >
            Banish all filters
          </button>
        </div>
      )}
    </section>
  )
}
