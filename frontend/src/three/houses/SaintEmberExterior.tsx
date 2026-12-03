import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, Mesh, MeshBasicMaterial } from 'three'
import { FogLayers, Moon, Stars } from '../Extras'
import { C } from '../colors'
import { Ink, Toon } from '../toon'

const GRAVES: ReadonlyArray<readonly [number, number, number]> = [
  [-5, 3.4, 0.2],
  [-3.8, 4.4, -0.15],
  [4.2, 3.6, 0.12],
  [5.3, 4.5, -0.2],
]

/** Saint Ember Chapel: a tall stone nave, a square bell tower, one rose window that glows, and a graveyard with leaning stones. */
export function SaintEmberExterior({ animated }: { animated: boolean }) {
  const bell = useRef<Group>(null)
  const stones = useRef<Group>(null)
  const rose = useRef<MeshBasicMaterial>(null)
  const nave = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!animated) return
    const t = clock.elapsedTime
    if (bell.current) bell.current.rotation.z = Math.sin(t * 1.1) * 0.12
    stones.current?.children.forEach((s, i) => {
      s.rotation.z = (GRAVES[i]?.[2] ?? 0) + Math.sin(t * 0.7 + i * 2) * 0.03
    })
    if (rose.current) rose.current.opacity = 0.85 + Math.sin(t * 1.3) * 0.12
    if (nave.current) nave.current.scale.set(1, 1 + Math.sin(t * 0.9) * 0.008, 1)
  })

  return (
    <group>
      <Stars />
      <Moon />
      <mesh position={[0, -5.4, 0]} scale={[1, 0.19, 1]}>
        <sphereGeometry args={[32, 32, 16]} />
        <Toon color={C.crypt} />
      </mesh>

      {/* nave */}
      <mesh ref={nave} position={[-1.2, 1.7, 0]}>
        <boxGeometry args={[4.4, 3.4, 4.2]} />
        <Toon color={C.smoke} />
        <Ink />
      </mesh>
      <mesh position={[-1.2, 4.65, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 4.5, 3]} />
        <Toon color={C.ash} />
        <Ink />
      </mesh>
      {/* buttresses */}
      {[-3.4, 0.95].map((x) => (
        <mesh key={x} position={[x, 1.1, 2.3]}>
          <boxGeometry args={[0.4, 2.2, 0.5]} />
          <Toon color={C.ash} />
          <Ink thickness={0.06} />
        </mesh>
      ))}

      {/* bell tower */}
      <mesh position={[2.1, 3.0, 0]}>
        <boxGeometry args={[1.9, 6.0, 1.9]} />
        <Toon color={C.smoke} />
        <Ink />
      </mesh>
      <mesh position={[2.1, 6.7, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.5, 2.2, 4]} />
        <Toon color={C.crust} />
        <Ink />
      </mesh>
      <mesh position={[2.1, 5.2, 0.97]}>
        <boxGeometry args={[0.9, 1.1, 0.06]} />
        <Toon color={C.void} />
      </mesh>
      <group ref={bell} position={[2.1, 5.7, 1.05]}>
        <mesh position={[0, -0.55, 0]}>
          <coneGeometry args={[0.3, 0.55, 10]} />
          <Toon color={C.rust} />
        </mesh>
      </group>

      {/* door, pointed top */}
      <mesh position={[-1.2, 0.9, 2.12]}>
        <boxGeometry args={[1.1, 1.8, 0.12]} />
        <Toon color={C.bloodDry} />
        <Ink thickness={0.08} />
      </mesh>
      <mesh position={[-1.2, 1.9, 2.12]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.78, 0.78, 0.12]} />
        <Toon color={C.bloodDry} />
      </mesh>
      {/* rose window: the one lit window on screen */}
      <mesh position={[-1.2, 3.0, 2.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.1, 16]} />
        <meshBasicMaterial ref={rose} color={C.candle} transparent fog={false} />
      </mesh>
      {/* side windows */}
      {[-2.7, 0.3].map((x) => (
        <mesh key={x} position={[x, 1.9, 2.12]}>
          <boxGeometry args={[0.4, 1.1, 0.08]} />
          <Toon color={C.void} />
        </mesh>
      ))}

      {/* graveyard */}
      <group ref={stones}>
        {GRAVES.map(([x, z, tilt], i) => (
          <group key={i} position={[x, 0.5, z]} rotation={[0, 0, tilt]}>
            <mesh>
              <boxGeometry args={[0.6, 1.0, 0.18]} />
              <Toon color={C.ash} />
              <Ink thickness={0.05} />
            </mesh>
            <mesh position={[0, 0.5, 0]} scale={[1, 0.6, 0.3]}>
              <sphereGeometry args={[0.3, 10, 6]} />
              <Toon color={C.ash} />
            </mesh>
          </group>
        ))}
      </group>
      {/* iron fence */}
      {[-6.2, -5.6, 6.0, 6.6].map((x) => (
        <mesh key={x} position={[x, 0.6, 3.0]}>
          <boxGeometry args={[0.1, 1.2, 0.1]} />
          <Toon color={C.void} />
        </mesh>
      ))}

      <FogLayers animated={animated} count={3} />
    </group>
  )
}
