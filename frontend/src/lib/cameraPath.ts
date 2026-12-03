export type Vec3 = readonly [number, number, number]
export interface CameraPose {
  position: Vec3
  target: Vec3
}

/** Scroll progress 0..1 -> camera pose. Plateaus keep the camera nearly still in the normal-scroll sections. */
const KEYS: ReadonlyArray<{ at: number; pose: CameraPose }> = [
  { at: 0.0, pose: { position: [5.5, 2.2, 19], target: [-3.6, 3.2, 0] } }, // hero: close and low, house on the right
  { at: 0.2, pose: { position: [0.5, 3.2, 26], target: [-1.5, 3, 0] } }, // dolly back
  { at: 0.36, pose: { position: [1.7, 3.6, 27], target: [-1.5, 3, 0] } }, // featured: hold, slight drift
  { at: 0.62, pose: { position: [0, 5.5, 42], target: [0, 3, 0] } }, // five properties: dolly back again
  { at: 0.76, pose: { position: [-1.2, 5.9, 43], target: [0, 3, 0] } }, // residents: hold
  { at: 1.0, pose: { position: [0, 9, 56], target: [0, -7.5, 0] } }, // final wide shot
]

export const DOOR_POSE: CameraPose = { position: [0.4, 1.3, 5], target: [0.4, 1.2, 2] }

const clamp01 = (n: number) => (Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0)
const smooth = (t: number) => t * t * (3 - 2 * t)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mixV = (a: Vec3, b: Vec3, t: number): Vec3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]

export function cameraPose(progress: number): CameraPose {
  const p = clamp01(progress)
  for (let i = 1; i < KEYS.length; i++) {
    const a = KEYS[i - 1]!
    const b = KEYS[i]!
    if (p <= b.at) {
      const t = smooth((p - a.at) / (b.at - a.at))
      return { position: mixV(a.pose.position, b.pose.position, t), target: mixV(a.pose.target, b.pose.target, t) }
    }
  }
  return KEYS[KEYS.length - 1]!.pose
}

/** Blend toward the front door for the "Enter if you dare" zoom. enter: 0 = scroll path, 1 = at the door. */
export function withEnter(pose: CameraPose, enter: number): CameraPose {
  const t = smooth(clamp01(enter))
  return { position: mixV(pose.position, DOOR_POSE.position, t), target: mixV(pose.target, DOOR_POSE.target, t) }
}
