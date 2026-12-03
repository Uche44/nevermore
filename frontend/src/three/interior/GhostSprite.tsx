import { useFrame } from '@react-three/fiber'
import { useRef, useState } from 'react'
import { MathUtils, type Group } from 'three'
import type { Temperament } from '../../lib/schemas'
import { SCARE_DURATION_MS } from '../../lib/jumpScare'
import { C } from '../colors'
import { Ink, Toon, toonGradient } from '../toon'

const ACCENT: Record<Temperament, string> = {
  hostile: '#B01E23', // --blood-wet
  lonely: C.rot,
  mischievous: C.candle,
}

interface Props {
  temperament: Temperament
  position: [number, number, number]
  /** Show the spirit as friendly: smiling, softer. Faint of Heart. */
  friendly: boolean
  animated: boolean
  selected: boolean
  /** Changes when a jump scare should play for this ghost. */
  scareNonce: number | null
  /** Where the lunge ends, relative to the ghost: toward the camera. */
  lungeTo: [number, number, number]
  onSelect: () => void
  onHover: () => void
}

/** A round, friendly-spooky ghost from primitives. Colored scarf = temperament. */
export function GhostSprite({ temperament, position, friendly, animated, selected, scareNonce, lungeTo, onSelect, onHover }: Props) {
  const root = useRef<Group>(null)
  const [hover, setHover] = useState(false)
  const born = useRef<number | null>(null)
  const scareStart = useRef<{ nonce: number; at: number } | null>(null)

  useFrame(({ clock }) => {
    const g = root.current
    if (!g) return
    const t = clock.elapsedTime
    if (born.current === null) born.current = t
    const grow = animated ? Math.min(1, (t - born.current) / 0.35) : 1
    const pop = 1 - (1 - grow) ** 3 // ease-out
    const hoverScale = hover || selected ? 1.12 : 1
    let s = pop * hoverScale * 0.85
    let px = 0
    let py = animated ? Math.sin(t * 1.6 + position[0]) * 0.08 : 0
    let pz = 0

    if (scareNonce !== null && scareStart.current?.nonce !== scareNonce) scareStart.current = { nonce: scareNonce, at: t }
    const sc = scareStart.current
    if (sc && scareNonce === sc.nonce) {
      const k = (t - sc.at) / (SCARE_DURATION_MS / 1000)
      if (k >= 0 && k <= 1) {
        const lunge = Math.sin(k * Math.PI) // out and back, a single pulse
        s *= 1 + lunge * 1.6
        px += lungeTo[0] * lunge
        py += lungeTo[1] * lunge
        pz += lungeTo[2] * lunge
      }
    }
    g.scale.setScalar(s)
    g.position.set(position[0] + px, position[1] + py, position[2] + pz)
    g.rotation.z = animated ? MathUtils.damp(g.rotation.z, Math.sin(t * 1.1 + position[2]) * 0.06, 4, 0.016) : 0
  })

  const accent = ACCENT[temperament]
  const smile = friendly || temperament === 'mischievous'
  const angry = temperament === 'hostile' && !friendly

  return (
    <group
      ref={root}
      position={position}
      scale={0}
      onClick={(e) => {
        if (e.delta > 6) return
        e.stopPropagation()
        onSelect()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHover(true)
        document.body.style.cursor = 'pointer'
        onHover()
      }}
      onPointerOut={() => {
        setHover(false)
        document.body.style.cursor = ''
      }}
    >
      {/* body */}
      <mesh position={[0, 0.1, 0]} scale={[1, 1.12, 1]}>
        <sphereGeometry args={[0.46, 18, 14]} />
        <meshToonMaterial color={C.bone} transparent opacity={friendly ? 0.97 : 0.9} gradientMap={toonGradient()} />
        <Ink thickness={0.035} />
      </mesh>
      {/* wavy hem */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 0.3, -0.38, Math.sin(a) * 0.3]}>
            <sphereGeometry args={[0.17, 8, 6]} />
            <Toon color={C.bone} />
          </mesh>
        )
      })}
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[0.38, 0.4, 0.22, 14]} />
        <Toon color={C.bone} />
      </mesh>
      {/* scarf: color means temperament */}
      <mesh position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.4, 0.07, 6, 18]} />
        <Toon color={accent} />
      </mesh>
      {/* eyes: big */}
      {[-0.17, 0.17].map((x) => (
        <group key={x} position={[x, 0.22, 0.38]}>
          <mesh>
            <sphereGeometry args={[0.11, 10, 8]} />
            <meshBasicMaterial color={C.bone} />
          </mesh>
          <mesh position={[0, -0.01, 0.08]}>
            <sphereGeometry args={[0.065, 8, 6]} />
            <meshBasicMaterial color={C.void} />
          </mesh>
          {angry && (
            <mesh position={[0, 0.14, 0.05]} rotation={[0, 0, x < 0 ? -0.5 : 0.5]}>
              <boxGeometry args={[0.18, 0.04, 0.03]} />
              <meshBasicMaterial color={C.void} />
            </mesh>
          )}
        </group>
      ))}
      {/* mouth */}
      {smile ? (
        <mesh position={[0, 0.0, 0.44]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.1, 0.022, 6, 12, Math.PI]} />
          <meshBasicMaterial color={C.void} />
        </mesh>
      ) : temperament === 'lonely' ? (
        <mesh position={[0, -0.03, 0.44]} scale={[1, 1.25, 0.5]}>
          <sphereGeometry args={[0.055, 8, 6]} />
          <meshBasicMaterial color={C.void} />
        </mesh>
      ) : (
        <mesh position={[0, -0.03, 0.45]}>
          <boxGeometry args={[0.18, 0.035, 0.03]} />
          <meshBasicMaterial color={C.void} />
        </mesh>
      )}
      {selected && (
        <mesh position={[0, -0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.45, 0.55, 20]} />
          <meshBasicMaterial color={C.bone} />
        </mesh>
      )}
    </group>
  )
}
