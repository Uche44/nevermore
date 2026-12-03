import type { SoundName } from '../lib/settings'

/** Short sound effects synthesized with Web Audio. No files, so no licenses to track. */
type Effect = (ctx: AudioContext, out: AudioNode, t: number) => void

function noise(ctx: AudioContext, seconds: number): AudioBufferSourceNode {
  const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const src = ctx.createBufferSource()
  src.buffer = buf
  return src
}

function env(ctx: AudioContext, out: AudioNode, t: number, peak: number, attack: number, dur: number): GainNode {
  const g = ctx.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(peak, t + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  g.connect(out)
  return g
}

export const EFFECTS: Record<SoundName, Effect> = {
  creak(ctx, out, t) {
    const o = ctx.createOscillator()
    o.type = 'sawtooth'
    o.frequency.setValueAtTime(95, t)
    o.frequency.linearRampToValueAtTime(52, t + 1.5)
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.value = 17
    lfoGain.gain.value = 14
    lfo.connect(lfoGain).connect(o.frequency)
    const f = ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.Q.value = 6
    f.frequency.setValueAtTime(320, t)
    f.frequency.linearRampToValueAtTime(900, t + 1.5)
    o.connect(f).connect(env(ctx, out, t, 0.25, 0.25, 1.6))
    o.start(t)
    lfo.start(t)
    o.stop(t + 1.7)
    lfo.stop(t + 1.7)
  },
  boing(ctx, out, t) {
    const o = ctx.createOscillator()
    o.type = 'sine'
    o.frequency.setValueAtTime(180, t)
    o.frequency.exponentialRampToValueAtTime(520, t + 0.08)
    o.frequency.exponentialRampToValueAtTime(210, t + 0.34)
    o.connect(env(ctx, out, t, 0.3, 0.02, 0.38))
    o.start(t)
    o.stop(t + 0.4)
  },
  whoosh(ctx, out, t) {
    const n = noise(ctx, 1)
    const f = ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.Q.value = 1.2
    f.frequency.setValueAtTime(350, t)
    f.frequency.exponentialRampToValueAtTime(2200, t + 0.45)
    f.frequency.exponentialRampToValueAtTime(400, t + 0.95)
    n.connect(f).connect(env(ctx, out, t, 0.3, 0.4, 1))
    n.start(t)
  },
  heartbeat(ctx, out, t) {
    for (const dt of [0, 0.22]) {
      const o = ctx.createOscillator()
      o.frequency.setValueAtTime(62, t + dt)
      o.frequency.exponentialRampToValueAtTime(40, t + dt + 0.18)
      o.connect(env(ctx, out, t + dt, 0.6, 0.02, 0.2))
      o.start(t + dt)
      o.stop(t + dt + 0.25)
    }
  },
  stamp(ctx, out, t) {
    const o = ctx.createOscillator()
    o.frequency.setValueAtTime(120, t)
    o.frequency.exponentialRampToValueAtTime(45, t + 0.15)
    o.connect(env(ctx, out, t, 0.7, 0.005, 0.22))
    o.start(t)
    o.stop(t + 0.25)
    const n = noise(ctx, 0.1)
    n.connect(env(ctx, out, t, 0.25, 0.003, 0.08))
    n.start(t)
  },
  rustle(ctx, out, t) {
    const n = noise(ctx, 0.3)
    const f = ctx.createBiquadFilter()
    f.type = 'highpass'
    f.frequency.value = 3200
    n.connect(f).connect(env(ctx, out, t, 0.12, 0.05, 0.28))
    n.start(t)
  },
  giggle(ctx, out, t) {
    for (let i = 0; i < 4; i++) {
      const o = ctx.createOscillator()
      o.type = 'triangle'
      const at = t + i * 0.11
      o.frequency.setValueAtTime(620 + i * 40, at)
      o.frequency.exponentialRampToValueAtTime(930 + i * 30, at + 0.07)
      o.connect(env(ctx, out, at, 0.12, 0.01, 0.09))
      o.start(at)
      o.stop(at + 0.1)
    }
  },
  drip(ctx, out, t) {
    // "plit-plat": a small bright tick, then a wetter, lower splat just after.
    const tick = (at: number, freq: number, q: number, peak: number, dur: number, ping: number) => {
      const n = noise(ctx, dur + 0.02)
      const f = ctx.createBiquadFilter()
      f.type = 'bandpass'
      f.Q.value = q
      f.frequency.setValueAtTime(freq * 1.5, at)
      f.frequency.exponentialRampToValueAtTime(freq, at + dur)
      n.connect(f).connect(env(ctx, out, at, peak, 0.003, dur))
      n.start(at)
      n.stop(at + dur + 0.02)
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.setValueAtTime(ping, at)
      o.frequency.exponentialRampToValueAtTime(ping * 0.6, at + dur)
      o.connect(env(ctx, out, at, peak * 0.5, 0.002, dur * 0.8))
      o.start(at)
      o.stop(at + dur)
    }
    tick(t, 3200, 5, 0.3, 0.05, 2400) // plit
    tick(t + 0.1, 1100, 2.5, 0.42, 0.11, 520) // plat
  },
  draft(ctx, out, t) {
    // Room tone: a slow, low breath of air that swells and fades.
    const n = noise(ctx, 2.8)
    const f = ctx.createBiquadFilter()
    f.type = 'lowpass'
    f.frequency.setValueAtTime(260, t)
    f.frequency.linearRampToValueAtTime(520, t + 1.3)
    f.frequency.linearRampToValueAtTime(240, t + 2.7)
    n.connect(f).connect(env(ctx, out, t, 0.16, 1.2, 2.7))
    n.start(t)
    n.stop(t + 2.8)
  },
  whisper(ctx, out, t) {
    // A hushed phrase of breathy syllables. Length, pitch and pacing vary each time so it never sounds looped.
    // Two voices a little apart in pitch make it feel like more than one mouth.
    const count = 4 + Math.floor(Math.random() * 4)
    const base = 1800 + Math.random() * 900
    let at = t
    for (let i = 0; i < count; i++) {
      const len = 0.16 + Math.random() * 0.14
      const peak = (0.24 + Math.random() * 0.12) * (i === count - 1 ? 0.6 : 1)
      for (const [shift, level] of [[1, 1], [1.18, 0.6]] as const) {
        const n = noise(ctx, len + 0.05)
        const f = ctx.createBiquadFilter()
        f.type = 'bandpass'
        f.Q.value = 3.5
        f.frequency.setValueAtTime((base + (i % 3) * 380) * shift, at)
        f.frequency.linearRampToValueAtTime((base + 1100 - (i % 2) * 500) * shift, at + len)
        n.connect(f).connect(env(ctx, out, at, peak * level, len * 0.35, len))
        n.start(at)
        n.stop(at + len + 0.05)
      }
      at += len + 0.04 + Math.random() * 0.14
    }
    // A low breath underneath the words.
    const hiss = noise(ctx, at - t + 0.4)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 700
    hiss.connect(lp).connect(env(ctx, out, t, 0.1, 0.4, at - t + 0.3))
    hiss.start(t)
    hiss.stop(at + 0.4)
  },
  footsteps(ctx, out, t) {
    // Four slow, heavy steps that fade as they walk off.
    for (let i = 0; i < 4; i++) {
      const at = t + i * 0.46
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.setValueAtTime(110, at)
      o.frequency.exponentialRampToValueAtTime(48, at + 0.12)
      o.connect(env(ctx, out, at, 0.34 - i * 0.06, 0.006, 0.16))
      o.start(at)
      o.stop(at + 0.18)
      const n = noise(ctx, 0.08)
      const f = ctx.createBiquadFilter()
      f.type = 'lowpass'
      f.frequency.value = 600
      n.connect(f).connect(env(ctx, out, at, 0.16 - i * 0.03, 0.004, 0.06))
      n.start(at)
      n.stop(at + 0.08)
    }
  },
  knock(ctx, out, t) {
    // Three knocks on old wood.
    ;[0, 0.2, 0.4].forEach((d) => {
      const at = t + d
      const o = ctx.createOscillator()
      o.type = 'triangle'
      o.frequency.setValueAtTime(190, at)
      o.frequency.exponentialRampToValueAtTime(90, at + 0.08)
      o.connect(env(ctx, out, at, 0.4, 0.003, 0.12))
      o.start(at)
      o.stop(at + 0.14)
    })
  },
  sting(ctx, out, t) {
    // Jump-scare stab: a minor second, hard on, with a noise crack. Opt-in only.
    ;[466, 494, 233].forEach((hz) => {
      const o = ctx.createOscillator()
      o.type = 'sawtooth'
      o.frequency.value = hz
      const f = ctx.createBiquadFilter()
      f.type = 'lowpass'
      f.frequency.setValueAtTime(3200, t)
      f.frequency.exponentialRampToValueAtTime(500, t + 0.6)
      o.connect(f).connect(env(ctx, out, t, 0.2, 0.004, 0.7))
      o.start(t)
      o.stop(t + 0.75)
    })
    const n = noise(ctx, 0.2)
    n.connect(env(ctx, out, t, 0.3, 0.003, 0.18))
    n.start(t)
    n.stop(t + 0.2)
  },
}
