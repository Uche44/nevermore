import { Link } from 'react-router-dom'
import { sound } from '../audio/SoundManager'
import { formatPrice } from '../lib/dates'
import { eraOf } from '../lib/filter'
import type { Property } from '../lib/schemas'
import { BloodDripTrim } from './BloodDripTrim'
import { BloodRuns } from './BloodRuns'
import { GhostTag } from './GhostTag'
import { HouseIllustration, isHouseId } from './HouseIllustration'
import { SkullMeter } from './SkullMeter'

export function PropertyCard({ property: p }: { property: Property }) {
  const harmless = p.residents.every((r) => r.temperament !== 'hostile')
  return (
    <article onPointerEnter={() => sound.play('boing')} className="card-hover relative flex flex-col overflow-hidden rounded-lg border-2 border-crust bg-crypt shadow-cel">
      <BloodDripTrim />
      <div className="relative mt-5 aspect-[3/2] border-y-2 border-void">
        <div className="size-full overflow-hidden">{isHouseId(p.id) && <HouseIllustration id={p.id} className="size-full" />}</div>
        {!harmless && <BloodRuns seed={p.id} count={p.scareLevel} />}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h2 className="text-xl text-bone">
            <Link to={`/properties/${p.id}`} className="after:absolute after:inset-0 after:content-[''] hover:text-blood-wet">
              {p.name}
            </Link>
          </h2>
          <p className="font-display text-xl font-bold text-bone">{formatPrice(p.price)}</p>
        </div>
        <p className="font-mono text-xs uppercase tracking-wider text-smoke">
          Circa {p.builtYear} · {eraOf(p.builtYear)} · {p.location}
        </p>
        <p className="font-mono text-xs text-bone">
          {p.beds} beds · {p.baths} baths
        </p>
        <p className="border-l-2 border-ash pl-3 font-body text-base italic text-bone">“{p.tagline}”</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          <SkullMeter level={p.scareLevel} />
          <div className="flex items-center gap-2">
            {harmless && <GhostTag>Friendly</GhostTag>}
            <span className="font-mono text-xs font-bold text-bone">
              {p.ghostCount} {p.ghostCount === 1 ? 'resident spirit' : 'resident spirits'}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
