import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DEFAULT_SETTINGS } from '../lib/settings'
import { SoundManager } from './SoundManager'

function node() {
  const n: Record<string, unknown> = {
    connect: vi.fn(() => n),
    start: vi.fn(),
    stop: vi.fn(),
    gain: { value: 0, setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), setTargetAtTime: vi.fn() },
    frequency: { value: 0, setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() },
    Q: { value: 0 },
  }
  return n
}

const created = vi.fn()
const oscillators = vi.fn(node)
class FakeCtx {
  state = 'suspended'
  currentTime = 0
  sampleRate = 8000
  destination = {}
  constructor() {
    created()
  }
  resume() {
    this.state = 'running'
    return Promise.resolve()
  }
  createGain = node
  createStereoPanner = () => ({ ...node(), pan: { value: 0 } })
  createOscillator = oscillators
  createBiquadFilter = node
  createBufferSource = node
  createBuffer = (_c: number, len: number) => ({ getChannelData: () => new Float32Array(len) })
}

describe('SoundManager', () => {
  beforeEach(() => {
    created.mockClear()
    vi.stubGlobal('AudioContext', FakeCtx)
    Object.defineProperty(window, 'AudioContext', { value: FakeCtx, configurable: true })
  })
  afterEach(() => vi.unstubAllGlobals())

  it('creates no AudioContext and plays nothing before unlock()', () => {
    const m = new SoundManager()
    m.play('creak')
    m.play('boing')
    expect(created).not.toHaveBeenCalled()
    expect(m.unlocked).toBe(false)
  })

  it('unlock() from a gesture creates one context and notifies subscribers once', async () => {
    const m = new SoundManager()
    const l = vi.fn()
    m.subscribe(l)
    await m.unlock()
    await m.unlock()
    expect(created).toHaveBeenCalledTimes(1)
    expect(m.unlocked).toBe(true)
    expect(l).toHaveBeenCalledTimes(1)
  })

  it('rate-limits the same effect', async () => {
    let t = 1000
    const m = new SoundManager(() => t)
    await m.unlock()
    oscillators.mockClear()
    m.play('boing')
    const afterFirst = oscillators.mock.calls.length
    expect(afterFirst).toBeGreaterThan(0)
    t = 1050
    m.play('boing')
    expect(oscillators.mock.calls.length).toBe(afterFirst)
    t = 1400
    m.play('boing')
    expect(oscillators.mock.calls.length).toBe(afterFirst * 2)
  })

  it('does not play when muted or in Faint of Heart for spectral sounds', async () => {
    const m = new SoundManager()
    await m.unlock()
    oscillators.mockClear()
    m.setSettings({ ...DEFAULT_SETTINGS, muted: true })
    m.play('stamp')
    m.setSettings({ ...DEFAULT_SETTINGS, faint: true })
    m.play('giggle')
    m.play('heartbeat')
    expect(oscillators).not.toHaveBeenCalled()
    m.play('boing')
    expect(oscillators).toHaveBeenCalled()
  })
})
