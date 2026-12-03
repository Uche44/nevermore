import { useEffect, useRef } from 'react'
import { planEntryWhisper, planRoomSound, type RoomGhost } from '../lib/roomSounds'
import { sound } from './SoundManager'

/**
 * While `enabled`, the room whispers: one soon after entry, then a steady murmur mixed with drafts and creaks,
 * plus footsteps and knocks from the ghosts that are actually there, panned to where they hover. Every sound still passes the sound policy
 * (unlock, mute, Faint of Heart, reduced motion) inside `sound.play`.
 */
export function useRoomSounds(enabled: boolean, ghosts: readonly RoomGhost[], halfWidth: number): void {
  const latest = useRef(ghosts)
  useEffect(() => {
    latest.current = ghosts
  }, [ghosts])

  useEffect(() => {
    if (!enabled) return
    let timer = 0
    const hear = (plan: ReturnType<typeof planRoomSound>, next: () => void) => {
      timer = window.setTimeout(() => {
        if (!document.hidden) sound.play(plan.name, { pan: plan.pan, gain: plan.gain })
        next()
      }, plan.delayMs)
    }
    const schedule = () => {
      const plan = planRoomSound(latest.current, halfWidth, Math.random)
      hear(plan, schedule)
    }
    hear(planEntryWhisper(latest.current, halfWidth, Math.random), schedule)
    return () => window.clearTimeout(timer)
  }, [enabled, halfWidth])
}
