import type { SoundName } from '../lib/settings'

/**
 * Recorded sounds that replace a synthesized effect when the file loads. If a file is missing or fails to decode,
 * the synthesized effect in `synth.ts` plays instead. Every file here must be logged in ASSETS.md.
 */
export const SAMPLE_URLS: Partial<Record<SoundName, string>> = {
  whisper: '/audio/whispers.mp3',
}
