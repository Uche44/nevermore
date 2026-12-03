import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PROPERTIES } from '../../lib/seed'
import { SettingsProvider } from '../SettingsContext'
import { HouseExplorer } from './HouseExplorer'

const blackwood = PROPERTIES.find((p) => p.id === 'blackwood-manor')
if (!blackwood) throw new Error('fixture')

function setup() {
  return render(
    <MemoryRouter>
      <SettingsProvider>
        <HouseExplorer property={blackwood as NonNullable<typeof blackwood>} />
      </SettingsProvider>
    </MemoryRouter>,
  )
}

// jsdom has no WebGL, so the explorer runs its 2D fallback: the same rooms, ghosts, hours and cards.
describe('HouseExplorer (2D fallback)', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    }))
  })

  it('lists the five rooms of Blackwood Manor', () => {
    setup()
    const rooms = within(screen.getByRole('navigation', { name: 'Rooms' }))
    expect(rooms.getAllByRole('button')).toHaveLength(5)
    expect(rooms.getByRole('button', { name: /The Music Room/ })).toBeInTheDocument()
  })

  it('shows who is in a room at the chosen hour, and the in-character empty state otherwise', () => {
    setup()
    fireEvent.click(screen.getByRole('button', { name: /The Music Room/ }))
    expect(screen.getByRole('button', { name: 'Meet Barnaby Wick' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Meet The Organist' })).toBeInTheDocument()

    fireEvent.change(screen.getByRole('slider'), { target: { value: '12' } })
    expect(screen.queryByRole('button', { name: /Meet/ })).toBeNull()
    expect(screen.getAllByText(/Nothing here\. Or maybe something is/).length).toBeGreaterThan(0)
  })

  it('opens a ghost card with the resident facts', () => {
    setup()
    fireEvent.click(screen.getByRole('button', { name: /The Nursery/ }))
    fireEvent.change(screen.getByRole('slider'), { target: { value: '16' } })
    fireEvent.click(screen.getByRole('button', { name: 'Meet Little Mae' }))
    const card = screen.getByRole('region', { name: /Little Mae, resident/ })
    expect(within(card).getByText(/Died 1891/)).toBeInTheDocument()
    expect(within(card).getByText('lonely')).toBeInTheDocument()
    fireEvent.click(within(card).getByRole('button', { name: 'Let them be' }))
    expect(screen.queryByRole('region', { name: /Little Mae, resident/ })).toBeNull()
  })

  it('announces the room in a live region', () => {
    setup()
    fireEvent.click(screen.getByRole('button', { name: /The Cellar/ }))
    expect(screen.getByRole('status')).toHaveTextContent('The Cellar.')
  })

  it('jump scares are off by default, and the switch is locked in Faint of Heart', () => {
    localStorage.setItem('nevermore.settings.v1', JSON.stringify({ faint: true, muted: false, scares: true }))
    setup()
    const sw = screen.getByRole('switch', { name: 'Jump scares' })
    expect(sw).toBeDisabled()
    expect(sw).toHaveAttribute('aria-checked', 'false')
  })

  it('turns jump scares on when the visitor opts in', () => {
    setup()
    const sw = screen.getByRole('switch', { name: 'Jump scares' })
    expect(sw).toHaveAttribute('aria-checked', 'false')
    fireEvent.click(sw)
    expect(sw).toHaveAttribute('aria-checked', 'true')
    expect(JSON.parse(localStorage.getItem('nevermore.settings.v1') ?? '{}').scares).toBe(true)
  })
})
