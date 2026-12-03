import type { ReactNode } from 'react'
import type { FaceMetrics } from '../../lib/portraitGeometry'
import type { PortraitSpec } from '../../lib/portraitSpecs'
import { INK, PAPER, line, type PatternIds } from './inkTokens'

interface Layers {
  back: ReactNode
  front: ReactNode
}
const NONE: Layers = { back: null, front: null }
const r1 = (n: number) => Math.round(n * 10) / 10

export function Hat({ spec, m, ids }: { spec: PortraitSpec; m: FaceMetrics; ids: PatternIds }): Layers {
  const L = 60 - m.w
  const R = 60 + m.w
  const fy = m.fringeY
  const top = m.top

  switch (spec.hat) {
    case 'none':
      return NONE
    case 'bow':
      return {
        back: null,
        front: (
          <g transform={`translate(${r1(60 - m.w * 0.62)} ${top + 3}) rotate(-18)`}>
            <path d="M0 0L-9 -6V6Z" fill={INK} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M0 0L9 -6V6Z" fill={INK} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M-6 -2.4L-2 -0.6M6 -2.4L2 -0.6" {...line} stroke={PAPER} strokeWidth="0.9" />
            <circle r="2.6" fill={INK} stroke={PAPER} strokeWidth="0.8" />
          </g>
        ),
      }
    case 'lacecap': {
      const scallops = Array.from({ length: 9 }, (_, i) => r1(L - 1 + ((m.w * 2 + 2) * i) / 8))
      return {
        back: null,
        front: (
          <>
            <path d={`M${r1(L - 2)} ${fy + 4}C${r1(L - 4)} ${top - 7} ${r1(R + 4)} ${top - 7} ${r1(R + 2)} ${fy + 4}Z`} fill={PAPER} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            {scallops.map((x, i) => (
              <circle key={i} cx={x} cy={fy + 4} r="2.5" fill={PAPER} stroke={INK} strokeWidth="1.1" />
            ))}
            <path d={`M${r1(L + 4)} ${fy}Q60 ${top - 3} ${r1(R - 4)} ${fy}M${r1(L + 8)} ${fy - 6}Q60 ${top - 6} ${r1(R - 8)} ${fy - 6}`} {...line} strokeWidth="0.9" strokeDasharray="1.6 1.8" />
          </>
        ),
      }
    }
    case 'feathered':
      return {
        back: null,
        front: (
          <g transform={`rotate(-7 60 ${top})`}>
            <path d={`M${r1(L - 16)} ${fy - 2}Q60 ${fy + 8} ${r1(R + 16)} ${fy - 2}Q60 ${fy - 9} ${r1(L - 16)} ${fy - 2}Z`} fill={INK} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <path d={`M${r1(L - 2)} ${fy - 4}C${r1(L - 3)} ${top - 14} ${r1(R + 3)} ${top - 14} ${r1(R + 2)} ${fy - 4}Z`} fill={INK} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <path d={`M${r1(L - 2)} ${fy - 6}Q60 ${fy - 1} ${r1(R + 2)} ${fy - 6}`} {...line} stroke={PAPER} strokeWidth="1.6" />
            <path d={`M${r1(R - 4)} ${fy - 6}C${r1(R + 8)} ${top - 24} ${r1(R + 22)} ${top - 20} ${r1(R + 24)} ${top - 8}C${r1(R + 16)} ${top - 14} ${r1(R + 8)} ${top - 10} ${r1(R - 4)} ${fy - 6}Z`} fill={PAPER} stroke={INK} strokeWidth="1.3" />
            <path d={`M${r1(R - 2)} ${fy - 8}C${r1(R + 10)} ${top - 18} ${r1(R + 18)} ${top - 16} ${r1(R + 22)} ${top - 9}M${r1(R + 6)} ${top - 15}l-2 5M${r1(R + 11)} ${top - 17}l-2 6M${r1(R + 16)} ${top - 16}l-2 6`} {...line} strokeWidth="0.9" />
          </g>
        ),
      }
    case 'wimple': {
      const o = 5
      return {
        back: (
          <>
            {/* the starched white coif that frames the face, and a black veil falling behind it */}
            <path d={`M${r1(L - 13)} 126C${r1(L - 15)} 76 ${r1(L - 6)} ${top - 10} 60 ${top - 12}C${r1(R + 6)} ${top - 10} ${r1(R + 15)} 76 ${r1(R + 13)} 126Z`} fill={INK} stroke={INK} strokeWidth="1.4" />
            <path d={`M${r1(L - 13)} 126C${r1(L - 15)} 76 ${r1(L - 6)} ${top - 10} 60 ${top - 12}C${r1(R + 6)} ${top - 10} ${r1(R + 15)} 76 ${r1(R + 13)} 126Z`} fill={`url(#${ids.hl})`} />
            <path d={`M${r1(L - o)} ${m.mid + 6}C${r1(L - o)} ${top - 4} ${r1(R + o)} ${top - 4} ${r1(R + o)} ${m.mid + 6}C${r1(R + o + 1)} ${m.chin + 2} ${r1(R - 6)} ${m.chin + 10} 60 ${m.chin + 11}C${r1(L + 6)} ${m.chin + 10} ${r1(L - o - 1)} ${m.chin + 2} ${r1(L - o)} ${m.mid + 6}Z`} fill={PAPER} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          </>
        ),
        front: (
          <>
            <path d={`M${r1(L - o - 1)} ${fy + 3}C${r1(L - 4)} ${top - 12} ${r1(R + 4)} ${top - 12} ${r1(R + o + 1)} ${fy + 3}C${r1(R - 2)} ${fy - 5} ${r1(L + 2)} ${fy - 5} ${r1(L - o - 1)} ${fy + 3}Z`} fill={INK} stroke={INK} strokeWidth="1.3" />
            <path d={`M${r1(L - o - 1)} ${fy + 3}C${r1(L + 2)} ${fy - 5} ${r1(R - 2)} ${fy - 5} ${r1(R + o + 1)} ${fy + 3}`} {...line} stroke={PAPER} strokeWidth="1" />
          </>
        ),
      }
    }
    case 'skullcap':
      return {
        back: null,
        front: (
          <>
            <path d={`M${r1(L + 1)} ${fy - 1}C${r1(L + 2)} ${top - 8} ${r1(R - 2)} ${top - 8} ${r1(R - 1)} ${fy - 1}Q60 ${fy + 4} ${r1(L + 1)} ${fy - 1}Z`} fill={INK} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
            <path d={`M${r1(L + 5)} ${fy - 4}Q60 ${top - 4} ${r1(R - 5)} ${fy - 4}`} {...line} stroke={PAPER} strokeWidth="0.9" opacity="0.7" />
          </>
        ),
      }
    case 'flatcap':
      return {
        back: null,
        front: (
          <>
            <path d={`M${r1(L - 3)} ${fy + 3}C${r1(L - 5)} ${top - 6} ${r1(R + 5)} ${top - 6} ${r1(R + 3)} ${fy + 3}Q60 ${fy - 2} ${r1(L - 3)} ${fy + 3}Z`} fill={INK} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <path d={`M${r1(L - 3)} ${fy + 3}C${r1(L - 5)} ${top - 6} ${r1(R + 5)} ${top - 6} ${r1(R + 3)} ${fy + 3}Q60 ${fy - 2} ${r1(L - 3)} ${fy + 3}Z`} fill={`url(#${ids.hl})`} />
            <path d={`M${r1(L - 4)} ${fy + 1}Q${r1(L + 8)} ${fy + 6} ${r1(L + 24)} ${fy + 3}L${r1(L + 22)} ${fy - 1}Z`} fill={INK} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
            <circle cx="60" cy={top - 3.4} r="1.8" fill={PAPER} stroke={INK} strokeWidth="1" />
          </>
        ),
      }
    case 'keepercap':
      return {
        back: null,
        front: (
          <>
            <path d={`M${r1(L - 4)} ${fy - 2}L${r1(L - 6)} ${top - 8}Q60 ${top - 17} ${r1(R + 6)} ${top - 8}L${r1(R + 4)} ${fy - 2}Z`} fill={INK} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <path d={`M${r1(L - 4)} ${fy - 3}L${r1(R + 4)} ${fy - 3}`} {...line} stroke={PAPER} strokeWidth="2.6" />
            <circle cx="60" cy={fy - 3} r="3.2" fill={PAPER} stroke={INK} strokeWidth="1.1" />
            <path d={`M${r1(L - 3)} ${fy - 1}Q60 ${fy + 11} ${r1(R + 3)} ${fy - 1}Q60 ${fy + 3} ${r1(L - 3)} ${fy - 1}Z`} fill={INK} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          </>
        ),
      }
    case 'captain':
      return {
        back: null,
        front: (
          <>
            <path d={`M${r1(L - 20)} ${fy - 3}Q${r1(L - 8)} ${top - 21} 60 ${top - 14}Q${r1(R + 8)} ${top - 21} ${r1(R + 20)} ${fy - 3}Q${r1(R + 4)} ${fy - 11} 60 ${fy - 9}Q${r1(L - 4)} ${fy - 11} ${r1(L - 20)} ${fy - 3}Z`} fill={INK} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <path d={`M${r1(L - 16)} ${fy - 5}Q60 ${top - 8} ${r1(R + 16)} ${fy - 5}`} {...line} stroke={PAPER} strokeWidth="1.2" strokeDasharray="2 1.6" />
            <circle cx="60" cy={top - 9} r="3" fill={PAPER} stroke={INK} strokeWidth="1.1" />
            <circle cx="60" cy={top - 9} r="1" fill={INK} />
          </>
        ),
      }
    case 'knitcap':
      return {
        back: null,
        front: (
          <>
            <path d={`M${r1(L - 2)} ${fy + 2}C${r1(L - 4)} ${top - 10} ${r1(R + 4)} ${top - 10} ${r1(R + 2)} ${fy + 2}Z`} fill={INK} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
            {[-12, -6, 0, 6, 12].map((dx) => (
              <path key={dx} d={`M${60 + dx} ${fy - 1}Q${60 + dx * 1.15} ${top - 4} ${60 + dx * 0.8} ${top - 8}`} {...line} stroke={PAPER} strokeWidth="0.9" opacity="0.8" />
            ))}
            <rect x={L - 3} y={fy - 2} width={m.w * 2 + 6} height="7" rx="2.5" fill={PAPER} stroke={INK} strokeWidth="1.3" />
            <rect x={L - 3} y={fy - 2} width={m.w * 2 + 6} height="7" rx="2.5" fill={`url(#${ids.hv})`} />
            <circle cx="60" cy={top - 9.5} r="4.4" fill={PAPER} stroke={INK} strokeWidth="1.3" />
            <circle cx="60" cy={top - 9.5} r="4.4" fill={`url(#${ids.hd})`} />
          </>
        ),
      }
    case 'bonnet':
      return {
        back: (
          <path d={`M${r1(L - 12)} ${m.chin + 2}C${r1(L - 15)} ${top - 4} ${r1(L + 2)} ${top - 16} 60 ${top - 16}C${r1(R - 2)} ${top - 16} ${r1(R + 15)} ${top - 4} ${r1(R + 12)} ${m.chin + 2}Q60 ${m.chin - 10} ${r1(L - 12)} ${m.chin + 2}Z`} fill={PAPER} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        ),
        front: (
          <>
            <path d={`M${r1(L - 8)} ${m.eyeY + 2}C${r1(L - 9)} ${top - 8} ${r1(L + 4)} ${top - 12} 60 ${top - 11}C${r1(R - 4)} ${top - 12} ${r1(R + 9)} ${top - 8} ${r1(R + 8)} ${m.eyeY + 2}C${r1(R + 5)} ${fy - 4} ${r1(R - 6)} ${fy - 7} 60 ${fy - 7}C${r1(L + 6)} ${fy - 7} ${r1(L - 5)} ${fy - 4} ${r1(L - 8)} ${m.eyeY + 2}Z`} fill={PAPER} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
            <path d={`M${r1(L - 4)} ${fy - 3}Q60 ${fy - 9} ${r1(R + 4)} ${fy - 3}M${r1(L - 4)} ${top}Q60 ${top - 8} ${r1(R + 4)} ${top}`} {...line} strokeWidth="0.9" strokeDasharray="1.8 1.6" />
            <path d={`M${r1(L - 7)} ${m.eyeY + 2}L${r1(L - 1)} ${m.chin + 3}M${r1(R + 7)} ${m.eyeY + 2}L${r1(R + 1)} ${m.chin + 3}`} {...line} strokeWidth="1.8" />
            <path d={`M60 ${m.chin + 7}L${r1(60 - 8)} ${m.chin + 3}L${r1(60 - 6)} ${m.chin + 11}ZM60 ${m.chin + 7}L${r1(60 + 8)} ${m.chin + 3}L${r1(60 + 6)} ${m.chin + 11}Z`} fill={INK} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
          </>
        ),
      }
    case 'sou':
      return {
        back: (
          <path d={`M${r1(L - 5)} ${m.eyeY}C${r1(L - 15)} ${m.eyeY + 10} ${r1(L - 20)} 108 ${r1(L - 20)} 114L${r1(R + 20)} 114C${r1(R + 20)} 108 ${r1(R + 15)} ${m.eyeY + 10} ${r1(R + 5)} ${m.eyeY}Z`} fill={INK} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        ),
        front: (
          <>
            <path d={`M${r1(L - 4)} ${fy + 4}C${r1(L - 6)} ${top - 10} ${r1(R + 6)} ${top - 10} ${r1(R + 4)} ${fy + 4}Q60 ${fy - 2} ${r1(L - 4)} ${fy + 4}Z`} fill={INK} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <path d={`M${r1(L - 10)} ${fy + 3}Q60 ${fy + 12} ${r1(R + 10)} ${fy + 3}Q60 ${fy - 1} ${r1(L - 10)} ${fy + 3}Z`} fill={INK} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <path d={`M${r1(L - 6)} ${fy + 3}Q60 ${fy + 9} ${r1(R + 6)} ${fy + 3}`} {...line} stroke={PAPER} strokeWidth="0.9" opacity="0.7" />
            <path d={`M${r1(L - 2)} ${m.eyeY + 2}L${r1(L + 4)} ${m.chin - 2}M${r1(R + 2)} ${m.eyeY + 2}L${r1(R - 4)} ${m.chin - 2}`} {...line} strokeWidth="1.2" />
          </>
        ),
      }
    case 'hood':
      return {
        back: (
          <>
            <path d={`M${r1(L - 22)} 140C${r1(L - 24)} 70 ${r1(L - 6)} ${top - 18} 60 ${top - 20}C${r1(R + 6)} ${top - 18} ${r1(R + 24)} 70 ${r1(R + 22)} 140Z`} fill={INK} stroke={INK} strokeWidth="1.5" />
            <path d={`M${r1(L - 22)} 140C${r1(L - 24)} 70 ${r1(L - 6)} ${top - 18} 60 ${top - 20}C${r1(R + 6)} ${top - 18} ${r1(R + 24)} 70 ${r1(R + 22)} 140Z`} fill={`url(#${ids.hl})`} />
          </>
        ),
        front: (
          <path d={`M${r1(L - 7)} ${m.mid + 10}C${r1(L - 9)} ${top - 4} ${r1(L + 2)} ${top - 7} 60 ${top - 7}C${r1(R - 2)} ${top - 7} ${r1(R + 9)} ${top - 4} ${r1(R + 7)} ${m.mid + 10}`} {...line} stroke={PAPER} strokeWidth="1" opacity="0.6" />
        ),
      }
  }
}

