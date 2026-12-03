import { DEFAULT_SETTINGS, soundAllowed, type Settings, type SoundName } from '../lib/settings'
import { EFFECTS } from './synth'

type AudioCtor = typeof AudioContext

/** Audio never starts until `unlock()` runs from a user gesture. Honors mute and Faint of Heart. */
class SoundManager {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private settings: Settings = DEFAULT_SETTINGS

  get unlocked(): boolean {
    return this.ctx !== null && this.ctx.state === 'running'
  }

  setSettings(s: Settings): void {
    this.settings = s
  }

  /** Call from a click or key handler. Safe to call more than once. */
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
  }

  play(name: SoundName): void {
    if (!this.ctx || !this.master) return
    if (!soundAllowed(this.settings, name, this.unlocked)) return
    EFFECTS[name](this.ctx, this.master, this.ctx.currentTime)
  }
}

export const sound = new SoundManager()
