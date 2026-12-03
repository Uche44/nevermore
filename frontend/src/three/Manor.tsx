import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, MeshBasicMaterial } from 'three'
import { C } from './colors'
import { Ink, Toon } from './toon'

interface Props {
  animated: boolean
}

function Window({ x, y, z = 2.28, lit = false, w = 0.9, h = 1.3 }: { x: number; y: number; z?: number; lit?: boolean; w?: number; h?: number }) {
  return (
    <mesh position={[x, y, z]}>
      <boxGeometry args={[w, h, 0.12]} />
      {lit ? <meshBasicMaterial color={C.candle} fog={false} /> : <Toon color={C.void} />}
      <Ink thickness={0.1} />
    </mesh>
  )
}

export function Manor({ animated }: Props) {
  const house = useRef<Group>(null)
  const ghost = useRef<Group>(null)
  const lamp = useRef<MeshBasicMaterial>(null)
  const tree = useRef<Group>(null)

  useFrame(({ clock }) => {
    if (!animated) return
    const t = clock.elapsedTime
    if (house.current) house.current.scale.set(1 + Math.sin(t * 0.9) * 0.006, 1 + Math.sin(t * 0.9) * 0.012, 1)
    if (ghost.current) ghost.current.position.y = 7.25 + Math.sin(t * 1.4) * 0.18
    if (tree.current) tree.current.rotation.z = Math.sin(t * 0.6) * 0.035
    // slow, shallow pulse: well under 3 flashes per second, never a hard flash
    if (lamp.current) lamp.current.opacity = 0.85 + Math.sin(t * 1.7) * 0.15
  })

  return (
    <group>
      {/* hill */}
      <mesh position={[0, -5.4, 0]} scale={[1, 0.19, 1]}>
        <sphereGeometry args={[32, 32, 16]} />
        <Toon color={C.crypt} />
      </mesh>

      <group ref={house}>
        {/* main body */}
        <mesh position={[0, 2, 0]} rotation={[0, 0, 0.02]}>
          <boxGeometry args={[7, 4, 4.5]} />
          <Toon color={C.ash} />
          <Ink />
        </mesh>
        {/* roof */}
        <mesh position={[0.1, 5.1, 0]} rotation={[0, Math.PI / 4, -0.02]} scale={[1.12, 1, 0.74]}>
          <coneGeometry args={[4.9, 3.2, 4]} />
          <Toon color={C.bloodDry} />
          <Ink />
        </mesh>
        {/* leaning tower */}
        <mesh position={[-4.6, 3.25, -0.3]} rotation={[0, 0, -0.04]}>
          <boxGeometry args={[2, 6.5, 2]} />
          <Toon color={C.ash} />
          <Ink />
        </mesh>
        <mesh position={[-4.85, 7.9, -0.3]} rotation={[0, Math.PI / 4, 0.09]}>
          <coneGeometry args={[1.9, 2.8, 4]} />
          <Toon color={C.crust} />
          <Ink />
        </mesh>
        {/* chimney, leaning */}
        <mesh position={[2.3, 5.7, -0.3]} rotation={[0, 0, 0.16]}>
          <boxGeometry args={[0.8, 2, 0.8]} />
          <Toon color={C.crust} />
          <Ink />
        </mesh>
        {/* front door and windows */}
        <mesh position={[0.4, 1.1, 2.3]}>
          <boxGeometry args={[1.3, 2.2, 0.16]} />
          <Toon color={C.crust} />
          <Ink thickness={0.1} />
        </mesh>
        <Window x={-2.4} y={2.6} />
        <Window x={-1} y={2.6} />
        <mesh position={[2.3, 2.9, 2.28]}>
          <boxGeometry args={[0.95, 1.35, 0.12]} />
          <meshBasicMaterial ref={lamp} color={C.candle} transparent fog={false} />
          <Ink thickness={0.1} />
        </mesh>
        <Window x={-2.4} y={0.9} w={0.8} h={1} />
        <Window x={-4.6} y={4.2} z={0.75} w={0.8} h={1.2} />
        <Window x={-4.6} y={1.6} z={0.75} w={0.8} h={1.2} />
      </group>

      {/* ghost peeking out of the chimney */}
      <group ref={ghost} position={[2.75, 7.25, -0.3]}>
        <mesh>
          <sphereGeometry args={[0.55, 16, 12]} />
          <meshBasicMaterial color={C.bone} />
          <Ink thickness={0.1} />
        </mesh>
        <mesh position={[0, -0.55, 0]}>
          <coneGeometry args={[0.52, 0.8, 8]} />
          <meshBasicMaterial color={C.bone} />
        </mesh>
        <mesh position={[-0.2, 0.08, 0.5]}><sphereGeometry args={[0.1, 8, 6]} /><meshBasicMaterial color={C.void} /></mesh>
        <mesh position={[0.2, 0.08, 0.5]}><sphereGeometry args={[0.1, 8, 6]} /><meshBasicMaterial color={C.void} /></mesh>
      </group>

      {/* swaying bare tree */}
      <group ref={tree} position={[-8.2, 0, 2.5]}>
        <mesh position={[0, 2.6, 0]}>
          <cylinderGeometry args={[0.22, 0.4, 5.2, 7]} />
          <Toon color={C.crust} />
          <Ink thickness={0.1} />
        </mesh>
        {([[-0.9, 4.6, 0.7], [1, 5.2, -0.6], [-0.6, 5.8, -0.5], [0.7, 3.8, 0.6]] as const).map(([x, y, r], i) => (
          <mesh key={i} position={[x, y, 0]} rotation={[0, 0, r]}>
            <cylinderGeometry args={[0.06, 0.16, 2.2, 6]} />
            <Toon color={C.crust} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
