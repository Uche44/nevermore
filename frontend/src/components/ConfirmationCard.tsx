import { formatDateLong } from '../lib/dates'
import type { Property, ViewingRecord } from '../lib/schemas'
import { BloodDripTrim } from './BloodDripTrim'
import { ButtonLink } from './Button'
import { Portrait } from './Portrait'

export function ConfirmationCard({ booking, property }: { booking: ViewingRecord; property: Property | undefined }) {
  const greeter = property?.residents.find((r) => r.temperament === 'lonely') ?? property?.residents[0]
  return (
    <section aria-labelledby="done" className="relative overflow-hidden rounded-xl border-2 border-crust bg-crypt shadow-cel">
      <BloodDripTrim />
      <div className="px-6 pb-8 pt-12 md:px-10">
        <p className="font-mono text-xs uppercase tracking-wider text-smoke">Certified dossier record · {booking.ref}</p>
        <h1 id="done" className="mt-2 text-3xl text-bone md:text-4xl">Your viewing is scheduled.</h1>
        <p className="mt-2 font-body text-xl italic text-bone">We will be there. So will they.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto]">
          <dl className="rounded-lg border-2 border-dashed border-ash p-5 font-mono text-sm">
            {[
              ['Residence', property?.name ?? 'Unknown residence'],
              ['Location', property?.location ?? 'Unlisted'],
              ['Date', formatDateLong(booking.date)],
              ['Hour', booking.hour],
              ['Party', `${booking.partySize} ${booking.partySize === 1 ? 'mortal' : 'mortals'}`],
              ['Guest of record', booking.name],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-ash py-2 last:border-0">
                <dt className="text-smoke">{k}</dt>
                <dd className="text-right text-bone">{v}</dd>
              </div>
            ))}
          </dl>
          {greeter && (
            <figure className="flex flex-col items-center gap-1 self-center text-center">
              <Portrait id={greeter.id} temperament={greeter.temperament} name={greeter.name} size={100} />
              <figcaption className="font-mono text-xs text-smoke">
                {greeter.name}
                <br />
                will greet you at the door
              </figcaption>
            </figure>
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/listings">Back to the hauntings</ButtonLink>
          {property && <ButtonLink variant="plaque" to={`/properties/${property.id}`}>Reread the listing</ButtonLink>}
        </div>
      </div>
    </section>
  )
}
