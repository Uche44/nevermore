import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import type { PointLight } from 'three'
import { ROOM_H, type PropSpec } from '../../lib/houseLayouts'
import { C } from '../colors'
import { Ink, Toon } from '../toon'

type V3 = [number, number, number]

const INK = 0.035

/** A toon box with ink outline. `p` is the center, `s` the size. */
function Box({ p, s, c, r }: { p: V3; s: V3; c: string; r?: V3 }) {
  return (
    <mesh position={p} rotation={r}>
      <boxGeometry args={s} />
      <Toon color={c} />
      <Ink thickness={INK} />
    </mesh>
  )
}

function Cyl({ p, r, h, c, seg = 12, rot, rb }: { p: V3; r: number; h: number; c: string; seg?: number; rot?: V3; rb?: number }) {
  return (
    <mesh position={p} rotation={rot}>
      <cylinderGeometry args={[r, rb ?? r, h, seg]} />
      <Toon color={c} />
      <Ink thickness={INK} />
    </mesh>
  )
}

function Ball({ p, r, c }: { p: V3; r: number; c: string }) {
  return (
    <mesh position={p}>
      <sphereGeometry args={[r, 12, 8]} />
      <Toon color={c} />
    </mesh>
  )
}

const Rug = () => (
  <group>
    <Cyl p={[0, 0.02, 0]} r={1.5} h={0.04} c={C.crust} seg={24} />
    <Cyl p={[0, 0.045, 0]} r={1.05} h={0.04} c={C.bloodDry} seg={24} />
    <Cyl p={[0, 0.07, 0]} r={0.55} h={0.04} c={C.crust} seg={24} />
  </group>
)

const Portrait = () => (
  <group>
    <Box p={[0, 0, 0]} s={[0.95, 1.25, 0.08]} c={C.rust} />
    <Box p={[0, 0, 0.05]} s={[0.76, 1.06, 0.05]} c={C.crypt} />
    <Ball p={[-0.14, 0.18, 0.1]} r={0.07} c={C.bone} />
    <Ball p={[0.14, 0.18, 0.1]} r={0.07} c={C.bone} />
    <Box p={[0, -0.12, 0.09]} s={[0.3, 0.03, 0.02]} c={C.smoke} />
  </group>
)

const Clock = () => (
  <group>
    <Box p={[0, 1.2, 0]} s={[0.75, 2.4, 0.5]} c={C.crust} />
    <Box p={[0, 2.5, 0]} s={[0.9, 0.2, 0.6]} c={C.rust} />
    <Cyl p={[0, 2.0, 0.27]} r={0.24} h={0.04} c={C.bone} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 2.06, 0.3]} s={[0.03, 0.18, 0.02]} c={C.void} />
    <Box p={[0.05, 2.0, 0.3]} s={[0.12, 0.03, 0.02]} c={C.void} r={[0, 0, 0.4]} />
    <Box p={[0, 0.9, 0.27]} s={[0.4, 0.9, 0.02]} c={C.void} />
  </group>
)

const CoatRack = () => (
  <group>
    <Cyl p={[0, 0.9, 0]} r={0.05} h={1.8} c={C.crust} seg={8} />
    <Cyl p={[0, 0.04, 0]} r={0.3} h={0.08} c={C.crust} />
    {[0, 2.1, 4.2].map((a) => (
      <Cyl key={a} p={[Math.cos(a) * 0.16, 1.7, Math.sin(a) * 0.16]} r={0.025} h={0.3} c={C.smoke} seg={6} rot={[Math.sin(a) * 0.8, 0, -Math.cos(a) * 0.8]} />
    ))}
    {/* the coat that sometimes buttons itself */}
    <Cyl p={[0.08, 1.2, 0.12]} r={0.28} h={0.9} c={C.ash} rb={0.38} />
    {[0, 1, 2].map((i) => <Ball key={i} p={[0.08, 1.4 - i * 0.22, 0.46 - i * 0.015]} r={0.035} c={C.bone} />)}
  </group>
)

const Stairs = () => (
  <group>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const h = 0.3 * (i + 1)
      return <Box key={i} p={[i * 0.55 - 1.2, h / 2, 0]} s={[0.56, h, 1.3]} c={i % 2 ? C.rust : C.crust} />
    })}
    {[0, 1, 2, 3].map((i) => <Cyl key={i} p={[i * 0.75 - 1.0, 0.95 + i * 0.45, 0.65]} r={0.04} h={0.9} c={C.void} seg={6} />)}
    <Box p={[0.1, 1.9, 0.65]} s={[3.2, 0.07, 0.07]} c={C.bone} r={[0, 0, 0.5]} />
  </group>
)

const Table = () => (
  <group>
    <Box p={[0, 0.8, 0]} s={[2.7, 0.1, 1.1]} c={C.rust} />
    {([[-1.2, -0.45], [1.2, -0.45], [-1.2, 0.45], [1.2, 0.45]] as const).map(([x, z]) => (
      <Box key={`${x}${z}`} p={[x, 0.38, z]} s={[0.12, 0.76, 0.12]} c={C.crust} />
    ))}
    <Box p={[0, 0.86, 0]} s={[2.2, 0.02, 0.5]} c={C.bone} />
  </group>
)

const Chair = () => (
  <group>
    <Box p={[0, 0.45, 0]} s={[0.55, 0.08, 0.55]} c={C.crust} />
    <Box p={[0, 0.9, -0.24]} s={[0.55, 0.9, 0.07]} c={C.crust} />
    {([[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]] as const).map(([x, z]) => (
      <Box key={`${x}${z}`} p={[x, 0.22, z]} s={[0.07, 0.44, 0.07]} c={C.crust} />
    ))}
  </group>
)

const Chandelier = () => (
  <group>
    <Cyl p={[0, ROOM_H - 0.45, 0]} r={0.02} h={0.9} c={C.smoke} seg={4} />
    <mesh position={[0, ROOM_H - 1.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.5, 0.05, 6, 16]} />
      <Toon color={C.smoke} />
      <Ink thickness={INK} />
    </mesh>
    {[0, 1, 2, 3, 4].map((i) => {
      const a = (i / 5) * Math.PI * 2
      return <Cyl key={i} p={[Math.cos(a) * 0.5, ROOM_H - 0.85, Math.sin(a) * 0.5]} r={0.04} h={0.22} c={C.bone} seg={6} />
    })}
  </group>
)

const Sideboard = () => (
  <group>
    <Box p={[0, 0.5, 0]} s={[2.0, 1.0, 0.6]} c={C.crust} />
    <Box p={[-0.5, 0.5, 0.31]} s={[0.9, 0.8, 0.02]} c={C.rust} />
    <Box p={[0.5, 0.5, 0.31]} s={[0.9, 0.8, 0.02]} c={C.rust} />
    {/* the silverware that rearranges itself */}
    {[-0.6, -0.3, 0, 0.3].map((x, i) => <Box key={x} p={[x, 1.03, 0.05]} s={[0.04, 0.03, 0.34]} c={C.smoke} r={[0, i * 0.35, 0]} />)}
    <Cyl p={[0.65, 1.15, 0]} r={0.12} h={0.25} c={C.smoke} />
  </group>
)

const Crib = () => (
  <group>
    <Box p={[0, 0.35, 0]} s={[1.6, 0.08, 0.95]} c={C.rust} />
    <Box p={[0, 0.5, 0]} s={[1.45, 0.18, 0.8]} c={C.bone} />
    {([[-0.78, -0.45], [0.78, -0.45], [-0.78, 0.45], [0.78, 0.45]] as const).map(([x, z]) => (
      <Box key={`${x}${z}`} p={[x, 0.5, z]} s={[0.08, 1.0, 0.08]} c={C.rust} />
    ))}
    {[-0.55, -0.27, 0, 0.27, 0.55].map((x) => <Cyl key={x} p={[x, 0.85, 0.45]} r={0.018} h={0.6} c={C.bone} seg={5} />)}
    <Box p={[0, 1.0, 0.45]} s={[1.6, 0.05, 0.05]} c={C.rust} />
  </group>
)

const ToyBox = () => (
  <group>
    <Box p={[0, 0.3, 0]} s={[0.95, 0.6, 0.65]} c={C.bloodDry} />
    <Box p={[0, 0.7, -0.25]} s={[0.95, 0.06, 0.4]} c={C.crust} r={[-0.9, 0, 0]} />
    <Box p={[0.7, 0.12, 0.55]} s={[0.24, 0.24, 0.24]} c={C.bone} r={[0, 0.4, 0]} />
    <Ball p={[-0.8, 0.14, 0.6]} r={0.14} c={C.smoke} />
  </group>
)

const Window = () => (
  <group>
    <Box p={[0, 0, 0]} s={[1.15, 1.55, 0.1]} c={C.bone} />
    <mesh position={[0, 0, 0.06]}>
      <boxGeometry args={[0.95, 1.35, 0.03]} />
      <meshBasicMaterial color={C.crypt} />
    </mesh>
    <Box p={[0, 0, 0.09]} s={[0.05, 1.35, 0.03]} c={C.bone} />
    <Box p={[0, 0, 0.09]} s={[0.95, 0.05, 0.03]} c={C.bone} />
  </group>
)

const Organ = () => (
  <group>
    <Box p={[0, 0.5, 0]} s={[2.8, 1.0, 0.9]} c={C.crust} />
    <Box p={[0, 1.02, 0.3]} s={[2.4, 0.06, 0.4]} c={C.bone} />
    {[-1.1, -0.75, -0.4, -0.05, 0.3, 0.65, 1.0].map((x, i) => {
      const h = 1.1 + Math.abs(Math.sin(i * 1.7)) * 1.1
      return <Cyl key={x} p={[x, 1.0 + h / 2, -0.15]} r={0.13} h={h} c={i % 2 ? C.bone : C.smoke} seg={10} />
    })}
  </group>
)

const Bench = () => (
  <group>
    <Box p={[0, 0.42, 0]} s={[1.0, 0.1, 0.45]} c={C.rust} />
    <Box p={[-0.4, 0.2, 0]} s={[0.08, 0.4, 0.4]} c={C.crust} />
    <Box p={[0.4, 0.2, 0]} s={[0.08, 0.4, 0.4]} c={C.crust} />
  </group>
)

const Barrel = () => (
  <group>
    <Cyl p={[0, 0.48, 0]} r={0.45} h={0.96} c={C.rust} seg={14} rb={0.38} />
    <Cyl p={[0, 0.25, 0]} r={0.4} h={0.07} c={C.ash} seg={14} rb={0.4} />
    <Cyl p={[0, 0.72, 0]} r={0.44} h={0.07} c={C.ash} seg={14} rb={0.44} />
  </group>
)

const Cabinet = () => (
  <group>
    <Box p={[0, 1.15, 0]} s={[1.6, 2.3, 0.6]} c={C.crust} />
    <Box p={[0, 1.15, 0.31]} s={[1.35, 2.05, 0.02]} c={C.crypt} />
    {[0.55, 1.2, 1.85].map((y) => <Box key={y} p={[0, y, 0.33]} s={[1.35, 0.04, 0.05]} c={C.rust} />)}
    <Cyl p={[-0.4, 0.78, 0.35]} r={0.12} h={0.3} c={C.rot} />
    <Ball p={[0.1, 0.72, 0.35]} r={0.12} c={C.bone} />
    <Cyl p={[0.45, 1.42, 0.35]} r={0.1} h={0.3} c={C.rot} />
    <Ball p={[-0.3, 1.4, 0.35]} r={0.09} c={C.smoke} />
    <Ball p={[0.1, 2.0, 0.35]} r={0.13} c={C.bone} />
  </group>
)

const Crate = () => (
  <group>
    <Box p={[0, 0.35, 0]} s={[0.7, 0.7, 0.7]} c={C.rust} />
    <Box p={[0, 0.35, 0.36]} s={[0.72, 0.1, 0.02]} c={C.crust} />
    <Box p={[0, 0.55, 0.36]} s={[0.72, 0.1, 0.02]} c={C.crust} />
  </group>
)

const Stove = () => (
  <group>
    <Box p={[0, 0.5, 0]} s={[1.2, 1.0, 0.85]} c={C.crust} />
    <Box p={[0, 1.03, 0]} s={[1.25, 0.06, 0.9]} c={C.ash} />
    <Box p={[0, 0.5, 0.44]} s={[0.7, 0.45, 0.02]} c={C.void} />
    <Cyl p={[0.35, 2.05, -0.2]} r={0.1} h={2.1} c={C.ash} seg={8} />
    {/* the kettle that boils itself */}
    <Ball p={[-0.25, 1.28, 0]} r={0.24} c={C.smoke} />
    <Cyl p={[-0.25, 1.5, 0]} r={0.08} h={0.08} c={C.ash} seg={8} />
    <Cyl p={[-0.5, 1.36, 0]} r={0.035} h={0.3} c={C.smoke} seg={6} rot={[0, 0, 1.0]} />
    <mesh position={[-0.25, 1.52, 0]}>
      <torusGeometry args={[0.16, 0.025, 6, 12, Math.PI]} />
      <Toon color={C.ash} />
    </mesh>
  </group>
)

const Shelves = () => (
  <group>
    <Box p={[-0.9, 1.1, 0]} s={[0.08, 2.2, 0.5]} c={C.crust} />
    <Box p={[0.9, 1.1, 0]} s={[0.08, 2.2, 0.5]} c={C.crust} />
    {[0.45, 1.2, 1.95].map((y) => <Box key={y} p={[0, y, 0]} s={[1.8, 0.07, 0.5]} c={C.rust} />)}
    {[-0.6, -0.15, 0.4].map((x, i) => <Cyl key={`a${x}`} p={[x, 0.65, 0]} r={0.14} h={0.3} c={i === 1 ? C.rot : C.bone} />)}
    {[-0.55, 0.0, 0.55].map((x, i) => <Cyl key={`b${x}`} p={[x, 1.4, 0]} r={0.13} h={0.32} c={i === 0 ? C.bone : C.rot} />)}
    {[-0.5, 0.1, 0.6].map((x) => <Box key={`c${x}`} p={[x, 2.15, 0]} s={[0.35, 0.28, 0.3]} c={C.smoke} />)}
  </group>
)

const Bed = () => (
  <group>
    <Box p={[0, 0.3, 0]} s={[1.15, 0.3, 2.1]} c={C.rust} />
    <Box p={[0, 0.55, 0.05]} s={[1.05, 0.2, 1.95]} c={C.bone} />
    <Box p={[0, 0.68, 0.45]} s={[1.08, 0.12, 1.2]} c={C.bloodDry} />
    <Box p={[0, 0.7, -0.75]} s={[0.8, 0.14, 0.4]} c={C.bone} />
    <Box p={[0, 0.8, -1.05]} s={[1.2, 1.0, 0.08]} c={C.rust} />
  </group>
)

const Wardrobe = () => (
  <group>
    <Box p={[0, 1.1, 0]} s={[1.3, 2.2, 0.6]} c={C.crust} />
    <Box p={[-0.32, 1.1, 0.31]} s={[0.6, 2.0, 0.02]} c={C.rust} />
    <Box p={[0.32, 1.1, 0.31]} s={[0.6, 2.0, 0.02]} c={C.rust} />
    <Ball p={[-0.08, 1.1, 0.35]} r={0.05} c={C.bone} />
    <Ball p={[0.08, 1.1, 0.35]} r={0.05} c={C.bone} />
  </group>
)

/** The plate with too many cookies. */
const Plate = () => (
  <group>
    <Cyl p={[0, 0.02, 0]} r={0.26} h={0.04} c={C.bone} seg={14} />
    {([[-0.1, -0.05], [0.1, 0.0], [0, 0.12], [0.05, -0.12], [-0.12, 0.1]] as const).map(([x, z], i) => (
      <Cyl key={i} p={[x, 0.07 + (i > 2 ? 0.05 : 0), z]} r={0.07} h={0.04} c={C.rust} seg={10} />
    ))}
  </group>
)

/** Stone altar with a cloth and a pair of candle stubs. */
const Altar = () => (
  <group>
    <Box p={[0, 0.55, 0]} s={[2.0, 1.1, 0.8]} c={C.smoke} />
    <Box p={[0, 1.12, 0]} s={[2.2, 0.08, 0.95]} c={C.bone} />
    <Box p={[0, 0.7, 0.42]} s={[1.5, 0.9, 0.03]} c={C.bloodDry} />
    <Cyl p={[-0.7, 1.28, 0]} r={0.06} h={0.3} c={C.bone} seg={8} />
    <Cyl p={[0.7, 1.28, 0]} r={0.06} h={0.3} c={C.bone} seg={8} />
  </group>
)

/** The belfry bell, hung from a beam, with a rope that sways in place. */
const Bell = () => (
  <group>
    <Box p={[0, 3.0, 0]} s={[3.0, 0.2, 0.3]} c={C.crust} />
    <Cyl p={[0, 2.2, 0]} r={0.2} h={0.5} c={C.rust} seg={12} rb={0.7} />
    <Cyl p={[0, 1.65, 0]} r={0.7} h={0.6} c={C.rust} seg={12} rb={0.95} />
    <Ball p={[0, 1.25, 0]} r={0.14} c={C.ash} />
    <Cyl p={[0.9, 1.5, 0]} r={0.03} h={3.0} c={C.bone} seg={6} />
  </group>
)

/** The great lens: a brass base, a glass drum with ring bands, and the one amber glow. Turns slowly when `animated` is passed through Lamp's parent. */
const Lamp = () => (
  <group>
    <Cyl p={[0, 0.45, 0]} r={0.55} h={0.9} c={C.rust} seg={14} rb={0.7} />
    <Cyl p={[0, 1.35, 0]} r={0.6} h={0.9} c={C.candle} seg={14} />
    {[1.0, 1.35, 1.7].map((y) => <Cyl key={y} p={[0, y, 0]} r={0.66} h={0.06} c={C.bone} seg={14} />)}
    <Cyl p={[0, 1.95, 0]} r={0.2} h={0.3} c={C.rust} seg={10} rb={0.5} />
  </group>
)

/** The disputed radiator. The dial is the only thing in the house that is ever warm. */
const Radiator = () => (
  <group>
    {[-0.55, -0.27, 0, 0.27, 0.55].map((x) => <Box key={x} p={[x, 0.55, 0]} s={[0.2, 0.9, 0.18]} c={C.smoke} />)}
    <Box p={[0, 1.05, 0]} s={[1.5, 0.08, 0.24]} c={C.ash} />
    <Box p={[0, 0.12, 0]} s={[1.5, 0.08, 0.24]} c={C.ash} />
    <Cyl p={[0.85, 0.7, 0.05]} r={0.1} h={0.1} c={C.rust} seg={10} rot={[Math.PI / 2, 0, 0]} />
  </group>
)

/** A candle. The flame is amber and casts light only when `lit`. The one amber light in the scene. */
function Candle({ lit, animated }: { lit: boolean; animated: boolean }) {
  const light = useRef<PointLight>(null)
  useFrame(({ clock }) => {
    // A slow, shallow flicker (about 1 Hz). Never a hard flash.
    if (!animated) return
    if (light.current) light.current.intensity = 7 + Math.sin(clock.elapsedTime * 6.5) * 0.9 + Math.sin(clock.elapsedTime * 2.3) * 0.6
  })
  return (
    <group>
      <Cyl p={[0, 0.15, 0]} r={0.07} h={0.3} c={C.bone} seg={8} />
      <mesh position={[0, 0.36, 0]} scale={[1, 1.6, 1]}>
        <sphereGeometry args={[0.055, 8, 6]} />
        <meshBasicMaterial color={lit ? C.candle : C.ash} />
      </mesh>
      {lit && <pointLight ref={light} position={[0, 0.7, 0.3]} color={C.candle} intensity={7} distance={11} decay={1.6} />}
    </group>
  )
}

const BUILDERS: Record<Exclude<PropSpec['kind'], 'candle'>, () => ReactNode> = {
  rug: Rug, portrait: Portrait, clock: Clock, coatrack: CoatRack, stairs: Stairs, table: Table, chair: Chair,
  chandelier: Chandelier, sideboard: Sideboard, crib: Crib, toybox: ToyBox, window: Window, organ: Organ,
  bench: Bench, barrel: Barrel, cabinet: Cabinet, crate: Crate,
  stove: Stove, shelves: Shelves, bed: Bed, wardrobe: Wardrobe, plate: Plate, altar: Altar, bell: Bell, lamp: Lamp, radiator: Radiator,
}

/** One placed prop. `y` lifts wall hangings and tabletop items. */
export function PropMesh({ spec, lit, animated }: { spec: PropSpec; lit: boolean; animated: boolean }) {
  const place = { position: [spec.x, spec.y, spec.z] as V3, rotation: [0, spec.rotY, 0] as V3, scale: spec.scale }
  if (spec.kind === 'candle') {
    return <group {...place}><Candle lit={lit} animated={animated} /></group>
  }
  const Build = BUILDERS[spec.kind]
  return <group {...place}><Build /></group>
}
