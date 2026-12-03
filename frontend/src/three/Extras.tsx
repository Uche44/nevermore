import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, Object3D, type InstancedMesh } from 'three'
import { C } from './colors'
import { Ink, Toon } from './toon'

const dummy = new Object3D()

/** Bats as one instanced mesh. */
export function Bats({ animated, count = 6 }: { animated: boolean; count?: number }) {
  const mesh = useRef<InstancedMesh>(null)
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => ({ r: 9 + i * 1.7, y: 8 + (i % 3) * 1.8, s: 0.35 + i * 0.07, o: i * 1.3 })), [count])

  useFrame(({ clock }) => {
    const m = mesh.current
    if (!m) return
    const t = animated ? clock.elapsedTime : 0
    seeds.forEach((b, i) => {
      const a = t * b.s + b.o
      dummy.position.set(Math.cos(a) * b.r, b.y + Math.sin(a * 2.1) * 0.6, Math.sin(a) * b.r * 0.6 - 2)
      dummy.rotation.set(0, -a + Math.PI / 2, Math.sin(t * 9 + i) * 0.35)
      dummy.scale.set(1, 1, 1)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    })
    m.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[1.1, 0.06, 0.4]} />
      <meshBasicMaterial color={C.void} />
    </instancedMesh>
  )
}

/** Flat, hard-edged fog bands. One instanced mesh. */
export function FogLayers({ animated, count = 4 }: { animated: boolean; count?: number }) {
  const mesh = useRef<InstancedMesh>(null)
  useFrame(({ clock }) => {
    const m = mesh.current
    if (!m) return
    const t = animated ? clock.elapsedTime : 0
    for (let i = 0; i < count; i++) {
      dummy.position.set(Math.sin(t * 0.05 + i) * 4, 0.7 + (i % 3) * 0.4, 8 + i * 6.5)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(1, 1, 1)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    }
    m.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <planeGeometry args={[90, 2.4]} />
      <meshBasicMaterial color={C.smoke} transparent opacity={0.06} depthWrite={false} />
    </instancedMesh>
  )
}

export function Moon() {
  return (
    <group position={[-15, 14, -32]}>
      <mesh position={[0, 0, -0.5]}>
        <circleGeometry args={[6.4, 40]} />
        <meshBasicMaterial color={C.ash} transparent opacity={0.35} fog={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[4.6, 32, 24]} />
        <meshBasicMaterial color={C.bone} fog={false} />
      </mesh>
      {([[-1.2, 1, 4.4, 0.7], [1.5, -0.8, 4.4, 0.5], [0.4, 2, 4.2, 0.35]] as const).map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z - 0.6]}>
          <sphereGeometry args={[r, 12, 8]} />
          <meshBasicMaterial color={C.smoke} fog={false} />
        </mesh>
      ))}
    </group>
  )
}

export function Stars({ count = 140 }: { count?: number }) {
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const th = Math.random() * Math.PI
      const ph = Math.random() * Math.PI * 2
      const r = 85
      a[i * 3] = Math.cos(ph) * Math.sin(th) * r
      a[i * 3 + 1] = 10 + Math.abs(Math.cos(th)) * r * 0.7
      a[i * 3 + 2] = -Math.abs(Math.sin(ph) * Math.sin(th)) * r - 15
    }
    return a
  }, [count])
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={C.bone} size={2.2} sizeAttenuation={false} fog={false} />
    </points>
  )
}

/** "For Sale" sign. Text is drawn to a canvas so no font files are fetched at runtime. */
export function Sign() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 256
    c.height = 128
    return new CanvasTexture(c)
  }, [])
  useEffect(() => {
    let live = true
    const draw = () => {
      const c = tex.image as HTMLCanvasElement
      const g = c.getContext('2d')
      if (!g || !live) return
      g.fillStyle = C.bone
      g.fillRect(0, 0, 256, 128)
      g.strokeStyle = C.void
      g.lineWidth = 8
      g.strokeRect(4, 4, 248, 120)
      g.fillStyle = C.bloodDry
      g.textAlign = 'center'
      g.font = '700 46px Domine, Georgia, serif'
      g.fillText('FOR SALE', 128, 62)
      g.fillStyle = C.void
      g.font = '700 22px "Space Mono", monospace'
      g.fillText('MUST LOVE GHOSTS', 128, 98)
      tex.needsUpdate = true
    }
    draw()
    void document.fonts?.ready.then(draw)
    return () => {
      live = false
    }
  }, [tex])
  return (
    <group position={[5.2, 0, 5.6]} rotation={[0, -0.35, 0.06]}>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 1.8, 6]} />
        <Toon color={C.crust} />
      </mesh>
      <mesh position={[0, 1.7, 0.05]}>
        <boxGeometry args={[1.9, 0.95, 0.1]} />
        <meshBasicMaterial map={tex} />
        <Ink thickness={0.04} />
      </mesh>
    </group>
  )
}
