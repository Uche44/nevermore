import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { DOOR_POSE, cameraPose, withEnter } from './cameraPath'

const finite = (v: readonly number[]) => v.every(Number.isFinite)
const dist = (a: readonly number[], b: readonly number[]) => Math.hypot(...a.map((x, i) => x - (b[i] ?? 0)))

describe('cameraPath', () => {
  it('starts close and low, ends far away', () => {
    expect(cameraPose(0).position[2]).toBeLessThan(20)
    expect(cameraPose(1).position[2]).toBeGreaterThanOrEqual(55)
  })

  it('PBT: any input (including NaN and out-of-range) gives a finite, bounded pose', () => {
    fc.assert(
      fc.property(fc.double({ noNaN: false }), (p) => {
        const { position, target } = cameraPose(p)
        return finite(position) && finite(target) && position[2] >= 5 && position[2] <= 70 && position[1] > 0
      }),
    )
  })

  it('PBT: path is continuous (small step in progress means small move)', () => {
    fc.assert(
      fc.property(fc.double({ min: 0, max: 0.999, noNaN: true }), (p) => {
        const a = cameraPose(p).position
        const b = cameraPose(p + 0.001).position
        return dist(a, b) < 0.6
      }),
    )
  })

  it('PBT: scrolling down never moves the camera closer (dolly only goes back)', () => {
    fc.assert(
      fc.property(fc.double({ min: 0, max: 1, noNaN: true }), fc.double({ min: 0, max: 1, noNaN: true }), (a, b) => {
        const [lo, hi] = a < b ? [a, b] : [b, a]
        return cameraPose(hi).position[2] >= cameraPose(lo).position[2] - 1e-9
      }),
    )
  })

  it('holds nearly still in the featured and residents sections', () => {
    expect(dist(cameraPose(0.36).position, cameraPose(0.2).position)).toBeLessThan(2.5)
    expect(dist(cameraPose(0.76).position, cameraPose(0.62).position)).toBeLessThan(2.5)
  })

  it('enter blends to the door', () => {
    expect(withEnter(cameraPose(0), 0)).toEqual(cameraPose(0))
    withEnter(cameraPose(0.5), 1).position.forEach((v, i) => expect(v).toBeCloseTo(DOOR_POSE.position[i]!, 9))
  })
})
