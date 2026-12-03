import { Html } from '@react-three/drei'
import { useMemo } from 'react'
import { BoxGeometry, EdgesGeometry } from 'three'
import { ROOM_D, ROOM_H, roomWidth, type RoomSpec } from '../../lib/houseLayouts'
import { C } from '../colors'
import { Toon } from '../toon'
import { PropMesh } from './kit'

interface Props {
  room: RoomSpec
  origin: [number, number, number]
  /** Lit rooms show their candle and cast amber light. Only one room is lit at a time. */
  lit: boolean
  hovered: boolean
  /** In the cutaway, rooms are clickable. Inside a room they are not. */
  pickable: boolean
  showLabel: boolean
  animated: boolean
  label: string
  ghostCount: number
  onPick: () => void
  onHover: (over: boolean) => void
}

const T = 0.12

/** A room shell with its front wall removed, plus its props. */
export function Room({ room, origin, lit, hovered, pickable, showLabel, animated, label, ghostCount, onPick, onHover }: Props) {
  const w = roomWidth(room)
  const edges = useMemo(() => new EdgesGeometry(new BoxGeometry(w, ROOM_H, ROOM_D)), [w])
  return (
    <group position={origin}>
      {/* floor, ceiling, back and side walls */}
      <mesh position={[0, -T / 2, 0]}>
        <boxGeometry args={[w + T * 2, T, ROOM_D + T]} />
        <Toon color={C.crypt} />
      </mesh>
      <mesh position={[0, ROOM_H + T / 2, 0]}>
        <boxGeometry args={[w + T * 2, T, ROOM_D + T]} />
        <Toon color={C.crypt} />
      </mesh>
      <mesh position={[0, ROOM_H / 2, -ROOM_D / 2 + T / 2]}>
        <boxGeometry args={[w, ROOM_H, T]} />
        <Toon color={room.wall} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (w / 2 + T / 2), ROOM_H / 2, 0]}>
          <boxGeometry args={[T, ROOM_H, ROOM_D + T]} />
          <Toon color={C.crypt} />
        </mesh>
      ))}
      {/* skirting board gives the back wall some depth */}
      <mesh position={[0, 0.18, -ROOM_D / 2 + T + 0.02]}>
        <boxGeometry args={[w, 0.36, 0.06]} />
        <Toon color={C.crust} />
      </mesh>

      {room.props.map((p, i) => (
        <PropMesh key={`${p.kind}${i}`} spec={p} lit={lit} animated={animated} />
      ))}

      {pickable && (
        <mesh
          position={[0, ROOM_H / 2, ROOM_D / 2]}
          onClick={(e) => {
            if (e.delta > 6) return
            e.stopPropagation()
            onPick()
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            onHover(true)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            onHover(false)
            document.body.style.cursor = ''
          }}
        >
          <planeGeometry args={[w, ROOM_H]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
      {hovered && (
        <lineSegments geometry={edges} position={[0, ROOM_H / 2, 0]}>
          <lineBasicMaterial color={C.bone} />
        </lineSegments>
      )}
      {showLabel && (
        <Html position={[-w / 2 + 0.15, ROOM_H - 0.15, ROOM_D / 2]} style={{ pointerEvents: 'none' }} zIndexRange={[10, 0]}>
          <span className="whitespace-nowrap rounded border border-ash bg-void/90 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-bone">
            {label}
            {ghostCount > 0 && <span className="text-smoke"> · {ghostCount}</span>}
          </span>
        </Html>
      )}
    </group>
  )
}
