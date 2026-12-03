import type { ReactNode } from 'react'
import type { FaceMetrics } from '../../lib/portraitGeometry'
import type { PortraitSpec } from '../../lib/portraitSpecs'
import { Mass } from './ink'
import { INK, PAPER, line, type PatternIds, type Tone } from './inkTokens'

interface Layers {
  /** Behind the shoulders and face. */
  back: ReactNode
  /** In front of the face. */
  front: ReactNode
}
const NONE: Layers = { back: null, front: null }
const r1 = (n: number) => Math.round(n * 10) / 10

/** The scalp: sits over the top of the head, down the sides to about ear height, with a curved hairline. */
function cap(m: FaceMetrics, e: number, lift: number, sideY: number): string {
  const L = 60 - m.w
  const R = 60 + m.w
  const fy = m.fringeY
  const mid = m.top + (fy - m.top) * 0.3
  return `M${r1(L - e)} ${r1(sideY)}C${r1(L - e - 1)} ${m.top - lift} ${r1(R + e + 1)} ${m.top - lift} ${r1(R + e)} ${r1(sideY)}L${r1(R - 1)} ${r1(fy + 3)}C${r1(60 + m.w * 0.45)} ${r1(mid)} ${r1(60 - m.w * 0.45)} ${r1(mid)} ${r1(L + 1)} ${r1(fy + 3)}Z`
}

/** Points around the top of the head, for curls, spikes and ringlets. */
function arc(m: FaceMetrics, rx: number, ry: number, from: number, to: number, n: number): Array<[number, number, number]> {
  const out: Array<[number, number, number]> = []
  for (let i = 0; i < n; i++) {
    const a = ((from + ((to - from) * i) / Math.max(1, n - 1)) * Math.PI) / 180
    out.push([r1(60 + rx * Math.sin(a)), r1(m.top + 9 - ry * Math.cos(a)), a])
  }
  return out
}

export function Hair({ spec, m, tone, ids }: { spec: PortraitSpec; m: FaceMetrics; tone: Tone; ids: PatternIds }): Layers {
  const L = 60 - m.w
  const R = 60 + m.w
  const fill = tone === 'dark' ? INK : PAPER
  const sideY = m.eyeY - 3

  switch (spec.hair) {
    case 'none':
      return NONE
    case 'short':
      return { back: null, front: <Mass d={cap(m, 1.5, 8, sideY)} tone={tone} ids={ids} /> }
    case 'parted':
      return {
        back: null,
        front: (
          <>
            <Mass d={cap(m, 1.5, 9, sideY - 1)} tone={tone} ids={ids} />
            <path d={`M${r1(60 - m.w * 0.35)} ${m.top + 1}Q${r1(60 - m.w * 0.3)} ${m.top + 8} ${r1(60 - m.w * 0.1)} ${m.fringeY + 2}`} {...line} stroke={tone === 'dark' ? PAPER : INK} strokeWidth="1.2" />
          </>
        ),
      }
    case 'tousled': {
      const spikes = arc(m, m.w + 2, 17, -78, 78, 7)
      return {
        back: null,
        front: (
          <>
            {spikes.map(([x, y, a], i) => (
              <path key={i} d={`M${r1(x - 3.2)} ${r1(y + 2.5)}L${r1(x + Math.sin(a) * 5.5 + (i % 2 ? 1.5 : -1.5))} ${r1(y - 6.5 - (i % 3))}L${r1(x + 3.2)} ${r1(y + 2.5)}Z`} fill={fill} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
            ))}
            <Mass d={cap(m, 2, 8, sideY - 2)} tone={tone} ids={ids} />
          </>
        ),
      }
    }
    case 'curls': {
      const top = arc(m, m.w + 4, 17, -90, 90, 8)
      return {
        back: null,
        front: (
          <>
            <Mass d={cap(m, 3, 11, sideY)} tone={tone} ids={ids} />
            {top.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="4.6" fill={fill} stroke={INK} strokeWidth="1.2" />
            ))}
            {[-1, 1].map((s) => [0, 1, 2].map((k) => <circle key={`${s}${k}`} cx={60 + s * (m.w + 5 + (k % 2))} cy={sideY + 3 + k * 6} r="3.8" fill={fill} stroke={INK} strokeWidth="1.2" />))}
          </>
        ),
      }
    }
    case 'wispy': {
      const side = (s: number) => `M${r1(60 + s * (m.w + 1))} ${r1(m.eyeY - 6)}C${r1(60 + s * (m.w + 10))} ${r1(m.eyeY - 4)} ${r1(60 + s * (m.w + 11))} ${r1(m.eyeY + 22)} ${r1(60 + s * (m.w + 5))} ${r1(m.eyeY + 30)}C${r1(60 + s * (m.w + 3))} ${r1(m.eyeY + 22)} ${r1(60 + s * (m.w + 2))} ${r1(m.eyeY + 8)} ${r1(60 + s * (m.w - 0.5))} ${r1(m.eyeY + 2)}Z`
      return {
        back: (
          <>
            <Mass d={side(-1)} tone={tone} ids={ids} />
            <Mass d={side(1)} tone={tone} ids={ids} />
          </>
        ),
        front: (
          <path d={`M${r1(L + 3)} ${r1(m.fringeY + 1)}Q${r1(L + 8)} ${m.top + 1} 60 ${m.top + 2}Q${r1(R - 8)} ${m.top + 1} ${r1(R - 3)} ${r1(m.fringeY + 1)}`} {...line} strokeWidth="0.9" strokeDasharray="3 2.4" />
        ),
      }
    }
    case 'long': {
      const panel = (s: number) => `M${r1(60 + s * (m.w + 3))} ${r1(m.fringeY)}C${r1(60 + s * (m.w + 13))} ${r1(m.fringeY + 6)} ${r1(60 + s * (m.w + 15))} 100 ${r1(60 + s * (m.w + 11))} 124L${r1(60 + s * (m.w + 7))} 117L${r1(60 + s * (m.w + 3))} 126L${r1(60 + s * (m.w - 1))} 114C${r1(60 + s * (m.w - 1))} 100 ${r1(60 + s * (m.w + 1))} ${r1(m.eyeY + 12)} ${r1(60 + s * (m.w - 1))} ${r1(m.eyeY)}Z`
      return {
        back: (
          <>
            <Mass d={panel(-1)} tone={tone} ids={ids} />
            <Mass d={panel(1)} tone={tone} ids={ids} />
          </>
        ),
        front: (
          <>
            <Mass d={cap(m, 2, 10, sideY + 2)} tone={tone} ids={ids} />
            <path d={`M60 ${m.top - 1}L${r1(60 - 1)} ${m.fringeY + 3}`} {...line} stroke={tone === 'dark' ? PAPER : INK} strokeWidth="1" />
          </>
        ),
      }
    }
    case 'bun':
      return {
        back: null,
        front: (
          <>
            <Mass d={cap(m, 1.5, 8, sideY)} tone={tone} ids={ids} />
            <circle cx="60" cy={m.top - 6} r="7" fill={fill} stroke={INK} strokeWidth="1.4" />
            <path d={`M${56} ${m.top - 8}Q60 ${m.top - 12} 64 ${m.top - 7}Q60 ${m.top - 3} 56 ${m.top - 6}`} {...line} stroke={tone === 'dark' ? PAPER : INK} strokeWidth="1" />
          </>
        ),
      }
    case 'braids': {
      const plait = (s: number) =>
        [0, 1, 2, 3, 4].map((k) => <ellipse key={`${s}${k}`} cx={r1(60 + s * (m.w + 3 + k * 0.6))} cy={m.eyeY + 4 + k * 7.2} rx="3.5" ry="4.4" fill={fill} stroke={INK} strokeWidth="1.2" />)
      return {
        back: null,
        front: (
          <>
            {plait(-1)}
            {plait(1)}
            <Mass d={cap(m, 1.5, 8, sideY - 1)} tone={tone} ids={ids} />
            <path d={`M60 ${m.top - 0.5}L${r1(60 - 1)} ${m.fringeY + 3}`} {...line} stroke={PAPER} strokeWidth="1" />
          </>
        ),
      }
    }
    case 'tonsure': {
      const sideHair = (s: number) => `M${r1(60 + s * (m.w + 1.5))} ${r1(m.eyeY - 1)}C${r1(60 + s * (m.w + 3))} ${r1(m.fringeY + 2)} ${r1(60 + s * (m.w + 1))} ${r1(m.fringeY - 7)} ${r1(60 + s * (m.w - 4))} ${r1(m.fringeY - 10)}L${r1(60 + s * (m.w - 5))} ${r1(m.fringeY - 2)}C${r1(60 + s * (m.w - 2))} ${r1(m.fringeY + 2)} ${r1(60 + s * (m.w - 3))} ${r1(m.eyeY - 7)} ${r1(60 + s * (m.w - 2.4))} ${r1(m.eyeY - 1)}Z`
      return {
        back: null,
        front: (
          <>
            <Mass d={sideHair(-1)} tone={tone} ids={ids} />
            <Mass d={sideHair(1)} tone={tone} ids={ids} />
            {/* a ring of hair around a shining crown */}
            <path d={`M${r1(L - 1)} ${r1(m.fringeY - 8)}Q60 ${m.top - 5.5} ${r1(R + 1)} ${r1(m.fringeY - 8)}L${r1(R - 4)} ${r1(m.fringeY - 3)}Q60 ${m.top + 1.5} ${r1(L + 4)} ${r1(m.fringeY - 3)}Z`} fill={fill} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
            <path d={`M${r1(60 - 6)} ${m.top - 1}q5 -3.4 11 0`} {...line} strokeWidth="1" opacity="0.7" />
          </>
        ),
      }
    }
    case 'updo': {
      const mound = arc(m, m.w * 0.9, 20, -75, 75, 6)
      return {
        back: null,
        front: (
          <>
            <Mass d={cap(m, 3, 12, sideY)} tone={tone} ids={ids} />
            {mound.map(([x, y], i) => (
              <circle key={i} cx={x} cy={r1(y - 5)} r="5.2" fill={fill} stroke={INK} strokeWidth="1.2" />
            ))}
            <circle cx="60" cy={m.top - 14} r="6.4" fill={fill} stroke={INK} strokeWidth="1.2" />
            {[-1, 1].map((s) => <circle key={s} cx={60 + s * (m.w + 4.5)} cy={sideY + 3} r="3.8" fill={fill} stroke={INK} strokeWidth="1.2" />)}
          </>
        ),
      }
    }
    case 'wig': {
      const roll = (s: number) => [0, 1, 2].map((k) => <ellipse key={`${s}${k}`} cx={r1(60 + s * (m.w + 4.5 + (k === 1 ? 1 : 0)))} cy={m.eyeY - 6 + k * 7} rx="4.6" ry="3.6" fill={PAPER} stroke={INK} strokeWidth="1.3" />)
      return {
        back: null,
        front: (
          <>
            <Mass d={cap(m, 3, 12, sideY - 2)} tone="white" ids={ids} />
            {arc(m, m.w + 2, 15, -70, 70, 5).map(([x, y], i) => (
              <circle key={i} cx={x} cy={r1(y - 2)} r="4.4" fill={PAPER} stroke={INK} strokeWidth="1.2" />
            ))}
            {roll(-1)}
            {roll(1)}
          </>
        ),
      }
    }
    case 'balding': {
      const tuft = (s: number) => `M${r1(60 + s * (m.w + 1.8))} ${r1(m.eyeY - 1)}C${r1(60 + s * (m.w + 4))} ${m.fringeY + 4} ${r1(60 + s * (m.w + 1))} ${m.fringeY - 6} ${r1(60 + s * (m.w - 4))} ${m.fringeY - 6}C${r1(60 + s * (m.w - 3))} ${m.fringeY + 2} ${r1(60 + s * (m.w - 2.4))} ${m.eyeY - 7} ${r1(60 + s * (m.w - 2.2))} ${m.eyeY - 1}Z`
      return {
        back: null,
        front: (
          <>
            <Mass d={tuft(-1)} tone={tone} ids={ids} />
            <Mass d={tuft(1)} tone={tone} ids={ids} />
            <path d={`M${r1(60 - 8)} ${m.top + 6}q4 -3 8 -1M${r1(60 - 3)} ${m.top + 3}q5 -2.4 9 0M${r1(60 + 3)} ${m.top + 8}q4 -2.4 7 -0.6`} {...line} strokeWidth="0.9" opacity="0.8" />
          </>
        ),
      }
    }
  }
}
