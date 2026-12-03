import { useSyncExternalStore } from 'react'
import type { SoundName } from '../lib/settings'
import { sound } from './SoundManager'

export function useSoundUnlocked(): boolean {
  return useSyncExternalStore(sound.subscribe, sound.getSnapshot)
}

export const play = (name: SoundName) => () => sound.play(name)
