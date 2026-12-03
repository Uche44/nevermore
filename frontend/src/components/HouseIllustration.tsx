import type { ReactNode } from 'react'

export type HouseId =
  | 'blackwood-manor'
  | 'hollowmere-cottage'
  | 'saint-ember-chapel'
  | 'marrow-point-lighthouse'
  | 'gallows-row-townhouse'

const INK = { stroke: 'var(--void)', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

const ALT: Record<HouseId, string> = {
  'blackwood-manor': 'A crooked gothic manor under a pale moon, one window glowing and a ghost peeking from the chimney.',
  'hollowmere-cottage': 'A cozy mossy-thatched cottage with a smoking chimney and a glowing round window.',
  'saint-ember-chapel': 'A stone chapel with a leaning bell tower, red doors and a glowing rose window.',
  'marrow-point-lighthouse': 'A striped lighthouse on a rock, its lamp sweeping a beam across a foggy sea.',
  'gallows-row-townhouse': 'A tall narrow townhouse with a staircase that has one step too many.',
}

function Sky({ moonX = 235, children }: { moonX?: number; children?: ReactNode }) {
  return (
    <>
      <rect width="300" height="200" fill="var(--void)" />
      <circle cx={moonX} cy="44" r="22" fill="var(--bone)" {...INK} />
      <circle cx={moonX - 7} cy="38" r="4" fill="var(--smoke)" />
      <circle cx={moonX + 6} cy="50" r="3" fill="var(--smoke)" />
      {children}
    </>
  )
}

function Win({ x, y, w = 16, h = 22, lit = false, blink = false }: { x: number; y: number; w?: number; h?: number; lit?: boolean; blink?: boolean }) {
  return <rect x={x} y={y} width={w} height={h} rx="3" fill={lit ? 'var(--candle)' : 'var(--void)'} className={lit && blink ? 'idle-blink' : undefined} {...INK} strokeWidth={3} />
}

function Blackwood() {
  return (
    <>
      <Sky moonX={272}>
        <path d="M0 200V150Q80 120 150 150T300 140V200Z" fill="var(--crypt)" {...INK} />
      </Sky>
      <g className="idle-breathe">
        {/* leaning wings and main body */}
        <path d="M70 160V92l50-14 60 8 54 12v62Z" fill="var(--ash)" {...INK} />
        <path d="M58 94 125 50l62 34 60 14-8 8-52-12-62-8-48 14Z" fill="var(--blood-dry)" {...INK} />
        <path d="M205 50v-22l16 4v26Z" fill="var(--crust)" {...INK} />
        <path d="M100 160v-26h22v26Z" fill="var(--void)" {...INK} />
        <Win x={84} y={104} />
        <Win x={140} y={106} lit blink />
        <Win x={184} y={112} />
        <Win x={226} y={118} w={14} h={18} />
        <path d="M150 160v-22h20v22Z" fill="var(--crust)" {...INK} />
      </g>
      {/* ghost peeks from chimney */}
      <g className="idle-bob">
        <path d="M205 28c0-10 10-14 14-14s14 4 14 14v10l-5-3-4 3-5-3-5 3-5-3Z" fill="var(--bone)" {...INK} strokeWidth={3} />
        <circle cx="214" cy="26" r="2" fill="var(--void)" />
        <circle cx="224" cy="26" r="2" fill="var(--void)" />
      </g>
      {/* bare tree */}
      <path d="M26 168V118m0 20-14-16m14 4 14-14m-14 28-8-10" fill="none" stroke="var(--void)" strokeWidth="6" strokeLinecap="round" />
      <path d="M26 168V118" stroke="var(--ash)" strokeWidth="2.5" />
    </>
  )
}

function Hollowmere() {
  return (
    <>
      <Sky moonX={60}>
        <path d="M0 200V160Q90 130 160 156T300 150V200Z" fill="var(--crypt)" {...INK} />
      </Sky>
      <g className="idle-breathe">
        <path d="M76 160V110q74-12 148 0v50Z" fill="var(--ash)" {...INK} />
        {/* mossy thatch roof */}
        <path d="M62 114Q80 62 150 58t88 56Q150 96 62 114Z" fill="var(--rot)" {...INK} />
        <path d="M92 96q10-14 24-18M170 74q16 4 30 22" fill="none" stroke="var(--ecto)" strokeWidth="3" strokeLinecap="round" />
        <path d="M188 70V40h18v36Z" fill="var(--crust)" {...INK} />
        <circle cx="150" cy="134" r="12" fill="var(--candle)" className="idle-blink" {...INK} strokeWidth={3} />
        <path d="M138 134h24M150 122v24" stroke="var(--void)" strokeWidth="2.5" />
        <path d="M100 160v-24h20v24Z" fill="var(--void)" {...INK} />
        <path d="M188 160v-24h20v24Z" fill="var(--crust)" {...INK} />
      </g>
      {/* smoke curls from chimney */}
      <path className="idle-drift" d="M197 36q-8-10 2-18t-2-14" fill="none" stroke="var(--smoke)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M40 166q4-14 0-24M250 168q-6-12-2-22" fill="none" stroke="var(--rot)" strokeWidth="5" strokeLinecap="round" />
    </>
  )
}

function Chapel() {
  return (
    <>
      <Sky moonX={250}>
        <path d="M0 200V158Q100 140 170 156T300 150V200Z" fill="var(--crypt)" {...INK} />
      </Sky>
      <g className="idle-breathe">
        <path d="M70 162V96h160v66Z" fill="var(--ash)" {...INK} />
        <path d="M60 98 150 52l90 46Z" fill="var(--crust)" {...INK} />
        {/* leaning bell tower */}
        <path d="M200 98V50l12-30 14 30v48Z" fill="var(--ash)" {...INK} transform="rotate(-4 213 98)" />
        <path d="M205 56h16v14h-16Z" fill="var(--void)" {...INK} strokeWidth={3} transform="rotate(-4 213 98)" />
        <circle cx="150" cy="82" r="11" fill="var(--candle)" className="idle-blink" {...INK} strokeWidth={3} />
        <path d="M150 71v22M139 82h22" stroke="var(--void)" strokeWidth="2.5" />
        <path d="M128 162v-34q22-14 44 0v34Z" fill="var(--blood-dry)" {...INK} />
        <path d="M150 130v32" stroke="var(--void)" strokeWidth="3" />
        <path d="M84 150v-26q8-8 16 0v26ZM200 150v-26q8-8 16 0v26Z" fill="var(--void)" {...INK} strokeWidth={3} />
      </g>
      <path d="M40 168v-14M34 160h12M262 170v-12M256 164h12" stroke="var(--smoke)" strokeWidth="4" strokeLinecap="round" />
    </>
  )
}

function Lighthouse() {
  return (
    <>
      <Sky moonX={60}>
        <path d="M0 150Q40 140 80 150T160 150T240 150T300 146V200H0Z" fill="var(--ash)" {...INK} strokeWidth={3} />
        <path d="M80 200V168Q150 150 220 168V200Z" fill="var(--crypt)" {...INK} />
      </Sky>
      {/* sweeping beam, the one lit thing here */}
      <path className="idle-drift" d="M168 66 292 36v40Z" fill="var(--candle)" opacity="0.75" stroke="none" />
      <g className="idle-breathe">
        <path d="M130 170 140 62h40l10 108Z" fill="var(--bone)" {...INK} />
        <path d="M134 128h52l-3 22h-46ZM139 86h42l-2 22h-38Z" fill="var(--blood-dry)" {...INK} strokeWidth={3} />
        <path d="M132 62h56v-8h-56Z" fill="var(--crust)" {...INK} strokeWidth={3} />
        <path d="M138 54V36q22-18 44 0v18Z" fill="var(--candle)" className="idle-blink" {...INK} />
        <path d="M148 170v-18h24v18Z" fill="var(--void)" {...INK} strokeWidth={3} />
        <path d="M134 36 160 14l26 22Z" fill="var(--crust)" {...INK} />
      </g>
      <path d="M96 188q10-6 20 0t20 0M190 190q10-6 20 0t20 0" fill="none" stroke="var(--smoke)" strokeWidth="3" strokeLinecap="round" />
    </>
  )
}

function Townhouse() {
  return (
    <>
      <Sky moonX={250}>
        <path d="M0 200V164h300v36Z" fill="var(--crypt)" {...INK} />
      </Sky>
      {/* neighbors */}
      <path d="M14 164V86h54v78ZM232 164V100h54v64Z" fill="var(--crypt)" {...INK} />
      <g className="idle-breathe">
        <path d="M92 164V56h116v108Z" fill="var(--ash)" {...INK} />
        <path d="M84 60 150 14l66 46Z" fill="var(--blood-dry)" {...INK} />
        <Win x={104} y={74} w={22} h={28} />
        <Win x={174} y={74} w={22} h={28} lit blink />
        <Win x={104} y={116} w={22} h={26} />
        <path d="M168 164v-34h28v34Z" fill="var(--void)" {...INK} />
        {/* staircase with one extra step */}
        <path d="M92 164h-28v-8h-14v-8h-14" fill="none" stroke="var(--void)" strokeWidth="4" />
        <path d="M40 164h52v-8h-14v-8h-14v-8h-14v-8h-10Z" fill="var(--rust)" {...INK} strokeWidth={3} />
      </g>
      <path d="M148 18v-8" stroke="var(--void)" strokeWidth="4" />
    </>
  )
}

const HOUSES: Record<HouseId, () => ReactNode> = {
  'blackwood-manor': Blackwood,
  'hollowmere-cottage': Hollowmere,
  'saint-ember-chapel': Chapel,
  'marrow-point-lighthouse': Lighthouse,
  'gallows-row-townhouse': Townhouse,
}

export function isHouseId(id: string): id is HouseId {
  return id in HOUSES
}

export function HouseIllustration({ id, className = '', decorative = false }: { id: HouseId; className?: string; decorative?: boolean }) {
  const House = HOUSES[id]
  return (
    <svg
      viewBox="0 0 300 200"
      className={`boil ${className}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : ALT[id]}
      aria-hidden={decorative ? true : undefined}
      preserveAspectRatio="xMidYMid slice"
    >
      <House />
    </svg>
  )
}
