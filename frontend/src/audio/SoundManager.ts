import { DEFAULT_SETTINGS, ambienceGain, soundAllowed, type Settings, type SoundName } from '../lib/settings'
import { startAmbience, type Ambience } from './ambience'
import { pickSlice } from '../lib/sampleSlice'
import { SAMPLES, sampleVolume } from './samples'
import { EFFECTS } from './synth'

type AudioCtor = typeof AudioContext

export interface PlayOptions {
  /** Stereo position, -1 (left) to 1 (right). */
  pan?: number
  /** Volume multiplier, 0 to 1. Use it for distance. */
  gain?: number
}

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
  private samples = new Map<SoundName, AudioBuffer>()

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
      this.loadSamples(this.ctx)
      this.listeners.forEach((l) => l())
    }
  }

  /** Fetch and decode recorded sounds after the first click. A missing or broken file just leaves the synth effect in place. */
  private loadSamples(ctx: AudioContext): void {
    if (typeof fetch !== 'function') return
    for (const [name, { url }] of Object.entries(SAMPLES) as [SoundName, { url: string }][]) {
      fetch(url)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`${url}: ${r.status}`))))
        .then((bytes) => ctx.decodeAudioData(bytes))
        .then((buf) => void this.samples.set(name, buf))
        .catch(() => undefined)
    }
  }

  /** Play a random slice of a recording with short fades, so it never starts or ends with a click. */
  private playSample(ctx: AudioContext, name: SoundName, buf: AudioBuffer, out: AudioNode): void {
    const { offset, duration } = pickSlice(buf.duration, Math.random)
    if (duration <= 0) return
    const fade = Math.min(0.4, duration / 3)
    const t = ctx.currentTime
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    const peak = Math.max(0.0001, sampleVolume(name))
    g.gain.linearRampToValueAtTime(peak, t + fade)
    g.gain.setValueAtTime(peak, t + duration - fade)
    g.gain.linearRampToValueAtTime(0.0001, t + duration)
    g.connect(out)
    const src = ctx.createBufferSource()
    src.buffer = buf
    src.connect(g)
    src.start(t, offset, duration)
  }

  play(name: SoundName, opts?: PlayOptions): void {
    if (!this.ctx || !this.master) return
    if (!soundAllowed(this.settings, name, this.isUnlocked)) return
    const t = this.now()
    const prev = this.last.get(name)
    if (prev !== undefined && t - prev < MIN_GAP_MS) return
    this.last.set(name, t)
    let out: AudioNode = this.master
    if (opts && (opts.pan !== undefined || opts.gain !== undefined)) {
      const g = this.ctx.createGain()
      g.gain.value = Math.min(1, Math.max(0, opts.gain ?? 1))
      g.connect(this.master)
      out = g
      if (opts.pan !== undefined && typeof this.ctx.createStereoPanner === 'function') {
        const p = this.ctx.createStereoPanner()
        p.pan.value = Math.min(1, Math.max(-1, opts.pan))
        p.connect(g)
        out = p
      }
    }
    const sample = this.samples.get(name)
    if (sample) this.playSample(this.ctx, name, sample, out)
    else EFFECTS[name](this.ctx, out, this.ctx.currentTime)
  }
}

export const sound = new SoundManager()
