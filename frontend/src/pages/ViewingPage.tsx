import { useParams } from 'react-router-dom'
import { BookingForm } from '../components/BookingForm'
import { ConfirmationCard } from '../components/ConfirmationCard'
import { getProperty } from '../lib/data'
import { getViewing } from '../lib/viewings'
import { NotFoundPage } from './NotFoundPage'

export function ViewingPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-10 md:px-10">
      <h1 className="text-4xl text-bone">Schedule an after-hours inspection</h1>
      <p className="mt-3 font-body text-lg italic text-smoke">Daylight viewings are pleasant. Midnight viewings are honest.</p>
      <div className="mt-8 rounded-xl border-2 border-crust bg-crypt p-6 shadow-cel">
        <BookingForm />
      </div>
    </div>
  )
}

export function BookingConfirmationPage() {
  const { ref = '' } = useParams()
  const booking = getViewing(localStorage, ref)
  if (!booking) return <NotFoundPage message="We have no record of that appointment. It may have been filed under the floorboards." />
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 md:px-10">
      <ConfirmationCard booking={booking} property={getProperty(booking.propertyId)} />
    </div>
  )
}
