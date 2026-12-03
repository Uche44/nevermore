import { facePath, type FaceMetrics } from '../../lib/portraitGeometry'
import type { Expression, PortraitSpec } from '../../lib/portraitSpecs'
import { INK, PAPER, line, type PatternIds } from './inkTokens'

export interface Look {
  x: number
  y: number
}

/** Neck, ears, face, shading, eyes, brows and nose. The mouth is drawn separately so a beard can sit under it. */
export function Face({ m, spec, expr, look, ids, clipId, hidden }: { m: FaceMetrics; spec: PortraitSpec; expr: Expression; look: Look; ids: PatternIds; clipId: string; hidden: boolean }) {
  const { w, top, chin, eyeY, eyeDx, eyeRx, noseY } = m
  const old = spec.age === 'old'
  const child = spec.age === 'child'
  const gaunt = spec.face === 'gaunt'
  const lidK = { narrow: 0.62, sleepy: 0.7, wide: 1.3, normal: 1 }[expr.lids]
  const ry = m.eyeRy * lidK
  const earY = eyeY + 4

  return (
    <g>
      {/* neck, with the shadow under the chin */}
      <path d={`M${60 - 6.6} ${chin - 10}Q${60 - 6.6} ${chin + 2} ${60 - 8.4} 112H${60 + 8.4}Q${60 + 6.6} ${chin + 2} ${60 + 6.6} ${chin - 10}Z`} fill={PAPER} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d={`M${60 - 7} ${chin - 4}Q60 ${chin + 9} ${60 + 7} ${chin - 4}V108H${60 - 7}Z`} fill={`url(#${ids.hv})`} />
      {/* ears */}
      <g fill={PAPER} stroke={INK} strokeWidth="1.3">
        <ellipse cx={60 - w - 1.2} cy={earY} rx="3" ry="5" />
        <ellipse cx={60 + w + 1.2} cy={earY} rx="3" ry="5" />
      </g>
      {/* the face */}
      <path d={facePath(m)} fill={hidden ? INK : PAPER} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {!hidden && (
        <g clipPath={`url(#${clipId})`}>
          {/* light comes from the left: the right side is hatched, the left cheek gets a few lines */}
          <rect x={60 + w * 0.34} y={top} width={w} height={chin - top + 4} fill={`url(#${ids.hd})`} opacity="0.75" />
          <rect x={60 - w - 2} y={eyeY + 6} width={w * 0.34} height={chin - eyeY} fill={`url(#${ids.hv})`} opacity="0.4" />
          <rect x={60 - w} y={chin - 6} width={w * 2} height={10} fill={`url(#${ids.hv})`} opacity="0.7" />
          {gaunt && (
            <>
              <path d={`M${60 - w * 0.75} ${eyeY + 8}Q${60 - w * 0.5} ${noseY} ${60 - w * 0.3} ${noseY + 6}`} {...line} strokeWidth="1" />
              <path d={`M${60 + w * 0.75} ${eyeY + 8}Q${60 + w * 0.5} ${noseY} ${60 + w * 0.3} ${noseY + 6}`} {...line} strokeWidth="1" />
            </>
          )}
        </g>
      )}

      {/* eyes and brows */}
      {[-1, 1].map((sx) => {
        const ex = 60 + sx * eyeDx
        const inner = ex - sx * 4.4
        const outer = ex + sx * 5.2
        const by = eyeY - ry - 3.2
        const raised = expr.brows === 'arched' && sx === 1 ? 2.4 : 0
        const brow = {
          furrowed: `M${inner} ${by + 2.6}Q${ex} ${by - 0.6} ${outer} ${by - 1.8}`,
          worried: `M${inner} ${by - 2.6}Q${ex} ${by - 1} ${outer} ${by + 1.4}`,
          arched: `M${inner} ${by + 0.4 - raised}Q${ex} ${by - 3.4 - raised} ${outer} ${by + 0.4 - raised}`,
          soft: `M${inner} ${by}Q${ex} ${by - 2} ${outer} ${by + 0.6}`,
        }[expr.brows]
        return (
          <g key={sx}>
            <path d={brow} {...line} stroke={hidden ? PAPER : INK} strokeWidth={expr.brows === 'furrowed' ? 2.6 : 1.9} />
            <ellipse cx={ex} cy={eyeY} rx={eyeRx} ry={ry} fill={PAPER} stroke={hidden ? PAPER : INK} strokeWidth="1.3" />
            <circle cx={ex + look.x * 0.5} cy={eyeY + look.y * 0.5 + (expr.lids === 'sleepy' ? 0.5 : 0)} r={Math.min(ry, eyeRx) * 0.78} fill={INK} />
            <circle cx={ex + look.x * 0.5 - 0.8} cy={eyeY + look.y * 0.5 - 0.9} r="0.75" fill={PAPER} />
            {/* heavy upper lid, and a drooping one when sleepy */}
            <path d={`M${ex - eyeRx - 0.6} ${eyeY - 0.2}Q${ex} ${eyeY - ry * (expr.lids === 'sleepy' ? 0.2 : 1.7)} ${ex + eyeRx + 0.6} ${eyeY - 0.2}`} {...line} stroke={hidden ? PAPER : INK} strokeWidth="1.9" />
            {!hidden && (child ? null : <path d={`M${ex - eyeRx} ${eyeY + ry + 1.6}Q${ex} ${eyeY + ry + 3} ${ex + eyeRx} ${eyeY + ry + 1.6}`} {...line} strokeWidth="0.9" opacity="0.7" />)}
            {old && !hidden && <path d={`M${ex + sx * (eyeRx + 1.5)} ${eyeY - 1}l${sx * 3} -1.5M${ex + sx * (eyeRx + 1.5)} ${eyeY + 1}l${sx * 3.2} 0.4M${ex + sx * (eyeRx + 1.5)} ${eyeY + 2.6}l${sx * 2.6} 2`} {...line} strokeWidth="0.8" />}
          </g>
        )
      })}

      {/* nose */}
      {!hidden && (
        <g>
          <path d={`M${60 - 0.8} ${eyeY + 1.5}L${60 - 2.2} ${noseY - 1.5}Q60 ${noseY + 2.6} ${60 + 3.4} ${noseY - 0.6}`} {...line} strokeWidth="1.5" />
          <path d={`M${60 + 3.6} ${eyeY + 3}Q${60 + 5} ${noseY - 4} ${60 + 4.2} ${noseY}`} {...line} strokeWidth="0.9" opacity="0.8" />
        </g>
      )}
      {old && !hidden && (
        <>
          <path d={`M${60 - w * 0.5} ${top + (eyeY - top) * 0.45}q${w * 0.5} -2.4 ${w} 0M${60 - w * 0.4} ${top + (eyeY - top) * 0.7}q${w * 0.4} -2 ${w * 0.8} 0`} {...line} strokeWidth="0.8" opacity="0.75" />
          <path d={`M${60 - 9} ${noseY + 1}Q${60 - 10.5} ${m.mouthY - 3} ${60 - 8} ${m.mouthY}M${60 + 9} ${noseY + 1}Q${60 + 10.5} ${m.mouthY - 3} ${60 + 8} ${m.mouthY}`} {...line} strokeWidth="0.9" opacity="0.8" />
        </>
      )}
    </g>
  )
}

/** The mouth. With a full beard it sits in a small clearing. */
export function Mouth({ m, expr, gap }: { m: FaceMetrics; expr: Expression; gap: boolean }) {
  const y = m.mouthY
  const d = {
    frown: `M52.5 ${y + 2}Q60 ${y - 3.2} 67.5 ${y + 2}`,
    small: `M54.5 ${y + 1.6}Q60 ${y - 1.4} 65.5 ${y + 1.6}`,
    smirk: `M53 ${y - 0.2}Q60 ${y + 2.8} 67.5 ${y - 3}`,
    smile: `M52 ${y - 1}Q60 ${y + 4.6} 68 ${y - 1}`,
  }[expr.mouth]
  return (
    <g>
      {gap && <ellipse cx="60" cy={y + 0.6} rx="8" ry="3.4" fill={PAPER} stroke={INK} strokeWidth="1" />}
      <path d={d} {...line} strokeWidth={expr.mouth === 'frown' ? 2.1 : 1.8} />
      {expr.mouth === 'smirk' && <path d={`M67.8 ${y - 3.2}l1.6 -1.4`} {...line} strokeWidth="1.2" />}
      {expr.mouth === 'frown' && <path d={`M52.6 ${y + 2}l-1.4 1.2M67.4 ${y + 2}l1.4 1.2`} {...line} strokeWidth="1.1" />}
    </g>
  )
}
