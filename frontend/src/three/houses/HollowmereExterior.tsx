import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, Mesh, MeshBasicMaterial } from 'three'
import { FogLayers, Moon, Stars } from '../Extras'
import { C } from '../colors'
import { Ink, Toon } from '../toon'

const PLANTS: ReadonlyArray<readonly [number, number, number]> = [
  [-3.6, 4.3, 1.1],
  [-2.8, 4.9, 1.5],
  [2.9, 4.4, 1.3],
  [3.7, 4.8, 0.9],
]

/** Hollowmere Cottage: low, round and cozy. Thatched roof, crooked chimney with a lazy plume, a garden that grows on its own schedule. */
export function HollowmereExterior({ animated }: { animated: boolean }) {
  const smoke = useRef<Group>(null)
  const plants = useRef<Group>(null)
  const lamp = useRef<MeshBasicMaterial>(null)
  const house = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!animated) return
    const t = clock.elapsedTime
    smoke.current?.children.forEach((puff, i) => {
      const k = (t * 0.35 + i / 4) % 1
      puff.position.set(Math.sin(t + i) * 0.15 + k * 0.5, k * 2.6, 0)
      puff.scale.setScalar(0.35 + k * 0.7)
      const m = (puff as Mesh).material as MeshBasicMaterial
      m.opacity = 0.55 * (1 - k)
    })
    plants.current?.children.forEach((p, i) => {
      p.rotation.z = Math.sin(t * 0.8 + i * 1.7) * 0.07
      p.scale.y = 1 + Math.sin(t * 0.5 + i) * 0.03
    })
    if (lamp.current) lamp.current.opacity = 0.88 + Math.sin(t * 1.5) * 0.12
    if (house.current) house.current.scale.set(1, 1 + Math.sin(t * 0.9) * 0.01, 1)
  })

  return (
    <group>
      <Stars />
      <Moon />
      {/* the hill */}
      <mesh position={[0, -5.4, 0]} scale={[1, 0.19, 1]}>
        <sphereGeometry args={[32, 32, 16]} />
        <Toon color={C.crypt} />
      </mesh>

      {/* walls */}
      <mesh ref={house} position={[0, 1.4, 0]} rotation={[0, 0, -0.012]}>
        <boxGeometry args={[5.4, 2.8, 3.8]} />
        <Toon color={C.smoke} />
        <Ink />
      </mesh>
      {/* timber framing */}
      {[-2.2, -0.8, 0.8, 2.2].map((x) => (
        <mesh key={x} position={[x, 1.4, 1.93]}>
          <boxGeometry args={[0.16, 2.8, 0.06]} />
          <Toon color={C.crust} />
        </mesh>
      ))}
      <mesh position={[0, 2.5, 1.93]}>
        <boxGeometry args={[5.4, 0.16, 0.06]} />
        <Toon color={C.crust} />
      </mesh>

      {/* thatched roof, deep and shaggy */}
      <mesh position={[0, 3.95, 0]} rotation={[0, Math.PI / 4, 0.01]} scale={[1.18, 1, 0.84]}>
        <coneGeometry args={[4.4, 2.6, 4]} />
        <Toon color={C.rust} />
        <Ink />
      </mesh>
      {[-2.5, -1.3, -0.1, 1.1, 2.3].map((x, i) => (
        <mesh key={x} position={[x, 2.72 - (i % 2) * 0.06, 2.0]} rotation={[0.5, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.05, 0.55, 5]} />
          <Toon color={C.rust} />
        </mesh>
      ))}
      {/* dormer window */}
      <mesh position={[-1.2, 3.55, 1.2]}>
        <boxGeometry args={[0.9, 0.8, 0.8]} />
        <Toon color={C.smoke} />
        <Ink thickness={0.08} />
      </mesh>
      <mesh position={[-1.2, 4.05, 1.2]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.8, 0.6, 4]} />
        <Toon color={C.rust} />
        <Ink thickness={0.08} />
      </mesh>
      <mesh position={[-1.2, 3.55, 1.62]}>
        <boxGeometry args={[0.45, 0.45, 0.05]} />
        <Toon color={C.void} />
      </mesh>

      {/* crooked chimney with a lazy plume */}
      <group position={[1.7, 4.4, -0.4]} rotation={[0, 0, 0.14]}>
        <mesh>
          <boxGeometry args={[0.75, 1.9, 0.75]} />
          <Toon color={C.crust} />
          <Ink thickness={0.1} />
        </mesh>
        <group ref={smoke} position={[0, 1.1, 0]}>
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i}>
              <sphereGeometry args={[0.35, 10, 8]} />
              <meshBasicMaterial color={C.smoke} transparent opacity={0.4} depthWrite={false} />
            </mesh>
          ))}
        </group>
      </group>

      {/* round door */}
      <mesh position={[0.3, 0.95, 1.95]}>
        <boxGeometry args={[1.1, 1.9, 0.14]} />
        <Toon color={C.bloodDry} />
        <Ink thickness={0.08} />
      </mesh>
      <mesh position={[0.3, 1.9, 1.95]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.14, 14]} />
        <Toon color={C.bloodDry} />
      </mesh>
      <mesh position={[0.3, 0.06, 2.4]}>
        <boxGeometry args={[1.5, 0.12, 0.7]} />
        <Toon color={C.ash} />
        <Ink thickness={0.06} />
      </mesh>

      {/* windows: one warm and lit, one dark with a flower box */}
      <mesh position={[-1.7, 1.5, 1.95]}>
        <boxGeometry args={[0.9, 0.9, 0.12]} />
        <meshBasicMaterial ref={lamp} color={C.candle} transparent fog={false} />
        <Ink thickness={0.08} />
      </mesh>
      <mesh position={[2.0, 1.5, 1.95]}>
        <boxGeometry args={[0.9, 0.9, 0.12]} />
        <Toon color={C.void} />
        <Ink thickness={0.08} />
      </mesh>
      {[-1.7, 2.0].map((x) => (
        <group key={x} position={[x, 0.95, 2.1]}>
          <mesh>
            <boxGeometry args={[1.05, 0.2, 0.25]} />
            <Toon color={C.crust} />
          </mesh>
          {[-0.3, 0, 0.3].map((dx) => (
            <mesh key={dx} position={[dx, 0.2, 0]}>
              <sphereGeometry args={[0.11, 8, 6]} />
              <Toon color={C.bone} />
            </mesh>
          ))}
        </group>
      ))}

      {/* garden fence */}
      {[-4.4, -3.4, -2.4, 2.4, 3.4, 4.4].map((x) => (
        <mesh key={x} position={[x, 0.5, 4.2]}>
          <boxGeometry args={[0.18, 1.0, 0.18]} />
          <Toon color={C.bone} />
          <Ink thickness={0.05} />
        </mesh>
      ))}
      {[[-4.4, -2.4], [2.4, 4.4]].map(([a, b]) => (
        <mesh key={a} position={[((a ?? 0) + (b ?? 0)) / 2, 0.7, 4.2]}>
          <boxGeometry args={[Math.abs((b ?? 0) - (a ?? 0)), 0.1, 0.1]} />
          <Toon color={C.bone} />
        </mesh>
      ))}
      {/* plants that grow on their own schedule */}
      <group ref={plants}>
        {PLANTS.map(([x, z, h], i) => (
          <group key={i} position={[x, 0.2, z]}>
            <mesh position={[0, h / 2, 0]}>
              <coneGeometry args={[0.22, h, 6]} />
              <Toon color={C.rot} />
              <Ink thickness={0.05} />
            </mesh>
          </group>
        ))}
      </group>
      {/* pumpkins */}
      {([[-1.6, 3.4], [-1.1, 3.6], [2.4, 3.3]] as const).map(([x, z]) => (
        <mesh key={x} position={[x, 0.32, z]} scale={[1, 0.8, 1]}>
          <sphereGeometry args={[0.32, 10, 8]} />
          <Toon color={C.rust} />
          <Ink thickness={0.05} />
        </mesh>
      ))}

      <FogLayers animated={animated} count={3} />
    </group>
  )
}
