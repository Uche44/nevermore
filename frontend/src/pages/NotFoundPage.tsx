import { ButtonLink } from '../components/Button'
import { Ghost } from '../components/Ghost'

export function NotFoundPage({ message }: { message?: string }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 text-center md:px-10">
      <Ghost seed="room-404" temperament="lonely" size={140} name="A lost ghost" />
      <p className="mt-4 font-mono text-xs uppercase tracking-wider text-blood-wet">Room 404 · spatial paradox</p>
      <h1 className="mt-2 text-4xl text-bone">This room does not exist.</h1>
      <p className="mx-auto mt-4 max-w-xl font-body text-lg italic text-smoke">
        {message ?? 'You took a wrong turn behind the velvet tapestry. The stairs you climbed dissolved ten minutes ago.'}
      </p>
      <div className="mt-8"><ButtonLink to="/">Return to the foyer</ButtonLink></div>
    </div>
  )
}
