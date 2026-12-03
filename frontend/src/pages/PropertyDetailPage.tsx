import { Link, useParams } from 'react-router-dom'
import { BloodDripTrim } from '../components/BloodDripTrim'
import { BookingForm } from '../components/BookingForm'
import { Portrait } from '../components/Portrait'
import { HouseExplorer } from '../components/interior/HouseExplorer'
import { HouseIllustration, isHouseId } from '../components/HouseIllustration'
import { PropertyCard } from '../components/PropertyCard'
import { StampBadge } from '../components/StampBadge'
import { SkullMeter } from '../components/SkullMeter'
import { getProperty, getSimilar } from '../lib/data'
import { formatPrice } from '../lib/dates'
import { getLayout } from '../lib/houseLayouts'
import type { Resident } from '../lib/schemas'
import { NotFoundPage } from './NotFoundPage'

const TEMPERAMENT_STYLE: Record<Resident['temperament'], string> = {
  hostile: 'text-blood-wet border-blood-wet',
  lonely: 'text-ecto bg-rot border-void',
  mischievous: 'text-candle border-candle',
}

function ResidentCard({ r }: { r: Resident }) {
  return (
    <li className="flex gap-4 rounded-lg border-2 border-ash bg-crypt p-4 shadow-cel">
      <Portrait id={r.id} temperament={r.temperament} name={r.name} size={76} />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-semibold text-bone">{r.name}</h3>
          <span className={`rounded-full border-2 px-2 font-mono text-[10px] font-bold uppercase ${TEMPERAMENT_STYLE[r.temperament]}`}>
            {r.temperament}
          </span>
        </div>
        <p className="font-mono text-xs text-smoke">Died {r.yearOfDeath ?? 'unknown'} · {r.cause}</p>
        <p className="mt-1 font-mono text-xs text-bone">Active: {r.activeHours.label}</p>
      </div>
    </li>
  )
}

export function PropertyDetailPage() {
  const { id = '' } = useParams()
  const p = getProperty(id)
  if (!p) return <NotFoundPage message="No such property on our books. Perhaps it was never built, or never left." />
  const similar = getSimilar(p.id)

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-10">
      <nav aria-label="Breadcrumb" className="mb-4 font-mono text-xs text-smoke">
        <Link to="/listings" className="hover:text-bone">← All hauntings</Link>
      </nav>
      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="flex flex-col gap-8">
          {getLayout(p.id) ? (
            <HouseExplorer property={p} />
          ) : (
            <div className="overflow-hidden rounded-xl border-2 border-crust shadow-cel">
              {isHouseId(p.id) && <HouseIllustration id={p.id} className="aspect-[3/2] w-full" />}
            </div>
          )}

          <header className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-smoke">Built {p.builtYear} · {p.location}</p>
              <h1 className="mt-1 text-4xl text-bone md:text-5xl">{p.name}</h1>
              <p className="mt-2 font-body text-lg italic text-smoke">“{p.tagline}”</p>
            </div>
            <p className="font-display text-4xl font-bold text-bone">{formatPrice(p.price)}</p>
          </header>

          <dl className="grid grid-cols-2 gap-3 font-mono text-sm sm:grid-cols-4">
            {[['Bedrooms', p.beds], ['Bathrooms', p.baths], ['Built', p.builtYear], ['Ghosts', p.ghostCount]].map(([k, v]) => (
              <div key={k} className="rounded-lg border-2 border-ash bg-crypt p-3">
                <dt className="text-[11px] uppercase tracking-wider text-smoke">{k}</dt>
                <dd className="mt-1 text-xl text-bone">{v}</dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="ghosts" className="flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-crust bg-crypt p-5 shadow-cel">
            <div className="flex items-center gap-4">
              <p className="grid size-16 place-items-center rounded-lg border-2 border-rust bg-blood-dry font-display text-3xl font-bold text-bone">{p.ghostCount}</p>
              <div>
                <h2 id="ghosts" className="font-mono text-xs uppercase tracking-wider text-smoke">Resident spirits</h2>
                <p className="font-body text-lg text-bone">{p.residents.length} on the guest register</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono text-[11px] uppercase tracking-wider text-smoke">Scare level</p>
              <SkullMeter level={p.scareLevel} size={26} />
            </div>
          </section>

          <section aria-labelledby="story" className="rounded-xl border-2 border-ash bg-crypt p-6">
            <h2 id="story" className="text-2xl text-bone">The chronicles of {p.name}</h2>
            <p className="mt-4 font-body text-lg leading-7 text-bone first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-blood-wet">
              {p.backstory[0]}
            </p>
            <p className="mt-4 font-body text-lg leading-7 text-bone">{p.backstory[1]}</p>
          </section>

          <section aria-labelledby="res">
            <h2 id="res" className="mb-4 text-2xl text-bone">Meet your co-habitants</h2>
            <ul className="grid list-none gap-4 p-0 md:grid-cols-2">
              {p.residents.map((r) => <ResidentCard key={r.id} r={r} />)}
            </ul>
          </section>

          <section aria-labelledby="disc" className="relative rounded-xl border-2 border-dashed border-ash bg-crypt p-6 font-mono text-sm">
            <h2 id="disc" className="font-mono text-sm font-bold uppercase tracking-wider text-bone sm:pr-40">Seller disclosure statement</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-bone">
              {p.disclosure.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <StampBadge />
          </section>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start" aria-label="Book a viewing">
          <div className="relative overflow-hidden rounded-xl border-2 border-crust bg-crypt p-5 pt-9 shadow-cel">
            <BloodDripTrim />
            <h2 className="text-2xl text-bone">Arrange your inquest</h2>
            <p className="mb-4 mt-1 font-body italic text-smoke">Salt circles provided at the gatehouse.</p>
            <BookingForm propertyId={p.id} compact />
          </div>
        </aside>
      </div>

      <section aria-labelledby="similar" className="mt-16">
        <h2 id="similar" className="mb-6 text-2xl text-bone">Venture into neighboring haunts</h2>
        <ul className="grid list-none gap-6 p-0 md:grid-cols-3">
          {similar.map((s) => <li key={s.id}><PropertyCard property={s} /></li>)}
        </ul>
      </section>
    </div>
  )
}
