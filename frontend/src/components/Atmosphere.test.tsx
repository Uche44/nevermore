import { act, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Atmosphere } from './Atmosphere'
import { SettingsProvider } from './SettingsContext'

function seedOf(c: HTMLElement) {
  return c.querySelector('feTurbulence')?.getAttribute('seed')
}

describe('Atmosphere boiling-line filter', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    localStorage.clear()
  })
  afterEach(() => vi.useRealTimers())

  it('reseeds about 10 times a second when motion is on', () => {
    const { container } = render(<SettingsProvider><Atmosphere /></SettingsProvider>)
    const start = seedOf(container)
    act(() => void vi.advanceTimersByTime(1000))
    expect(seedOf(container)).not.toBe(start)
  })

  it('stays still in Faint of Heart mode', () => {
    localStorage.setItem('nevermore.settings.v1', JSON.stringify({ faint: true, muted: false }))
    const { container } = render(<SettingsProvider><Atmosphere /></SettingsProvider>)
    const start = seedOf(container)
    act(() => void vi.advanceTimersByTime(2000))
    expect(seedOf(container)).toBe(start)
    expect(container.querySelector('.grain-anim')).toBeNull()
  })
})
