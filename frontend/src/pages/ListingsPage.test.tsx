import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { SettingsProvider } from '../components/SettingsContext'
import { ListingsPage } from './ListingsPage'

function setup(url = '/listings') {
  return render(
    <SettingsProvider>
      <MemoryRouter initialEntries={[url]}>
        <ListingsPage />
      </MemoryRouter>
    </SettingsProvider>,
  )
}

describe('ListingsPage', () => {
  it('shows all five properties, scariest first', () => {
    setup()
    const names = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(names).toHaveLength(5)
    expect(names[0]).toBe('Marrow Point Lighthouse')
  })

  it('reads filters from the URL', () => {
    setup('/listings?min_ghosts=7')
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2)
    expect(screen.getByRole('status')).toHaveTextContent('Showing 2 of 5')
  })

  it('searches as you type and shows the in-character empty state', async () => {
    const user = userEvent.setup()
    setup()
    await user.type(screen.getByRole('searchbox'), 'zzzxqv')
    await waitFor(() =>
      expect(screen.getByText("Nothing here. Or maybe something is, and it doesn't want to be found.")).toBeInTheDocument(),
      { timeout: 4000 },
    )
    await user.click(screen.getAllByRole('button', { name: /banish all filters/i })[0]!)
    await waitFor(() => expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(5))
  })

  it('scare filter buttons are keyboard operable toggles', async () => {
    const user = userEvent.setup()
    setup()
    const five = screen.getByRole('button', { name: /at least 5 skulls/i })
    five.focus()
    await user.keyboard('{Enter}')
    await waitFor(() => expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1))
    expect(five).toHaveAttribute('aria-pressed', 'true')
  })
})
