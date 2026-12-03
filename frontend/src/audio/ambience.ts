/** Ambient hum, synthesized: low drone, slow tremolo and a breath of filtered wind. No audio files. */
export interface Ambience {
  gain: GainNode
  stop: () => void
}

export function startAmbience(ctx: AudioContext, out: AudioNode): Ambience {
  const gain = ctx.createGain()
  gain.gain.value = 0
  gain.connect(out)

  const drone = ctx.createGain()
  drone.gain.value = 0.5
  drone.connect(gain)

  const oscs: OscillatorNode[] = []
  for (const [type, freq, level] of [
    ['triangle', 55, 0.5],
    ['sine', 82.6, 0.35],
    ['sine', 110.4, 0.2],
  ] as const) {
    const o = ctx.createOscillator()
    o.type = type
    o.frequency.value = freq
    const g = ctx.createGain()
    g.gain.value = level
    o.connect(g).connect(drone)
    o.start()
    oscs.push(o)
  }

  // slow tremolo on the drone
  const lfo = ctx.createOscillator()
  lfo.frequency.value = 0.07
  const lfoDepth = ctx.createGain()
  lfoDepth.gain.value = 0.18
  lfo.connect(lfoDepth).connect(drone.gain)
  lfo.start()
  oscs.push(lfo)

  // wind
  const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const wind = ctx.createBufferSource()
  wind.buffer = buf
  wind.loop = true
  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 380
  const windGain = ctx.createGain()
  windGain.gain.value = 0.12
  const windLfo = ctx.createOscillator()
  windLfo.frequency.value = 0.11
  const windDepth = ctx.createGain()
  windDepth.gain.value = 0.08
  windLfo.connect(windDepth).connect(windGain.gain)
  windLfo.start()
  oscs.push(windLfo)
  wind.connect(lp).connect(windGain).connect(gain)
  wind.start()

  return {
    gain,
    stop: () => {
      oscs.forEach((o) => o.stop())
      wind.stop()
    },
  }
}
