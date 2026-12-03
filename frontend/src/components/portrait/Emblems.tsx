import type { ReactNode } from 'react'
import type { PortraitSpec } from '../../lib/portraitSpecs'
import { INK, PAPER } from './inkTokens'

const s = { fill: 'none', stroke: INK, strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Small ink drawings on a 24 x 24 grid. Each is a clue to how the resident ended up here. */
const ICONS: Record<Exclude<PortraitSpec['emblem'], 'none'>, ReactNode> = {
  jar: (
    <>
      <rect x="7.5" y="7" width="9" height="13" rx="2" />
      <path d="M7 4h10v3H7z" />
      <circle cx="12" cy="13.5" r="2.2" />
    </>
  ),
  blocks: (
    <>
      <rect x="4" y="12" width="8" height="8" />
      <rect x="12" y="12" width="8" height="8" />
      <rect x="8" y="4" width="8" height="8" />
    </>
  ),
  duster: (
    <>
      <path d="M12 21V11" />
      <path d="M12 11Q5 6 7 2M12 11Q12 4 12 1M12 11Q19 6 17 2" />
    </>
  ),
  tray: (
    <>
      <ellipse cx="12" cy="17" rx="9" ry="2.4" />
      <path d="M5 16Q12 3 19 16" />
      <circle cx="12" cy="6.4" r="1.4" />
    </>
  ),
  stairs: <path d="M3 20v-4h5v-4h5V8h5V4h3" />,
  bowl: (
    <>
      <path d="M4 12h16q0 7-8 7t-8-7z" />
      <path d="M9 9Q8 7 9 5M14 9Q13 7 14 5" />
    </>
  ),
  pipes: (
    <>
      <path d="M6 20V8M10 20V4M14 20V9M18 20V12" />
      <path d="M4 21h16" />
    </>
  ),
  chandelier: (
    <>
      <path d="M12 2v6M5 13Q12 19 19 13M5 13V9M12 17V12M19 13V9" />
    </>
  ),
  cookie: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M9 10h.01M14 9h.01M12 14h.01M15.5 15h.01M8.5 15h.01" strokeWidth="2.4" />
    </>
  ),
  cheese: (
    <>
      <path d="M3 18L21 18V10L3 6Z" />
      <circle cx="14" cy="14" r="1.6" />
      <circle cx="8" cy="13" r="1.1" />
    </>
  ),
  book: <path d="M3 6Q8 4 12 7Q16 4 21 6V19Q16 17 12 20Q8 17 3 19ZM12 7V20" />,
  note: (
    <>
      <circle cx="8" cy="17" r="3" />
      <path d="M11 17V4M11 4Q17 5 16 10" />
    </>
  ),
  bell: (
    <>
      <path d="M12 4Q6 6 6 14L4 17H20L18 14Q18 6 12 4Z" />
      <circle cx="12" cy="19.6" r="1.4" />
    </>
  ),
  coins: (
    <>
      <ellipse cx="12" cy="17" rx="7" ry="2.5" />
      <ellipse cx="12" cy="12.5" rx="7" ry="2.5" />
      <ellipse cx="12" cy="8" rx="7" ry="2.5" />
    </>
  ),
  cat: (
    <>
      <circle cx="12" cy="14" r="6" />
      <path d="M7 10L7 4L11 8M17 10L17 4L13 8" />
      <path d="M10 14h.01M14 14h.01" strokeWidth="2.4" />
    </>
  ),
  lamp: (
    <>
      <rect x="8" y="9" width="8" height="10" />
      <path d="M7 9L12 4L17 9M3 14h3M18 14h3M5 7l2 2M19 7l-2 2" />
    </>
  ),
  anchor: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v13M8 10h8M5 15Q6 20 12 20Q18 20 19 15" />
    </>
  ),
  rope: <path d="M4 7Q12 3 20 7M4 12Q12 8 20 12M4 17Q12 13 20 17M20 17V21" />,
  ship: (
    <>
      <path d="M3 15H21L18 20H6ZM12 15V3" />
      <path d="M12 4L19 13H12ZM12 6L6 13H12" />
    </>
  ),
  gull: <path d="M2 13Q7 5 12 12Q17 5 22 13" />,
  shell: <path d="M4 19Q12 1 20 19ZM12 19L7 9M12 19V7M12 19L17 9" />,
  fog: <path d="M3 8Q7 5 11 8T19 8M5 13Q9 10 13 13T21 13M3 18Q7 15 11 18T19 18" />,
  radiator: <path d="M4 7h16v11H4ZM8 7v11M12 7v11M16 7v11" />,
  thermo: (
    <>
      <rect x="10" y="3" width="4" height="12" rx="2" />
      <circle cx="12" cy="18" r="3.4" />
      <path d="M16 6h3M16 9h2" />
    </>
  ),
}

/** A round paper stamp with the emblem inside, set over the lower left of the frame like a seal. */
export function Emblem({ kind }: { kind: PortraitSpec['emblem'] }): ReactNode {
  if (kind === 'none') return null
  return (
    <g transform="translate(22 119)">
      <circle r="12.4" fill={PAPER} stroke={INK} strokeWidth="1.8" />
      <circle r="9.8" fill="none" stroke={INK} strokeWidth="0.7" strokeDasharray="1.6 1.4" />
      <g transform="translate(-8.4 -8.4) scale(0.7)" {...s}>
        {ICONS[kind]}
      </g>
    </g>
  )
}
