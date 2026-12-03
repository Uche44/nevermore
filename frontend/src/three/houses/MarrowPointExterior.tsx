import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, Mesh } from 'three'
import { FogLayers, Moon, Stars } from '../Extras'
import { C } from '../colors'
import { Ink, Toon } from '../toon'

const STRIPES = [0.9, 2.5, 4.1, 5.7] as const
const ROCKS: ReadonlyArray<readonly [number, number, number, number]> = [
  [-2.6, 0.3, 1.6, 1.1],
  [2.4, 0.2, 1.2, 0.9],
  [0.6, 0.3, -2.4, 1.0],
  [-1.4, 0.15, -2.0, 0.7],
]

/** Marrow Point Lighthouse: a tall red-and-bone tower on a rock, a slow turning beam and a sea that never quite settles. */
export function MarrowPointExterior({ animated }: { animated: boolean }) {
  const beam = useRef<Group>(null)
  const sea = useRef<Mesh>(null)
  const tower = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!animated) return
    const t = clock.elapsedTime
    // A slow, constant sweep (one turn per ~12 s). Never a flash.
    if (beam.current) beam.current.rotation.y = t * 0.5
    if (sea.current) sea.current.position.y = -0.35 + Math.sin(t * 0.8) * 0.06
    if (tower.current) tower.current.scale.set(1, 1 + Math.sin(t * 0.9) * 0.006, 1)
  })

  return (
    <group position={[0, -1.6, 0]}>
      <Stars />
      <Moon />
      <mesh ref={sea} position={[0, -0.35, 0]}>
        <cylinderGeometry args={[30, 30, 0.4, 32]} />
        <Toon color={C.crypt} />
      </mesh>

      {/* the rock */}
      <mesh position={[0, 0.2, 0]} scale={[1, 0.55, 1]}>
        <sphereGeometry args={[3.4, 14, 8]} />
        <Toon color={C.ash} />
        <Ink />
      </mesh>
      {ROCKS.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} scale={[1, 0.7, 1]}>
          <dodecahedronGeometry args={[r, 0]} />
          <Toon color={C.ash} />
          <Ink thickness={0.05} />
        </mesh>
      ))}

      {/* tower: tapered, striped */}
      <mesh ref={tower} position={[0, 3.6, 0]}>
        <cylinderGeometry args={[1.1, 1.7, 6.8, 16]} />
        <Toon color={C.bone} />
        <Ink />
      </mesh>
      {STRIPES.map((y) => {
        const r = 1.7 - ((y + 0.0) / 6.8) * 0.6
        return (
          <mesh key={y} position={[0, y + 0.2, 0]}>
            <cylinderGeometry args={[r - 0.14, r + 0.02, 0.8, 16]} />
            <Toon color={C.bloodDry} />
          </mesh>
        )
      })}

      {/* door and windows */}
      <mesh position={[0, 0.95, 1.6]}>
        <boxGeometry args={[0.7, 1.3, 0.15]} />
        <Toon color={C.crust} />
        <Ink thickness={0.06} />
      </mesh>
      {[2.2, 4.0].map((y, i) => (
        <mesh key={y} position={[i ? 0.3 : -0.3, y + 0.4, 1.4 - i * 0.12]} rotation={[0, i ? 0.2 : -0.2, 0]}>
          <boxGeometry args={[0.28, 0.6, 0.1]} />
          <Toon color={C.void} />
        </mesh>
      ))}

      {/* gallery */}
      <mesh position={[0, 7.0, 0]}>
        <cylinderGeometry args={[1.7, 1.5, 0.25, 16]} />
        <Toon color={C.crust} />
        <Ink thickness={0.06} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 1.65, 7.45, Math.sin(a) * 1.65]}>
            <cylinderGeometry args={[0.04, 0.04, 0.7, 5]} />
            <Toon color={C.void} />
          </mesh>
        )
      })}

      {/* lantern room: the one amber light on screen */}
      <mesh position={[0, 7.95, 0]}>
        <cylinderGeometry args={[0.85, 0.85, 1.2, 12]} />
        <meshBasicMaterial color={C.candle} fog={false} />
      </mesh>
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4
        return (
          <mesh key={i} position={[Math.cos(a) * 0.86, 7.95, Math.sin(a) * 0.86]}>
            <boxGeometry args={[0.07, 1.25, 0.07]} />
            <Toon color={C.void} />
          </mesh>
        )
      })}
      <mesh position={[0, 8.9, 0]}>
        <coneGeometry args={[1.05, 0.9, 12]} />
        <Toon color={C.bloodDry} />
        <Ink thickness={0.06} />
      </mesh>
      <mesh position={[0, 9.45, 0]}>
        <sphereGeometry args={[0.14, 8, 6]} />
        <Toon color={C.void} />
      </mesh>

      {/* the beam: a soft pale wedge that sweeps */}
      <group ref={beam} position={[0, 7.95, 0]}>
        <mesh position={[3.2, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.9, 6.4, 12, 1, true]} />
          <meshBasicMaterial color={C.bone} transparent opacity={0.16} depthWrite={false} fog={false} />
        </mesh>
      </group>

      <FogLayers animated={animated} count={3} />
    </group>
  )
}
