import type { ReactNode } from 'react'
import type { FaceMetrics } from '../../lib/portraitGeometry'
import type { PortraitSpec } from '../../lib/portraitSpecs'
import { Mass } from './ink'
import { line, type PatternIds, type Tone } from './inkTokens'

const r1 = (n: number) => Math.round(n * 10) / 10

/** Beards and mustaches. Mustaches sit on the upper lip, full beards leave a clearing for the mouth. */
export function Beard({ spec, m, tone, ids }: { spec: PortraitSpec; m: FaceMetrics; tone: Tone; ids: PatternIds }): ReactNode {
  const L = 60 - m.w
  const R = 60 + m.w
  const y = m.mouthY
  const stache = (s: number) =>
    `M60 ${y - 3.6}Q${60 + s * 5} ${y - 7} ${60 + s * 11} ${y - 3}Q${60 + s * 6} ${y - 0.4} 60 ${y - 1.6}Z`

  switch (spec.beard) {
    case 'none':
      return null
    case 'pencil':
      return <path d={`M${60 - 9} ${y - 3.2}Q${60 - 4} ${y - 5.8} 60 ${y - 4}Q${60 + 4} ${y - 5.8} ${60 + 9} ${y - 3.2}`} {...line} strokeWidth="2.1" />
    case 'handlebar':
      return (
        <>
          <Mass d={stache(-1)} tone={tone} ids={ids} />
          <Mass d={stache(1)} tone={tone} ids={ids} />
          <path d={`M${60 - 11} ${y - 3}Q${60 - 17} ${y - 1} ${60 - 15} ${y - 7}M${60 + 11} ${y - 3}Q${60 + 17} ${y - 1} ${60 + 15} ${y - 7}`} {...line} strokeWidth="2.2" />
        </>
      )
    case 'walrus':
      return (
        <Mass
          d={`M${60 - 17} ${y + 2}Q${60 - 13} ${y - 9} 60 ${y - 5.5}Q${60 + 13} ${y - 9} ${60 + 17} ${y + 2}Q${60 + 10} ${y + 3.5} 60 ${y - 0.5}Q${60 - 10} ${y + 3.5} ${60 - 17} ${y + 2}Z`}
          tone={tone}
          ids={ids}
        />
      )
    case 'goatee':
      return (
        <>
          <Mass d={`M${60 - 7.5} ${y + 5}Q60 ${m.chin + 11} ${60 + 7.5} ${y + 5}Q60 ${y + 2.6} ${60 - 7.5} ${y + 5}Z`} tone={tone} ids={ids} />
          <Mass d={stache(-1)} tone={tone} ids={ids} />
          <Mass d={stache(1)} tone={tone} ids={ids} />
        </>
      )
    case 'mutton': {
      const chop = (s: number) =>
        `M${60 + s * (m.w - 0.5)} ${m.eyeY - 3}C${60 + s * (m.w - 3)} ${m.eyeY} ${60 + s * (m.w - 8)} ${m.eyeY + 4} ${60 + s * (m.w - 9)} ${y - 5}C${60 + s * (m.w - 13)} ${y - 3} ${60 + s * (m.w - 14)} ${y + 3} ${60 + s * (m.w - 11)} ${y + 6}C${60 + s * (m.w - 5)} ${y + 8} ${60 + s * (m.w - 1)} ${y + 1} ${60 + s * (m.w - 0.5)} ${m.eyeY + 6}Z`
      return (
        <>
          <Mass d={chop(-1)} tone={tone} ids={ids} />
          <Mass d={chop(1)} tone={tone} ids={ids} />
          <Mass d={stache(-1)} tone={tone} ids={ids} />
          <Mass d={stache(1)} tone={tone} ids={ids} />
        </>
      )
    }
    case 'full': {
      const d = `M${r1(L + 0.5)} ${m.eyeY + 2}C${r1(L + 1)} ${y + 4} ${r1(L + 7)} ${m.chin + 13} 60 ${m.chin + 18}C${r1(R - 7)} ${m.chin + 13} ${r1(R - 1)} ${y + 4} ${r1(R - 0.5)} ${m.eyeY + 2}C${r1(R - 5)} ${y - 3} ${60 + 13} ${y - 8} 60 ${y - 6}C${60 - 13} ${y - 8} ${r1(L + 5)} ${y - 3} ${r1(L + 0.5)} ${m.eyeY + 2}Z`
      return <Mass d={d} tone={tone} ids={ids} />
    }
  }
}
