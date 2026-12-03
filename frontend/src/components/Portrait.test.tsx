import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PROPERTIES } from '../lib/seed'
import { Portrait } from './Portrait'
import { SettingsProvider } from './SettingsContext'

const residents = PROPERTIES.flatMap((p) => p.residents)

describe('Portrait', () => {
  it.each(residents.map((r) => [r.id, r] as const))('%s: draws with a label and no broken numbers', (_id, r) => {
    const { container } = render(
      <SettingsProvider>
        <Portrait id={r.id} name={r.name} temperament={r.temperament} />
      </SettingsProvider>,
    )
    expect(container.querySelector('svg')).not.toBeNull()
    expect(container.innerHTML).not.toMatch(/NaN|undefined/)
    expect(screen.getByRole('img').getAttribute('aria-label')).toContain(r.name)
  })

  it('is hidden from assistive tech when decorative', () => {
    const { container } = render(
      <SettingsProvider>
        <Portrait id="alder-blackwood" name="Dr. Alder Blackwood" temperament="hostile" decorative />
      </SettingsProvider>,
    )
    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')
    expect(container.querySelector('title')).toBeNull()
  })

  it('shows temperament in the frame ring color', () => {
    const ring = (t: 'hostile' | 'lonely' | 'mischievous') => {
      const { container, unmount } = render(
        <SettingsProvider>
          <Portrait id="percival" name="Percival Wren" temperament={t} />
        </SettingsProvider>,
      )
      const color = container.querySelector('ellipse[stroke]')?.getAttribute('stroke')
      unmount()
      return color
    }
    expect(ring('hostile')).toContain('blood-wet')
    expect(ring('lonely')).toContain('rot')
    expect(ring('mischievous')).toContain('candle')
  })
})
