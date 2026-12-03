import type { PortraitSpec } from './portraitSpecs'

/** Where the parts of a face sit, in the 120 x 140 portrait box. Pure numbers, so every part (hair, hats, beards) lines up. */
export interface FaceMetrics {
  /** Half width at the cheeks. */
  w: number
  top: number
  chin: number
  /** Half width of the jaw near the chin. */
  jaw: number
  /** Widest point of the head. */
  mid: number
  eyeY: number
  eyeDx: number
  eyeRx: number
  eyeRy: number
  noseY: number
  mouthY: number
  /** Where the hairline sits. */
  fringeY: number
}

const BASE: Record<PortraitSpec['face'], { w: number; top: number; chin: number; jaw: number }> = {
  oval: { w: 19, top: 43, chin: 93, jaw: 0.5 },
  long: { w: 17, top: 40, chin: 97, jaw: 0.5 },
  round: { w: 22, top: 46, chin: 92, jaw: 0.72 },
  square: { w: 21, top: 44, chin: 92, jaw: 0.86 },
  gaunt: { w: 16.5, top: 42, chin: 96, jaw: 0.4 },
}

export function faceMetrics(spec: Pick<PortraitSpec, 'face' | 'age'>): FaceMetrics {
  const b = BASE[spec.face]
  const child = spec.age === 'child'
  // Children get a shorter, rounder head with the features set lower and eyes bigger.
  const top = child ? b.top + 6 : b.top
  const chin = child ? Math.min(b.chin, 91) : b.chin
  const w = child ? Math.max(b.w, 21) : b.w
  const h = chin - top
  const eyeY = top + h * (child ? 0.56 : 0.46)
  return {
    w,
    top,
    chin,
    jaw: w * (child ? 0.8 : b.jaw),
    mid: top + h * 0.45,
    eyeY,
    eyeDx: w * (child ? 0.5 : 0.46),
    eyeRx: child ? 4.6 : 3.9,
    eyeRy: child ? 3.9 : 2.7,
    noseY: top + h * (child ? 0.7 : 0.66),
    mouthY: top + h * (child ? 0.84 : 0.8),
    fringeY: top + h * (child ? 0.3 : 0.26),
  }
}

/** The face outline as an SVG path. */
export function facePath(m: FaceMetrics): string {
  const { w, top, chin, jaw, mid } = m
  const c = (x: number) => Math.round(x * 10) / 10
  const r = 60 + w
  const l = 60 - w
  return [
    `M60 ${top}`,
    `C${c(60 + w * 0.8)} ${top} ${c(r)} ${c(top + (mid - top) * 0.45)} ${c(r)} ${c(mid)}`,
    `C${c(r)} ${c(mid + (chin - mid) * 0.6)} ${c(60 + jaw)} ${chin - 2} 60 ${chin}`,
    `C${c(60 - jaw)} ${chin - 2} ${c(l)} ${c(mid + (chin - mid) * 0.6)} ${c(l)} ${c(mid)}`,
    `C${c(l)} ${c(top + (mid - top) * 0.45)} ${c(60 - w * 0.8)} ${top} 60 ${top}Z`,
  ].join('')
}

/** The bust path. Children are narrower in the shoulder. */
export function bustPath(child: boolean): string {
  return child
    ? 'M22 140C23 118 40 106 60 106C80 106 97 118 98 140Z'
    : 'M8 140C10 114 34 101 60 101C86 101 110 114 112 140Z'
}

