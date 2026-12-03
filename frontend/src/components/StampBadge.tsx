import { useEffect, useRef, useState } from 'react'
import { sound } from '../audio/SoundManager'

/** Rotated "Certified cursed" stamp. Lands with a thump when scrolled into view. */
export function StampBadge({ text = 'Certified cursed' }: { text?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [landed, setLanded] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setLanded(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLanded(true)
          sound.play('stamp')
          io.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <span
      ref={ref}
      className={`mt-5 inline-block rounded border-4 border-double border-blood-wet px-2 py-1 font-display text-sm font-bold uppercase tracking-widest text-blood-wet sm:absolute sm:right-4 sm:top-4 sm:mt-0 -rotate-6 ${landed ? 'stamp-land' : 'stamp-wait'}`}
    >
      {text}
    </span>
  )
}
