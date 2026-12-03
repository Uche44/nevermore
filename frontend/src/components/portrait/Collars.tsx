import type { ReactNode } from 'react'
import { bustPath } from '../../lib/portraitGeometry'
import type { PortraitSpec } from '../../lib/portraitSpecs'
import { INK, PAPER, line, type PatternIds } from './inkTokens'

const paper = { fill: PAPER, stroke: INK, strokeWidth: 1.3, strokeLinejoin: 'round' } as const
const ink = { fill: INK, stroke: INK, strokeWidth: 1.3, strokeLinejoin: 'round' } as const

/** Clothing: the bust in dark cloth with highlights, then a collar or garment on top. Faded out at the bottom by a mask. */
export function Clothes({ spec, ids }: { spec: PortraitSpec; ids: PatternIds }): ReactNode {
  const bust = bustPath(spec.age === 'child')
  return (
    <>
      <path d={bust} fill={INK} stroke={INK} strokeWidth="1.5" />
      <path d={bust} fill={`url(#${ids.hl})`} />
      <Collar kind={spec.collar} ids={ids} />
    </>
  )
}

function Collar({ kind, ids }: { kind: PortraitSpec['collar']; ids: PatternIds }): ReactNode {
  switch (kind) {
    case 'cravat':
      return (
        <>
          <path d="M51 96L58 101L56 111L45 106Z" {...paper} />
          <path d="M69 96L62 101L64 111L75 106Z" {...paper} />
          <path d="M45 106L52 140M75 106L68 140" {...line} stroke={PAPER} strokeWidth="1" opacity="0.7" />
          <path d="M55 107Q60 104 65 107L63 130L60 134L57 130Z" {...paper} />
          <path d="M55 107Q60 104 65 107L63 130L60 134L57 130Z" fill={`url(#${ids.hd})`} />
          <ellipse cx="60" cy="108" rx="4.2" ry="3" {...paper} />
          <circle cx="60" cy="116" r="1.5" fill={INK} />
        </>
      )
    case 'peterpan':
      return (
        <>
          <path d="M42 108Q60 99 78 108Q82 118 68 121Q60 124 52 121Q38 118 42 108Z" {...paper} />
          <path d="M45 111Q60 104 75 111" {...line} strokeWidth="0.9" strokeDasharray="1.6 1.6" />
          <path d="M60 119L54 124L55 117ZM60 119L66 124L65 117Z" {...ink} />
        </>
      )
    case 'highneck':
      return (
        <>
          <path d="M49 94L71 94L74 108L46 108Z" fill={INK} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M49 96Q60 99 71 96" {...line} stroke={PAPER} strokeWidth="1.4" strokeDasharray="1.6 1.4" />
          <circle cx="60" cy="112" r="4.4" {...paper} />
          <path d="M58.6 111.2a1.7 1.7 0 1 1 2.8 0.2l-0.6 2.2h-1.6Z" fill={INK} />
        </>
      )
    case 'bowtie':
      return (
        <>
          <path d="M50 100L60 128L70 100L66 98L60 108L54 98Z" {...paper} />
          <path d="M60 108L60 140M55 112L58 140M65 112L62 140" {...line} strokeWidth="0.7" opacity="0.6" />
          <path d="M52 99L47 104L45 120M68 99L73 104L75 120" {...line} stroke={PAPER} strokeWidth="1.2" />
          <path d="M60 104L51 99V109ZM60 104L69 99V109Z" {...ink} />
          <circle cx="60" cy="104" r="2.2" {...ink} stroke={PAPER} strokeWidth="0.8" />
        </>
      )
    case 'lace':
      return (
        <>
          <path d="M26 118Q60 98 94 118L98 128Q60 110 22 128Z" {...paper} />
          {Array.from({ length: 11 }, (_, i) => (
            <circle key={i} cx={26 + i * 6.8} cy={122 + Math.sin(((i / 10) * Math.PI) * 1) * -8 + 8 - 8} r="2.6" {...paper} />
          ))}
          <path d="M32 122Q60 106 88 122" {...line} strokeWidth="0.9" strokeDasharray="1.4 1.6" />
          {[-9, -5, 0, 5, 9].map((dx) => (
            <circle key={dx} cx={60 + dx} cy={109 + Math.abs(dx) * 0.55} r="1.2" fill={PAPER} stroke={INK} strokeWidth="0.7" />
          ))}
        </>
      )
    case 'open':
      return (
        <>
          <path d="M44 104L60 128L76 104L70 98L60 112L50 98Z" {...paper} />
          <path d="M44 104L60 128L76 104" {...line} strokeWidth="1.4" />
          <path d="M50 98L45 106L52 108ZM70 98L75 106L68 108Z" {...paper} />
          <path d="M58 113L62 113L64 134L60 139L56 134Z" {...ink} />
        </>
      )
    case 'cowl':
      return (
        <>
          <path d="M30 116Q38 96 60 100Q82 96 90 116L94 140H26Z" fill={INK} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M30 116Q38 96 60 100Q82 96 90 116" fill={`url(#${ids.hl})`} />
          <path d="M40 112Q44 124 38 140M80 112Q76 124 82 140M60 104Q58 122 60 140" {...line} stroke={PAPER} strokeWidth="1.1" opacity="0.7" />
          <path d="M44 108Q60 118 76 108" {...line} stroke={PAPER} strokeWidth="1.2" />
        </>
      )
    case 'habit':
      return (
        <>
          <path d="M44 104Q60 112 76 104L80 134Q60 140 40 134Z" {...paper} />
          <path d="M44 104Q60 112 76 104L80 134Q60 140 40 134Z" fill={`url(#${ids.hv})`} opacity="0.35" />
          <path d="M60 114V130M55 119H65" {...line} strokeWidth="1.6" />
        </>
      )
    case 'wrap':
      return (
        <>
          <path d="M18 140Q20 114 46 106Q60 114 74 106Q100 114 102 140Z" fill={PAPER} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M18 140Q20 114 46 106Q60 114 74 106Q100 114 102 140Z" fill={`url(#${ids.hx})`} />
          <path d="M46 106Q52 124 44 140M74 106Q68 124 76 140" {...line} strokeWidth="1.1" />
          <path d="M22 138l-1 3M28 138l-1 3M34 138l-1 3M92 138l1 3M98 138l1 3M86 138l1 3" {...line} strokeWidth="1" />
          <circle cx="60" cy="112" r="3.4" {...paper} />
        </>
      )
    case 'surplice':
      return (
        <>
          <path d="M14 140Q18 114 44 104L60 120L76 104Q102 114 106 140Z" {...paper} />
          <path d="M26 140Q30 124 40 114M94 140Q90 124 80 114M50 124L48 140M70 124L72 140" {...line} strokeWidth="0.9" opacity="0.7" />
          <rect x="51" y="98" width="18" height="10" rx="1.5" {...ink} />
          <rect x="57.5" y="100" width="5" height="6" fill={PAPER} />
          <path d="M55 118L52 140H59L60 120ZM65 118L68 140H61L60 120Z" {...ink} />
        </>
      )
    case 'coat':
      return (
        <>
          <path d="M52 98L60 104L68 98L74 106L60 134L46 106Z" {...paper} />
          <path d="M44 104L58 138L38 140ZM76 104L62 138L82 140Z" fill={INK} stroke={PAPER} strokeWidth="1.2" strokeLinejoin="round" />
          {[116, 126, 136].map((y) => (
            <g key={y}>
              <circle cx="52" cy={y} r="1.5" fill={PAPER} />
              <circle cx="68" cy={y} r="1.5" fill={PAPER} />
            </g>
          ))}
          <path d="M18 120l12 -2M102 120l-12 -2" {...line} stroke={PAPER} strokeWidth="2.4" />
        </>
      )
    case 'sailor':
      return (
        <>
          <path d="M34 112Q60 96 86 112L96 136Q60 128 24 136Z" {...paper} />
          <path d="M31 120Q60 106 89 120M28 127Q60 114 92 127" {...line} strokeWidth="1.4" />
          <path d="M54 110L60 134L66 110Q60 106 54 110Z" {...ink} />
          <circle cx="60" cy="112" r="2.4" {...ink} stroke={PAPER} strokeWidth="0.8" />
        </>
      )
    case 'cloak':
      return (
        <>
          <path d="M16 140Q18 112 46 102Q60 108 74 102Q102 112 104 140Z" fill={INK} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M16 140Q18 112 46 102Q60 108 74 102Q102 112 104 140Z" fill={`url(#${ids.hl})`} />
          <path d="M30 140Q34 122 46 110M90 140Q86 122 74 110M60 112V140" {...line} stroke={PAPER} strokeWidth="1" opacity="0.6" />
          <path d="M48 108Q60 116 72 108" {...line} stroke={PAPER} strokeWidth="1.5" />
          <circle cx="60" cy="114" r="3" {...paper} />
        </>
      )
    case 'jabot':
      return (
        <>
          <path d="M44 102Q60 112 76 102L74 120L60 136L46 120Z" {...paper} />
          {[110, 118, 126].map((y, i) => (
            <path key={y} d={`M${52 - i} ${y}Q56 ${y + 4} 60 ${y}Q64 ${y + 4} ${68 + i} ${y}`} {...line} strokeWidth="1" />
          ))}
          <path d="M44 102L36 140M76 102L84 140" {...line} stroke={PAPER} strokeWidth="1.2" />
          <circle cx="60" cy="106" r="2" {...ink} />
        </>
      )
    case 'napkin':
      return (
        <>
          <path d="M44 104Q60 112 76 104L72 132Q60 136 48 132Z" {...paper} />
          <path d="M44 104Q60 112 76 104L72 132Q60 136 48 132Z" fill={`url(#${ids.ck})`} opacity="0.55" />
          <path d="M50 102L60 108L70 102" {...line} strokeWidth="1.4" />
        </>
      )
  }
}
