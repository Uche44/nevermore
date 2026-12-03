import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentRef, type ComponentType } from 'react'
import { PerspectiveCamera } from 'three'
import { SCARE_DURATION_MS } from '../../lib/jumpScare'
import {
  ROOM_D,
  getRoom,
  houseBounds,
  roomOrigin,
  type HouseLayout,
  type PlacedGhost,
} from '../../lib/houseLayouts'
import { BlackwoodExterior } from '../houses/BlackwoodExterior'
import { HollowmereExterior } from '../houses/HollowmereExterior'
import { GallowsRowExterior } from '../houses/GallowsRowExterior'
import { MarrowPointExterior } from '../houses/MarrowPointExterior'
import { SaintEmberExterior } from '../houses/SaintEmberExterior'
import { C } from '../colors'
import { PerfGuard } from '../SceneCanvas'
import { GhostSprite } from './GhostSprite'
import { Room } from './Room'

export type HouseView = 'exterior' | 'dollhouse' | 'room'

const EXTERIORS: Record<string, ComponentType<{ animated: boolean }>> = {
  'blackwood-manor': BlackwoodExterior,
  'hollowmere-cottage': HollowmereExterior,
  'saint-ember-chapel': SaintEmberExterior,
  'marrow-point-lighthouse': MarrowPointExterior,
  'gallows-row-townhouse': GallowsRowExterior,
}

export interface ScareEvent {
  ghostId: string
  nonce: number
}

interface Props {
  layout: HouseLayout
  ghosts: PlacedGhost[]
  view: HouseView
  roomId: string | null
  faint: boolean
  animated: boolean
  selectedGhostId: string | null
  scare: ScareEvent | null
  onPickRoom: (roomId: string) => void
  onSelectGhost: (residentId: string) => void
  onGhostHover: () => void
  onSlow: () => void
}

type Vec3 = [number, number, number]
const EYE_HEIGHT = 1.5
const YAW_LIMIT = 0.8
const PITCH_MIN = -0.35
const PITCH_MAX = 0.45

function roomEye(origin: Vec3): Vec3 {
  return [origin[0], origin[1] + EYE_HEIGHT, origin[2] + ROOM_D / 2 - 0.4]
}

/** Camera: orbit outside and in the cutaway, a limited look-around inside a room. Cuts are hidden by the page's curtain. */
function Rig({ layout, view, roomId, animated, scareAt }: { layout: HouseLayout; view: HouseView; roomId: string | null; animated: boolean; scareAt: number | null }) {
  const { camera, gl, clock } = useThree()
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  const look = useRef({ yaw: 0, pitch: 0, ty: 0, tp: 0, since: 0 })
  const bounds = useMemo(() => houseBounds(layout), [layout])
  const room = roomId ? getRoom(layout, roomId) : undefined
  const origin = room ? roomOrigin(layout, room) : undefined

  useLayoutEffect(() => {
    const c = controls.current
    const cam = camera instanceof PerspectiveCamera ? camera : null
    if (!cam) return
    if (view === 'exterior') {
      cam.fov = 45
      cam.position.set(5, 5.5, 18)
      c?.target.set(0, 3.2, 0)
    } else if (view === 'dollhouse') {
      cam.fov = 40
      // Back off far enough that tall houses (four floors) fit with room for labels.
      const fit = (bounds.size[1] + 2.5) / (2 * Math.tan((40 / 2) * (Math.PI / 180)))
      cam.position.set(0, bounds.center[1] + 1.2, Math.max(17.5, fit))
      c?.target.set(...bounds.center)
    } else if (origin) {
      cam.fov = 62
      look.current = { yaw: 0, pitch: 0, ty: 0, tp: 0, since: clock.elapsedTime }
    }
    cam.updateProjectionMatrix()
    c?.update()
  }, [view, origin, bounds, camera, clock])

  useEffect(() => {
    if (view !== 'room') return
    const el = gl.domElement
    el.style.touchAction = 'none'
    let drag: { x: number; y: number } | null = null
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY }
      el.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (!drag) return
      look.current.ty = clamp(look.current.ty - (e.clientX - drag.x) * 0.005, -YAW_LIMIT, YAW_LIMIT)
      look.current.tp = clamp(look.current.tp + (e.clientY - drag.y) * 0.004, PITCH_MIN, PITCH_MAX)
      drag = { x: e.clientX, y: e.clientY }
    }
    const up = () => {
      drag = null
    }
    const key = (e: KeyboardEvent) => {
      const t = e.target
      if (t instanceof HTMLInputElement || t instanceof HTMLSelectElement || t instanceof HTMLTextAreaElement) return
      const step = 0.18
      if (e.key === 'ArrowLeft') look.current.ty = clamp(look.current.ty - step, -YAW_LIMIT, YAW_LIMIT)
      else if (e.key === 'ArrowRight') look.current.ty = clamp(look.current.ty + step, -YAW_LIMIT, YAW_LIMIT)
      else if (e.key === 'ArrowUp') look.current.tp = clamp(look.current.tp + step / 2, PITCH_MIN, PITCH_MAX)
      else if (e.key === 'ArrowDown') look.current.tp = clamp(look.current.tp - step / 2, PITCH_MIN, PITCH_MAX)
      else return
      e.preventDefault()
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    window.addEventListener('keydown', key)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      window.removeEventListener('keydown', key)
      el.style.touchAction = ''
    }
  }, [view, gl])

  useFrame(({ clock: c }, delta) => {
    if (view !== 'room' || !origin) return
    const l = look.current
    const k = animated ? 1 - Math.exp(-8 * Math.min(delta, 0.1)) : 1
    l.yaw += (l.ty - l.yaw) * k
    l.pitch += (l.tp - l.pitch) * k
    const eye = roomEye(origin)
    // Dolly in on entry (skipped with reduced motion or Faint of Heart, which turn `animated` off).
    const age = c.elapsedTime - l.since
    const dolly = animated ? Math.max(0, 1 - age / 0.9) ** 2 * 1.6 : 0
    let sx = 0
    let sy = 0
    if (scareAt !== null) {
      const left = 1 - (performance.now() - scareAt) / SCARE_DURATION_MS
      if (left > 0) {
        sx = (Math.random() - 0.5) * 0.08 * left
        sy = (Math.random() - 0.5) * 0.08 * left
      }
    }
    camera.position.set(eye[0] + sx, eye[1] + sy, eye[2] + dolly)
    const cp = Math.cos(l.pitch)
    camera.lookAt(eye[0] + Math.sin(l.yaw) * cp, eye[1] + Math.sin(l.pitch), eye[2] + dolly - Math.cos(l.yaw) * cp)
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enabled={view !== 'room'}
      enablePan={false}
      enableDamping={animated}
      dampingFactor={0.08}
      minDistance={view === 'exterior' ? 10 : 10}
      maxDistance={view === 'exterior' ? 30 : 30}
      minPolarAngle={view === 'exterior' ? 0.5 : 1.1}
      maxPolarAngle={view === 'exterior' ? 1.55 : 1.75}
      minAzimuthAngle={view === 'dollhouse' ? -0.7 : -Infinity}
      maxAzimuthAngle={view === 'dollhouse' ? 0.7 : Infinity}
    />
  )
}

export function HouseScene({ layout, ghosts, view, roomId, faint, animated, selectedGhostId, scare, onPickRoom, onSelectGhost, onGhostHover, onSlow }: Props) {
  const [visible, setVisible] = useState(() => !document.hidden)
  const [hoverRoom, setHoverRoom] = useState<string | null>(null)
  useEffect(() => {
    const on = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])

  const inside = view === 'room'
  const Exterior = EXTERIORS[layout.propertyId]
  const rooms = inside ? layout.rooms.filter((r) => r.id === roomId) : layout.rooms
  const shownGhosts = inside ? ghosts.filter((g) => g.roomId === roomId) : ghosts
  const scareAt = useMemo(() => (scare ? performance.now() : null), [scare])
  const countByRoom = useMemo(() => {
    const m = new Map<string, number>()
    for (const g of ghosts) m.set(g.roomId, (m.get(g.roomId) ?? 0) + 1)
    return m
  }, [ghosts])

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ fov: 45, near: 0.1, far: 220, position: [5, 5.5, 18] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      frameloop={visible ? 'always' : 'never'}
      onCreated={({ gl }) => gl.setClearColor(C.void)}
      aria-hidden="true"
    >
      {view === 'exterior' && <fog attach="fog" args={[C.void, 28, 125]} />}
      <ambientLight intensity={view === 'exterior' ? 1.6 : faint ? 1.7 : 1.05} color={faint ? '#F3E3C0' : C.bone} />
      <directionalLight position={[-6, 10, 14]} intensity={view === 'exterior' ? 2.6 : faint ? 1.6 : 1.1} color={faint ? '#F3E3C0' : C.bone} />

      {view === 'exterior' && Exterior && <Exterior animated={animated} />}

      {view !== 'exterior' &&
        rooms.map((r) => {
          const origin = roomOrigin(layout, r)
          return (
            <Room
              key={r.id}
              room={r}
              origin={origin}
              lit={inside || hoverRoom === r.id}
              hovered={!inside && hoverRoom === r.id}
              pickable={!inside}
              showLabel={!inside}
              animated={animated}
              label={r.label.replace(/^The /, '')}
              ghostCount={countByRoom.get(r.id) ?? 0}
              onPick={() => onPickRoom(r.id)}
              onHover={(over) => setHoverRoom(over ? r.id : null)}
            />
          )
        })}

      {view !== 'exterior' &&
        shownGhosts.map((g) => {
          const room = getRoom(layout, g.roomId)
          if (!room) return null
          const o = roomOrigin(layout, room)
          const pos: Vec3 = [o[0] + g.anchor[0], o[1] + 1.15, o[2] + g.anchor[1]]
          const eye = roomEye(o)
          const toEye: Vec3 = [(eye[0] - pos[0]) * 0.85, (eye[1] - pos[1]) * 0.85, (eye[2] - pos[2]) * 0.85]
          return (
            <GhostSprite
              key={g.resident.id}
              temperament={g.resident.temperament}
              position={pos}
              friendly={faint}
              animated={animated}
              selected={selectedGhostId === g.resident.id}
              scareNonce={scare && scare.ghostId === g.resident.id ? scare.nonce : null}
              lungeTo={toEye}
              onSelect={() => onSelectGhost(g.resident.id)}
              onHover={onGhostHover}
            />
          )
        })}

      <Rig layout={layout} view={view} roomId={roomId} animated={animated} scareAt={scareAt} />
      {animated && <PerfGuard onSlow={onSlow} />}
    </Canvas>
  )
}
