import { describe, expect, it } from 'vitest'
import { SAMPLES, sampleVolume } from './samples'

describe('sample volume', () => {
  it('whisper has a volume inside [0, 1]', () => {
    expect(sampleVolume('whisper')).toBeGreaterThanOrEqual(0)
    expect(sampleVolume('whisper')).toBeLessThanOrEqual(1)
    expect(SAMPLES.whisper?.volume).toBe(sampleVolume('whisper'))
  })

  it('sounds without a recording play at full volume', () => {
    expect(sampleVolume('creak')).toBe(1)
  })
})
