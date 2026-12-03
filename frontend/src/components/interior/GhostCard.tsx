import type { Resident } from '../../lib/schemas'
import { Portrait } from '../Portrait'

const TEMPERAMENT_STYLE: Record<Resident['temperament'], string> = {
  hostile: 'text-blood-wet border-blood-wet',
  lonely: 'text-ecto bg-rot border-void',
  mischievous: 'text-candle border-candle',
}

/** A resident's card: name, year of death, cause, temperament, active hours. */
export function GhostCard({ resident: r, onClose }: { resident: Resident; onClose: () => void }) {
  return (
    <section aria-label={`${r.name}, resident`} className="flex gap-4 rounded-lg border-2 border-crust bg-crypt p-4 shadow-cel">
      <Portrait id={r.id} temperament={r.temperament} name={r.name} size={78} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-semibold text-bone">{r.name}</h3>
          <span className={`rounded-full border-2 px-2 font-mono text-[10px] font-bold uppercase ${TEMPERAMENT_STYLE[r.temperament]}`}>
            {r.temperament}
          </span>
        </div>
        <p className="font-mono text-xs text-smoke">Died {r.yearOfDeath ?? 'unknown'} · {r.cause}</p>
        <p className="mt-1 font-mono text-xs text-bone">Active: {r.activeHours.label}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="press h-fit cursor-pointer rounded border-2 border-ash px-2 py-1 font-mono text-[11px] font-bold uppercase text-bone hover:border-smoke"
      >
        Let them be
      </button>
    </section>
  )
}
