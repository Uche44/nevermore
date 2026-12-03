import { useEffect, useRef } from 'react'
import { useMotionAllowed } from './useMotionAllowed'

/** Reseed rate for the boiling-line filter (frames per second). 8 to 12 per the design system. */
export const BOIL_FPS = 10

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"

/** Film grain, vignette, and the shared "boiling line" SVG filter used by illustrations and ghosts. */
export function Atmosphere() {
  const motion = useMotionAllowed()
  const turb = useRef<SVGFETurbulenceElement>(null)

  useEffect(() => {
    if (!motion) return
    let seed = 1
    const id = window.setInterval(() => {
      if (document.hidden) return
      seed = (seed % 8) + 1
      turb.current?.setAttribute('seed', String(seed))
    }, 1000 / BOIL_FPS)
    return () => window.clearInterval(id)
  }, [motion])

  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <filter id="boil" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.035" numOctaves="1" seed="1" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div aria-hidden="true" className={`grain pointer-events-none fixed inset-0 z-40 ${motion ? 'grain-anim' : ''}`} style={{ backgroundImage: GRAIN }} />
      <div aria-hidden="true" className="vignette pointer-events-none fixed inset-0 z-40" />
    </>
  )
}
