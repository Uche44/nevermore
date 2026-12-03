import { Outlines } from '@react-three/drei'
import { useMemo } from 'react'
import { DataTexture, NearestFilter, RedFormat } from 'three'
import { C } from './colors'

let gradient: DataTexture | null = null

/** 3-step gradient map: hard-edged cel shading. */
export function toonGradient(): DataTexture {
  if (!gradient) {
    gradient = new DataTexture(new Uint8Array([120, 195, 255]), 3, 1, RedFormat)
    gradient.minFilter = NearestFilter
    gradient.magFilter = NearestFilter
    gradient.needsUpdate = true
  }
  return gradient
}

export function Toon({ color, fog = true }: { color: string; fog?: boolean }) {
  const map = useMemo(toonGradient, [])
  return <meshToonMaterial color={color} gradientMap={map} fog={fog} />
}

/** Ink outline (inverted hull). Use inside a <mesh>. */
export function Ink({ thickness = 0.14 }: { thickness?: number }) {
  return <Outlines thickness={thickness} color={C.void} />
}
