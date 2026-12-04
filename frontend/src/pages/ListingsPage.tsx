import { useEffect, useMemo, useRef } from 'react'
import { sound } from '../audio/SoundManager'
import { FilterBar } from '../components/FilterBar'
import { PropertyCard } from '../components/PropertyCard'
import { getProperties } from '../lib/data'
import { useFilterParams } from '../components/useFilterParams'

export function ListingsPage() {
  const [params, setParams] = useFilterParams()
  const results = useMemo(() => getProperties(params), [params])
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    sound.play('rustle')
  }, [params])

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-10">
      <header className="mb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-smoke">Official registry · five residences</p>
        <h1 className="mt-2 text-4xl text-bone md:text-5xl">
          Sanctioned hauntings <span className="italic text-blood-wet">&amp;</span> dwellings
        </h1>
        <p className="mt-3 max-w-2xl font-body text-lg italic text-smoke">
          Every curse legally notarized with indelible ectoplasmic ink.
        </p>
      </header>

      <FilterBar params={params} onChange={setParams} />

      <p role="status" aria-live="polite" className="mt-8 font-mono text-xs uppercase tracking-wider text-smoke">
        {results.length === 0
          ? 'Nothing is haunting this search.'
          : `Showing ${results.length} of 5 verified haunted residences`}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-xl border-2 border-dashed border-ash bg-crypt p-10 text-center">
          <p className="font-display text-2xl text-bone">Nothing here. Or maybe something is, and it doesn't want to be found.</p>
          <button
            type="button"
            onClick={() => setParams({})}
            className="press mt-6 cursor-pointer rounded-lg border-2 border-ash bg-void px-4 py-2 font-mono text-sm font-bold uppercase tracking-wider text-bone shadow-cel hover:border-smoke"
          >
            Banish all filters
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid list-none gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
          {results.map((p, i) => (
            <li key={p.id} className={i % 3 === 1 ? 'lg:mt-6' : ''}>
              <PropertyCard property={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
