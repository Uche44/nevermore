import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, Mesh, MeshBasicMaterial } from 'three'
import { FogLayers, Moon, Stars } from '../Extras'
import { C } from '../colors'
import { Ink, Toon } from '../toon'

/** Gallows Row Townhouse: tall and narrow, squeezed between two bakeries that lean in. One warm window, thirteen steps up. */
export function GallowsRowExterior({ animated }: { animated: boolean }) {
  const steam = useRef<Group>(null)
  const lamp = useRef<MeshBasicMaterial>(null)
  const house = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!animated) return
    const t = clock.elapsedTime
    steam.current?.children.forEach((puff, i) => {
      const k = (t * 0.3 + i / 3) % 1
      puff.position.set(Math.sin(t + i) * 0.12, k * 2.2, 0)
      puff.scale.setScalar(0.3 + k * 0.6)
      ;((puff as Mesh).material as MeshBasicMaterial).opacity = 0.5 * (1 - k)
    })
    if (lamp.current) lamp.current.opacity = 0.88 + Math.sin(t * 1.4) * 0.1
    if (house.current) house.current.scale.set(1, 1 + Math.sin(t * 0.9) * 0.01, 1)
  })

  return (
    <group>
      <Stars />
      <Moon />
      {/* street */}
      <mesh position={[0, -0.15, 1]}>
        <boxGeometry args={[18, 0.3, 8]} />
        <Toon color={C.crypt} />
      </mesh>

      {/* left bakery, leaning in */}
      <group position={[-3.0, 0, 0]} rotation={[0, 0, -0.04]}>
        <mesh position={[0, 1.8, 0]}>
          <boxGeometry args={[2.6, 3.6, 3.4]} />
          <Toon color={C.ash} />
          <Ink />
        </mesh>
        <mesh position={[0, 3.9, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.9]}>
          <coneGeometry args={[2.1, 0.9, 4]} />
          <Toon color={C.crust} />
          <Ink />
        </mesh>
        <mesh position={[0, 1.1, 1.72]}>
          <boxGeometry args={[1.5, 1.0, 0.1]} />
          <Toon color={C.void} />
        </mesh>
      </group>
      {/* right bakery */}
      <group position={[3.0, 0, 0]} rotation={[0, 0, 0.04]}>
        <mesh position={[0, 1.6, 0]}>
          <boxGeometry args={[2.6, 3.2, 3.4]} />
          <Toon color={C.ash} />
          <Ink />
        </mesh>
        <mesh position={[0, 3.55, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.9]}>
          <coneGeometry args={[2.1, 0.9, 4]} />
          <Toon color={C.crust} />
          <Ink />
        </mesh>
        <mesh position={[0, 1.0, 1.72]}>
          <boxGeometry args={[1.5, 1.0, 0.1]} />
          <Toon color={C.void} />
        </mesh>
        <group ref={steam} position={[0.7, 3.8, 0]}>
          {[0, 1, 2].map((i) => (
            <mesh key={i}>
              <sphereGeometry args={[0.3, 10, 8]} />
              <meshBasicMaterial color={C.smoke} transparent opacity={0.4} depthWrite={false} />
            </mesh>
          ))}
        </group>
      </group>

      {/* the townhouse: tall and thin */}
      <mesh ref={house} position={[0, 2.5, 0]}>
        <boxGeometry args={[2.8, 5.0, 3.4]} />
        <Toon color={C.rust} />
        <Ink />
      </mesh>
      <mesh position={[0, 5.55, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 1.05]}>
        <coneGeometry args={[2.4, 1.3, 4]} />
        <Toon color={C.crust} />
        <Ink />
      </mesh>
      {/* chimney */}
      <mesh position={[0.8, 6.0, -0.6]}>
        <boxGeometry args={[0.5, 1.2, 0.5]} />
        <Toon color={C.crust} />
        <Ink thickness={0.06} />
      </mesh>
      {/* floor ledges */}
      {[1.7, 3.4].map((y) => (
        <mesh key={y} position={[0, y, 1.72]}>
          <boxGeometry args={[3.0, 0.12, 0.2]} />
          <Toon color={C.crust} />
        </mesh>
      ))}
      {/* door and steps: thirteen, give or take */}
      <mesh position={[0, 0.85, 1.72]}>
        <boxGeometry args={[0.95, 1.7, 0.12]} />
        <Toon color={C.bloodDry} />
        <Ink thickness={0.08} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.08 + i * 0.01, 2.0 + i * 0.28]}>
          <boxGeometry args={[1.4, 0.16, 0.3]} />
          <Toon color={C.smoke} />
        </mesh>
      ))}
      {/* windows: one warm, the rest dark */}
      <mesh position={[-0.7, 2.7, 1.72]}>
        <boxGeometry args={[0.7, 0.9, 0.1]} />
        <meshBasicMaterial ref={lamp} color={C.candle} transparent fog={false} />
        <Ink thickness={0.06} />
      </mesh>
      <mesh position={[0.7, 2.7, 1.72]}>
        <boxGeometry args={[0.7, 0.9, 0.1]} />
        <Toon color={C.void} />
      </mesh>
      {[-0.7, 0.7].map((x) => (
        <mesh key={x} position={[x, 4.3, 1.72]}>
          <boxGeometry args={[0.7, 0.9, 0.1]} />
          <Toon color={C.void} />
        </mesh>
      ))}
      {/* hall portrait glimpsed through the transom */}
      <mesh position={[0, 1.95, 1.8]}>
        <boxGeometry args={[0.5, 0.2, 0.04]} />
        <Toon color={C.bone} />
      </mesh>
      {/* gas lamp */}
      <mesh position={[-1.9, 1.2, 2.6]}>
        <cylinderGeometry args={[0.05, 0.05, 2.4, 6]} />
        <Toon color={C.void} />
      </mesh>
      <mesh position={[-1.9, 2.5, 2.6]}>
        <boxGeometry args={[0.25, 0.3, 0.25]} />
        <Toon color={C.ash} />
      </mesh>

      <FogLayers animated={animated} count={3} />
    </group>
  )
}
