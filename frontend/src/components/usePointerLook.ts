import { useEffect, useRef, type RefObject } from 'react'

type Listener = (x: number, y: number) => void

const listeners = new Set<Listener>()
let frame = 0
let px = 0
let py = 0

function onMove(e: PointerEvent): void {
  px = e.clientX
  py = e.clientY
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    listeners.forEach((l) => l(px, py))
  })
}

/** One shared pointer listener for every watcher on the page, throttled to one call per animation frame. */
function subscribe(l: Listener): () => void {
  if (listeners.size === 0) window.addEventListener('pointermove', onMove)
  listeners.add(l)
  return () => {
    listeners.delete(l)
    if (listeners.size === 0) {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
      frame = 0
    }
  }
}

const snap = (n: number) => Math.round(n * 2) / 2

/**
 * Report where the pointer is relative to an element, as a look direction up to `max` units, snapped to half units.
 * `onLook` only fires when the snapped value changes, so many watchers cost almost nothing while the pointer is far away or still.
 */
export function usePointerLook(ref: RefObject<Element | null>, enabled: boolean, max: number, onLook: (x: number, y: number) => void): void {
  const cb = useRef(onLook)
  useEffect(() => {
    cb.current = onLook
  })
  useEffect(() => {
    if (!enabled) return
    let lx = 0
    let ly = 0
    return subscribe((x, y) => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const dx = x - (r.left + r.width / 2)
      const dy = y - (r.top + r.height / 2)
      const len = Math.hypot(dx, dy) || 1
      const k = Math.min(1, len / 200)
      const nx = snap((dx / len) * max * k)
      const ny = snap((dy / len) * max * k)
      if (nx === lx && ny === ly) return
      lx = nx
      ly = ny
      cb.current(nx, ny)
    })
  }, [enabled, max, ref])
}
