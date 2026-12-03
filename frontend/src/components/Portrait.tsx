import { useEffect, useId, useRef, useState } from 'react'
import { faceMetrics, facePath } from '../lib/portraitGeometry'
import { expressionFor, portraitSpec } from '../lib/portraitSpecs'
import type { Temperament } from '../lib/schemas'
import { Beard } from './portrait/Beards'
import { Clothes } from './portrait/Collars'
import { Emblem } from './portrait/Emblems'
import { Face, Mouth, type Look } from './portrait/Face'
import { Hair } from './portrait/Hair'
import { Hat } from './portrait/Hats'
import { Patterns } from './portrait/ink'
import { INK, PAPER, line, type PatternIds, type Tone } from './portrait/inkTokens'
import { useSettings } from './SettingsContext'
import { useMotionAllowed } from './useMotionAllowed'

interface Props {
  /** Resident id. Picks the hand-made portrait. */
  id: string
  name: string
  temperament: Temperament
  /** Width in px. The portrait is 6:7. */
  size?: number
  /** Decorative portraits are hidden from assistive tech. */
  decorative?: boolean
}

/** The frame ring wears the temperament color: hostile red, lonely green, mischievous amber. */
const RING: Record<Temperament, string> = {
  hostile: 'var(--blood-wet)',
  lonely: 'var(--rot)',
  mischievous: 'var(--candle)',
}
const MAX_LOOK = 3

/** The bottom of the bust dissolves in engraver's lines: bars of growing height cut out of the cloth. */
const FADE_BARS = Array.from({ length: 9 }, (_, i) => ({ y: 113 + i * 3.1, h: 0.5 + i * 0.4 }))

/**
 * An engraved-style portrait of a resident, drawn in code (no photos, no images). Black ink and hatching on bone paper.
 * The face follows temperament, the frame ring shows it in color, the small stamp is a clue to how they died.
 * Eyes follow the pointer when motion is allowed. In Faint of Heart a hostile resident relaxes into a small smile.
 */
export function Portrait({ id, name, temperament, size = 96, decorative = false }: Props) {
  const { faint } = useSettings()
  const motion = useMotionAllowed()
  const svgRef = useRef<SVGSVGElement>(null)
  const [look, setLook] = useState<Look>({ x: 0, y: 0 })
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')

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
        setLook({ x: (dx / len) * MAX_LOOK * k, y: (dy / len) * MAX_LOOK * k })
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [motion])

  const spec = portraitSpec(id)
  const m = faceMetrics(spec)
  const expr = expressionFor(temperament, faint)
  const tone: Tone = spec.age === 'old' ? 'white' : 'dark'
  const ids: PatternIds = { hd: `${uid}hd`, hv: `${uid}hv`, hx: `${uid}hx`, hl: `${uid}hl`, bg: `${uid}bg`, ck: `${uid}ck` }
  const frameClip = `${uid}frame`
  const faceClip = `${uid}face`
  const fade = `${uid}fade`
  const hidden = spec.hat === 'hood'
  const hair = Hair({ spec, m, tone, ids })
  const hat = Hat({ spec, m, ids })
  const ring = RING[temperament]
  const title = `${name}, ${temperament} resident, engraved portrait`
  const ticks = Array.from({ length: 44 }, (_, i) => (i / 44) * Math.PI * 2)

  return (
    <svg
      ref={svgRef}
      width={size}
      height={(size * 7) / 6}
      viewBox="-2 -2 124 144"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
      className={`boil shrink-0 ${motion ? '' : ''}`}
    >
      {!decorative && <title>{title}</title>}
      <defs>
        <Patterns ids={ids} />
        <clipPath id={frameClip}>
          {spec.square ? <rect x="9" y="9" width="102" height="122" rx="2" /> : <ellipse cx="60" cy="70" rx="54" ry="64" />}
        </clipPath>
        <clipPath id={faceClip}>
          <path d={facePath(m)} />
        </clipPath>
        <mask id={fade} maskUnits="userSpaceOnUse" x="-2" y="-2" width="124" height="144">
          <rect x="-2" y="-2" width="124" height="144" fill="white" />
          {FADE_BARS.map((b) => (
            <rect key={b.y} x="-2" y={b.y} width="124" height={b.h} fill="black" />
          ))}
        </mask>
      </defs>

      {/* the frame: tinted ring outside, ink border, engraved ticks */}
      {spec.square ? (
        <>
          <rect x="2" y="2" width="116" height="136" rx="4" fill="none" stroke={ring} strokeWidth="2.6" />
          <rect x="6" y="6" width="108" height="128" rx="3" fill={PAPER} stroke={INK} strokeWidth="2.2" />
        </>
      ) : (
        <>
          <ellipse cx="60" cy="70" rx="58" ry="68" fill="none" stroke={ring} strokeWidth="2.6" />
          <ellipse cx="60" cy="70" rx="55.5" ry="65.5" fill={PAPER} stroke={INK} strokeWidth="2.2" />
        </>
      )}

      <g clipPath={`url(#${frameClip})`}>
        {/* engraved backdrop: fine lines, with a clear halo behind the head */}
        <rect x="0" y="0" width="120" height="140" fill={PAPER} />
        <rect x="0" y="0" width="120" height="140" fill={`url(#${ids.bg})`} />
        <ellipse cx="60" cy={m.top + 22} rx="36" ry="40" fill={PAPER} />
        {!spec.square &&
          ticks.map((a, i) => (
            <path key={i} d={`M${60 + Math.cos(a) * 49} ${70 + Math.sin(a) * 59}L${60 + Math.cos(a) * 54} ${70 + Math.sin(a) * 64}`} {...line} strokeWidth="0.9" />
          ))}

        {hat.back}
        <g mask={`url(#${fade})`}>
          <Clothes spec={spec} ids={ids} />
        </g>
        {hair.back}
        <Face m={m} spec={spec} expr={expr} look={look} ids={ids} clipId={faceClip} hidden={hidden} />
        <Beard spec={spec} m={m} tone={tone} ids={ids} />
        {!hidden && <Mouth m={m} expr={expr} gap={spec.beard === 'full' || spec.beard === 'walrus'} />}
        {hair.front}
        {hat.front}
        <Eyewear spec={spec} m={m} />
        {spec.earrings && (
          <g fill={PAPER} stroke={INK} strokeWidth="1">
            <circle cx={60 - m.w - 1.4} cy={m.eyeY + 11} r="1.9" />
            <circle cx={60 + m.w + 1.4} cy={m.eyeY + 11} r="1.9" />
          </g>
        )}
      </g>
      <Emblem kind={spec.emblem} />
    </svg>
  )
}

function Eyewear({ spec, m }: { spec: ReturnType<typeof portraitSpec>; m: ReturnType<typeof faceMetrics> }) {
  const lx = 60 - m.eyeDx
  const rx = 60 + m.eyeDx
  switch (spec.eyewear) {
    case 'none':
      return null
    case 'monocle':
      return (
        <g {...line} strokeWidth="1.5">
          <circle cx={rx} cy={m.eyeY} r="6.6" />
          <path d={`M${rx + 4.6} ${m.eyeY + 4.6}Q${rx + 9} ${m.eyeY + 14} ${rx + 4} ${m.eyeY + 28}`} strokeWidth="1" />
        </g>
      )
    case 'spectacles':
      return (
        <g {...line} strokeWidth="1.5">
          <circle cx={lx} cy={m.eyeY} r="6" />
          <circle cx={rx} cy={m.eyeY} r="6" />
          <path d={`M${lx + 6} ${m.eyeY - 0.6}Q60 ${m.eyeY - 3} ${rx - 6} ${m.eyeY - 0.6}M${lx - 6} ${m.eyeY}L${60 - m.w - 1} ${m.eyeY - 1}M${rx + 6} ${m.eyeY}L${60 + m.w + 1} ${m.eyeY - 1}`} strokeWidth="1.1" />
        </g>
      )
    case 'patch':
      return (
        <g>
          <path d={`M${60 - m.w - 1} ${m.eyeY - 9}L${60 + m.w + 1} ${m.eyeY - 1}`} {...line} strokeWidth="1.1" />
          <ellipse cx={rx} cy={m.eyeY} rx="6.2" ry="5" fill={INK} stroke={INK} strokeWidth="1.2" />
        </g>
      )
  }
}
