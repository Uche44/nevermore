import { useEffect, useRef } from 'react'
import { planRoomSound, type RoomGhost } from '../lib/roomSounds'
import { sound } from './SoundManager'

/**
 * While `enabled`, schedule ambient sounds for the room: drafts, creaks, and whispers or footsteps from the
 * ghosts that are actually there, panned to where they hover. Every sound still passes the sound policy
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
    const schedule = () => {
      const plan = planRoomSound(latest.current, halfWidth, Math.random)
      timer = window.setTimeout(() => {
        if (!document.hidden) sound.play(plan.name, { pan: plan.pan, gain: plan.gain })
        schedule()
      }, plan.delayMs)
    }
    schedule()
    return () => window.clearTimeout(timer)
  }, [enabled, halfWidth])
}
