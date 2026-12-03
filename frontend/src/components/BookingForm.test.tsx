import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useParams } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { localDateString } from '../lib/dates'
import { readViewings } from '../lib/viewings'
import { BookingForm } from './BookingForm'

function Done() {
  return <p>done {useParams().ref}</p>
}

function setup() {
  return render(
    <MemoryRouter initialEntries={['/p']}>
      <Routes>
        <Route path="/p" element={<BookingForm propertyId="blackwood-manor" />} />
        <Route path="/bookings/:ref" element={<Done />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('BookingForm', () => {
  beforeEach(() => localStorage.clear())

  it('shows in-character errors, focuses the first bad field and saves nothing', async () => {
    const user = userEvent.setup()
    setup()
    await user.click(screen.getByRole('button', { name: /seal the appointment/i }))
    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(4)
    expect(screen.getByLabelText(/name for the guest list/i)).toHaveFocus()
    expect(screen.getByLabelText(/name for the guest list/i)).toHaveAttribute('aria-invalid', 'true')
    expect(readViewings(localStorage)).toHaveLength(0)
  })

  it('saves a valid booking and navigates to the confirmation', async () => {
    const user = userEvent.setup()
    setup()
    await user.type(screen.getByLabelText(/name for the guest list/i), 'Ada Lovelace')
    await user.type(screen.getByLabelText(/mortal telegraph/i), 'ada@example.com')
    const d = new Date()
    d.setDate(d.getDate() + 3)
    await user.type(screen.getByLabelText(/^date$/i), localDateString(d))
    await user.selectOptions(screen.getByLabelText(/^hour$/i), 'Witching Hour (12:00 AM)')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: /seal the appointment/i }))
    expect(await screen.findByText(/^done NEV-1887-/)).toBeInTheDocument()
    expect(readViewings(localStorage)).toHaveLength(1)
  })
})
