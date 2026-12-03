import { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { localDateString } from '../lib/dates'
import { PROPERTIES } from '../lib/seed'
import { MAX_PARTY, VIEWING_HOURS } from '../lib/schemas'
import { makeDossierRef, submitViewing, type FieldErrors } from '../lib/viewings'
import { Button } from './Button'

const ids = PROPERTIES.map((p) => p.id)
const lbl = 'font-mono text-[11px] uppercase tracking-wider text-smoke'
const input = 'w-full rounded-lg border-2 border-ash bg-void px-3 py-2 font-mono text-sm text-bone'

type Field = 'propertyId' | 'name' | 'email' | 'date' | 'hour' | 'partySize' | 'acknowledged'
function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null
  return (
    <p id={`${id}-err`} role="alert" className="mt-1 font-mono text-xs text-blood-wet">
      {message}
    </p>
  )
}

const ORDER: Field[] = ['propertyId', 'name', 'email', 'date', 'hour', 'partySize', 'acknowledged']

interface Props {
  /** When set, the property is fixed and the picker is hidden. */
  propertyId?: string
  compact?: boolean
}

export function BookingForm({ propertyId, compact = false }: Props) {
  const nav = useNavigate()
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [today] = useState(() => localDateString(new Date()))

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const input = {
      propertyId: propertyId ?? f.get('propertyId'),
      name: f.get('name'),
      email: f.get('email'),
      date: f.get('date'),
      hour: f.get('hour'),
      partySize: f.get('partySize') === null ? undefined : Number(f.get('partySize')),
      acknowledged: f.get('acknowledged') === 'on',
    }
    const res = submitViewing(input, {
      storage: localStorage,
      today,
      now: () => new Date(),
      makeRef: () => makeDossierRef(),
      knownPropertyIds: ids,
    })
    if (res.ok) {
      nav(`/bookings/${res.booking.ref}`)
      return
    }
    setErrors(res.errors)
    const first = ORDER.find((k) => res.errors[k])
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }

  const err = (k: Field) => errors[k]
  const a11y = (k: Field) => ({ 'aria-invalid': err(k) ? true : undefined, 'aria-describedby': err(k) ? `${k}-err` : undefined })
  const Err = (k: Field) => <FieldError id={k} message={err(k)} />

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-4" aria-label="Request a viewing">
      {!propertyId && (
        <div>
          <label htmlFor="propertyId" className={lbl}>Which house is expecting you?</label>
          <select id="propertyId" name="propertyId" defaultValue="" className={input} {...a11y('propertyId')}>
            <option value="" disabled>Choose a haunted domain…</option>
            {PROPERTIES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          {Err('propertyId')}
        </div>
      )}
      <div>
        <label htmlFor="name" className={lbl}>Name for the guest list</label>
        <input id="name" name="name" autoComplete="name" className={input} {...a11y('name')} />
        {Err('name')}
      </div>
      <div>
        <label htmlFor="email" className={lbl}>Mortal telegraph (email)</label>
        <input id="email" name="email" type="email" autoComplete="email" className={input} {...a11y('email')} />
        {Err('email')}
      </div>
      <div className={compact ? 'grid gap-4' : 'grid gap-4 sm:grid-cols-2'}>
        <div>
          <label htmlFor="date" className={lbl}>Date</label>
          <input id="date" name="date" type="date" min={today} className={input} {...a11y('date')} />
          {Err('date')}
        </div>
        <div>
          <label htmlFor="hour" className={lbl}>Hour</label>
          <select id="hour" name="hour" defaultValue="" className={input} {...a11y('hour')}>
            <option value="" disabled>Pick an hour…</option>
            {VIEWING_HOURS.map((h) => <option key={h} value={h}>{h}</option>)}
          </select>
          {Err('hour')}
        </div>
      </div>
      <div>
        <label htmlFor="partySize" className={lbl}>Party size</label>
        <select id="partySize" name="partySize" defaultValue="2" className={input} {...a11y('partySize')}>
          {Array.from({ length: MAX_PARTY }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>{n} {n === 1 ? 'mortal' : 'mortals'}</option>
          ))}
        </select>
        {Err('partySize')}
      </div>
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-bone">
          <input type="checkbox" name="acknowledged" className="mt-1 size-5 shrink-0 accent-blood-wet" {...a11y('acknowledged')} />
          <span className="font-mono text-xs leading-5">
            I understand that the residents were here first, that I may leave a visit with fewer or more people than I arrived with, and that nobody warned me.
          </span>
        </label>
        {Err('acknowledged')}
      </div>
      <Button type="submit" className="w-full">Seal the appointment</Button>
    </form>
  )
}
