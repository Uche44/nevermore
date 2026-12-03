import { DEFAULT_SETTINGS, ambienceGain, soundAllowed, type Settings, type SoundName } from '../lib/settings'
import { startAmbience, type Ambience } from './ambience'
import { EFFECTS } from './synth'

type AudioCtor = typeof AudioContext

/** The same effect will not retrigger within this window (ms). Stops hover spam. */
const MIN_GAP_MS = 140

/** Audio never starts until `unlock()` runs from a user gesture. Honors mute and Faint of Heart. */
export class SoundManager {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private ambience: Ambience | null = null
  private settings: Settings = DEFAULT_SETTINGS
  private isUnlocked = false
  private listeners = new Set<() => void>()
  private last = new Map<SoundName, number>()

  private now: () => number

  constructor(now: () => number = () => performance.now()) {
    this.now = now
  }

  get unlocked(): boolean {
    return this.isUnlocked
  }

  subscribe = (l: () => void): (() => void) => {
    this.listeners.add(l)
    return () => void this.listeners.delete(l)
  }

  getSnapshot = (): boolean => this.isUnlocked

  setSettings(s: Settings): void {
    this.settings = s
    this.applyAmbience()
  }

  private applyAmbience(): void {
    if (!this.ctx || !this.ambience) return
    this.ambience.gain.gain.setTargetAtTime(ambienceGain(this.settings, this.isUnlocked), this.ctx.currentTime, 0.25)
  }

  /** Call from a click or key handler. Safe to call more than once. Starts the ambient hum. */
  async unlock(): Promise<void> {
    if (!this.ctx) {
      const Ctor: AudioCtor | undefined = window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext
      if (!Ctor) return
      this.ctx = new Ctor()
      this.master = this.ctx.createGain()
      this.master.gain.value = 0.6
      this.master.connect(this.ctx.destination)
    }
    if (this.ctx.state !== 'running') await this.ctx.resume()
    if (!this.isUnlocked) {
      this.isUnlocked = true
      if (!this.ambience) this.ambience = startAmbience(this.ctx, this.master as GainNode)
      this.applyAmbience()
      this.listeners.forEach((l) => l())
    }
  }

  play(name: SoundName): void {
    if (!this.ctx || !this.master) return
    if (!soundAllowed(this.settings, name, this.isUnlocked)) return
    const t = this.now()
    const prev = this.last.get(name)
    if (prev !== undefined && t - prev < MIN_GAP_MS) return
    this.last.set(name, t)
    EFFECTS[name](this.ctx, this.master, this.ctx.currentTime)
  }
}

export const sound = new SoundManager()
