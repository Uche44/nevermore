import { useEffect, useId, useRef, useState } from 'react'
import { sound } from '../audio/SoundManager'
import { ghostLook, type GhostLook } from '../lib/ghostLook'
import type { Temperament } from '../lib/schemas'
import { useSettings } from './SettingsContext'
import { useMotionAllowed } from './useMotionAllowed'

interface Props {
  seed: string
  temperament: Temperament
  size?: number
  /** Decorative ghosts are hidden from assistive tech. */
  decorative?: boolean
  name?: string
}

const BODY_PATH: Record<GhostLook['body'], string> = {
  round: 'M50 12C28 12 18 30 18 52v34l9-7 9 7 7-7 7 7 7-7 9 7 9-7 9 7V52C84 30 72 12 50 12Z',
  tall: 'M50 6C32 6 24 22 24 44v44l9-7 8 7 9-7 9 7 8-7 9 7V44C76 22 68 6 50 6Z',
  wavy: 'M50 14C27 14 16 32 16 54c0 14 3 24 3 32 5 4 9 0 13-4s9-4 14 0 9 4 14 0 9-4 14 0 9 4 12 0c0-8 4-18 4-32 0-22-11-40-34-40Z',
}
const MOUTH_PATH: Record<GhostLook['mouth'], string> = {
  o: 'M50 62a4 5 0 1 0 0.1 0Z',
  smile: 'M40 60q10 10 20 0',
  flat: 'M41 63h18',
}
const ANIM: Record<Temperament, string> = {
  hostile: 'idle-jitter',
  lonely: 'idle-drift',
  mischievous: 'idle-bob',
}
const MAX_LOOK = 3

export function Ghost({ seed, temperament, size = 96, decorative = false, name }: Props) {
  const { faint } = useSettings()
  const motion = useMotionAllowed()
  const look = ghostLook(seed, temperament)
  const svgRef = useRef<SVGSVGElement>(null)
  const [look3, setLook3] = useState({ x: 0, y: 0 })
  const titleId = useId()

  useEffect(() => {
    if (!motion) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = svgRef.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        const len = Math.hypot(dx, dy) || 1
        const k = Math.min(1, len / 200)
        setLook3({ x: (dx / len) * MAX_LOOK * k, y: (dy / len) * MAX_LOOK * k })
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [motion])

  const accent = `var(--${look.color})`
  // Hostile ghosts look neutral in Faint of Heart mode.
  const mouth = faint && temperament === 'hostile' ? 'smile' : look.mouth
  const label = `${name ?? 'Ghost'}, ${temperament} spirit`
  const eyeY = look.eyes === 'sleepy' ? 47 : 45
  const eyeR = look.eyes === 'wide' ? 6.5 : 5

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-labelledby={decorative ? undefined : titleId}
      className={`boil ${motion ? ANIM[temperament] : ''}`}
      onPointerEnter={() => temperament === 'mischievous' && sound.play('giggle')}
    >
      {!decorative && <title id={titleId}>{label}</title>}
      <ellipse cx="50" cy="94" rx="26" ry="4" fill="var(--void)" opacity="0.6" />
      <path d={BODY_PATH[look.body]} fill="var(--bone)" stroke="var(--void)" strokeWidth="4" strokeLinejoin="round" />
      {/* cheeks carry temperament color */}
      <ellipse cx="33" cy="56" rx="5" ry="3" fill={accent} />
      <ellipse cx="67" cy="56" rx="5" ry="3" fill={accent} />
      <g transform={`translate(${look3.x} ${look3.y})`}>
        <circle cx="38" cy={eyeY} r={eyeR} fill="var(--void)" />
        <circle cx="62" cy={eyeY} r={eyeR} fill="var(--void)" />
        <circle cx="36.5" cy={eyeY - 2} r="1.8" fill="var(--bone)" />
        <circle cx="60.5" cy={eyeY - 2} r="1.8" fill="var(--bone)" />
        {look.eyes === 'sleepy' && (
          <>
            <path d={`M31 ${eyeY - 5}h14`} stroke="var(--void)" strokeWidth="3" />
            <path d={`M55 ${eyeY - 5}h14`} stroke="var(--void)" strokeWidth="3" />
          </>
        )}
      </g>
      <path d={MOUTH_PATH[mouth]} fill={mouth === 'o' ? 'var(--void)' : 'none'} stroke="var(--void)" strokeWidth="3" strokeLinecap="round" />
      {look.accessory === 'tophat' && (
        <g stroke="var(--void)" strokeWidth="3" strokeLinejoin="round">
          <rect x="34" y="-2" width="32" height="18" rx="2" fill="var(--ash)" />
          <rect x="28" y="14" width="44" height="6" rx="2" fill="var(--ash)" />
          <rect x="34" y="9" width="32" height="4" fill={accent} stroke="none" />
        </g>
      )}
      {look.accessory === 'bow' && (
        <g stroke="var(--void)" strokeWidth="2.5" strokeLinejoin="round" fill={accent}>
          <path d="M50 24 36 16v16Z" />
          <path d="M50 24 64 16v16Z" />
          <circle cx="50" cy="24" r="4" />
        </g>
      )}
      {look.accessory === 'monocle' && (
        <g fill="none" stroke={accent} strokeWidth="3">
          <circle cx="62" cy={eyeY} r="9" />
          <path d={`M68 ${eyeY + 8}q4 10 0 18`} />
        </g>
      )}
      {look.accessory === 'crown' && (
        <path d="M34 20l4-14 8 8 4-12 4 12 8-8 4 14Z" fill={accent} stroke="var(--void)" strokeWidth="3" strokeLinejoin="round" />
      )}
    </svg>
  )
}
