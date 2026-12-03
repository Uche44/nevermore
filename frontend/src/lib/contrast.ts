/** WCAG 2.x contrast ratio helpers. Pure, no DOM. */

function channel(v: number): number {
  const c = v / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

export function luminance(hex: string): number {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex)
  if (!m || !m[1]) throw new Error(`Bad hex color: ${hex}`)
  const n = parseInt(m[1], 16)
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255)
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

export const TOKENS = {
  void: '#0a0909',
  crypt: '#151313',
  ash: '#3a3836',
  smoke: '#8a8580',
  bone: '#e6dcc6',
  'blood-dry': '#6e1416',
  crust: '#3f0a0c',
  rust: '#8a3a22',
  'blood-wet': '#b01e23',
  candle: '#c99a3b',
  rot: '#5b6b3a',
  ecto: '#c8d8a0',
} as const

/** Text/background pairs the design system allows for text. Each must reach 4.5:1. */
export const TEXT_PAIRS: ReadonlyArray<readonly [fg: keyof typeof TOKENS, bg: keyof typeof TOKENS]> = [
  ['bone', 'void'],
  ['bone', 'crypt'],
  ['smoke', 'void'],
  ['smoke', 'crypt'],
  ['candle', 'void'],
  ['candle', 'crypt'],
  ['bone', 'blood-dry'],
]

/**
 * Pairs the design system prescribes for text that fall below 4.5:1 (audit finding, palette is the owner's call).
 * Large text (18.66px bold or 24px) only needs 3:1. Keep these off small text until the palette changes.
 */
export const KNOWN_LOW_CONTRAST: ReadonlyArray<readonly [fg: keyof typeof TOKENS, bg: keyof typeof TOKENS]> = [
  ['blood-wet', 'void'],
  ['blood-wet', 'crypt'],
  ['ecto', 'rot'],
  ['bone', 'rot'],
]
