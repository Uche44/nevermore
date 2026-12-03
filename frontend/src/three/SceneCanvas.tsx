import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { cameraPose, withEnter } from '../lib/cameraPath'
import { Bats, FogLayers, Moon, Sign, Stars } from './Extras'
import { Manor } from './Manor'
import { C } from './colors'
import { sceneState } from './scrollStore'

const STATIC_PROGRESS = 0.12

function CameraRig({ animated }: { animated: boolean }) {
  const { camera, invalidate } = useThree()
  const smoothed = useRef(animated ? sceneState.progress : STATIC_PROGRESS)

  useFrame((_, delta) => {
    if (animated) {
      smoothed.current += (sceneState.progress - smoothed.current) * (1 - Math.exp(-5 * Math.min(delta, 0.1)))
    }
    const pose = withEnter(cameraPose(animated ? smoothed.current : STATIC_PROGRESS), animated ? sceneState.enter : 0)
    camera.position.set(...pose.position)
    camera.lookAt(...pose.target)
  })

  useEffect(() => {
    if (!animated) invalidate()
  }, [animated, invalidate])
  return null
}

/** Reports when the first ~1.5 seconds of frames average slower than ~22 fps. */
export function PerfGuard({ onSlow }: { onSlow: () => void }) {
  const n = useRef(0)
  const total = useRef(0)
  const done = useRef(false)
  useFrame((_, delta) => {
    if (done.current) return
    n.current += 1
    if (n.current <= 20) return // warm-up (shader compile)
    total.current += delta
    if (n.current === 90) {
      done.current = true
      if (total.current / 70 > 0.045) onSlow()
    }
  })
  return null
}

interface Props {
  animated: boolean
  onSlow: () => void
}

export function SceneCanvas({ animated, onSlow }: Props) {
  const [visible, setVisible] = useState(() => !document.hidden)
  useEffect(() => {
    const on = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ fov: 45, near: 0.1, far: 220, position: [3, 1.4, 10] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      frameloop={animated && visible ? 'always' : 'demand'}
      onCreated={({ gl }) => gl.setClearColor(C.void)}
      aria-hidden="true"
    >
      <fog attach="fog" args={[C.void, 28, 125]} />
      <ambientLight intensity={1.6} color={C.bone} />
      <directionalLight position={[-14, 14, 10]} intensity={2.6} color={C.bone} />
            <Stars />
      <Moon />
      <Manor animated={animated} />
      <Sign />
      <Bats animated={animated} />
      <FogLayers animated={animated} />
      <CameraRig animated={animated} />
      {animated && <PerfGuard onSlow={onSlow} />}
    </Canvas>
  )
}
