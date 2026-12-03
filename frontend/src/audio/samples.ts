import type { SoundName } from '../lib/settings'

interface Sample {
  url: string
  /** Loudness of the recording, 0 (silent) to 1 (full). Change this one number to tune it. */
  volume: number
}

/**
 * Recorded sounds that replace a synthesized effect when the file loads. If a file is missing or fails to decode,
 * the synthesized effect in `synth.ts` plays instead. Every file here must be logged in ASSETS.md.
 */
export const SAMPLES: Partial<Record<SoundName, Sample>> = {
  whisper: { url: '/audio/whispers.mp3', volume: 0.6 },
}

/** Volume is kept inside [0, 1] so a typo cannot blow out the speakers. */
export function sampleVolume(name: SoundName): number {
  const v = SAMPLES[name]?.volume ?? 1
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 1
}
