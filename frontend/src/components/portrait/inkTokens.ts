/** Engraving palette: black ink on bone paper, from the design tokens. */
export const INK = 'var(--void)'
export const PAPER = 'var(--bone)'

export type Tone = 'dark' | 'white'

/** Shared stroke style for contour lines. */
export const line = {
  fill: 'none',
  stroke: INK,
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export interface PatternIds {
  /** Diagonal ink hatching. */
  hd: string
  /** Vertical ink hatching. */
  hv: string
  /** Cross hatching. */
  hx: string
  /** Sparse paper highlights over solid ink. */
  hl: string
  /** Faint background lines. */
  bg: string
  /** Small checks for cloth. */
  ck: string
}
