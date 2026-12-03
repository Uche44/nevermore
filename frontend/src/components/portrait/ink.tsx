import type { ReactNode } from 'react'
import { INK, PAPER, type PatternIds, type Tone } from './inkTokens'

/** The hatching patterns, defined once per portrait. Spacing is tuned to stay readable at 80 px wide. */
export function Patterns({ ids }: { ids: PatternIds }) {
  return (
    <>
      <pattern id={ids.hd} width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <line x1="0" y1="0" x2="0" y2="2.6" stroke={INK} strokeWidth="0.85" />
      </pattern>
      <pattern id={ids.hv} width="2.8" height="2.8" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="2.8" stroke={INK} strokeWidth="0.8" />
      </pattern>
      <pattern id={ids.hx} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
        <line x1="0" y1="0" x2="0" y2="3" stroke={INK} strokeWidth="0.9" />
        <line x1="0" y1="0" x2="3" y2="0" stroke={INK} strokeWidth="0.9" />
      </pattern>
      <pattern id={ids.hl} width="4.2" height="4.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)">
        <line x1="0" y1="0" x2="0" y2="1.6" stroke={PAPER} strokeWidth="0.9" opacity="0.7" />
      </pattern>
      <pattern id={ids.bg} width="3.2" height="3.2" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="3.2" stroke={INK} strokeWidth="0.55" opacity="0.5" />
      </pattern>
      <pattern id={ids.ck} width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="2" height="2" fill={INK} />
        <rect x="2" y="2" width="2" height="2" fill={INK} />
      </pattern>
    </>
  )
}

/**
 * A solid shape (hair, a hat, a beard): black with paper highlight strokes for dark hair, bone with ink hairlines for white hair.
 */
export function Mass({ d, tone, ids, w = 1.4 }: { d: string; tone: Tone; ids: PatternIds; w?: number }): ReactNode {
  return (
    <>
      <path d={d} fill={tone === 'dark' ? INK : PAPER} stroke={INK} strokeWidth={w} strokeLinejoin="round" />
      <path d={d} fill={`url(#${tone === 'dark' ? ids.hl : ids.hd})`} stroke="none" />
    </>
  )
}
