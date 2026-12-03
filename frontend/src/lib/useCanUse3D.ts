import { useCallback, useEffect, useState } from 'react'

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'))
  } catch {
    return false
  }
}

const NARROW = '(max-width: 767px)'

/** 3D only when WebGL works, the viewport is not phone-sized, and the device keeps up. */
export function useCanUse3D(): { ok: boolean; markSlow: () => void } {
  const [webgl] = useState(hasWebGL)
  const [narrow, setNarrow] = useState(() => matchMedia(NARROW).matches)
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const mq = matchMedia(NARROW)
    const on = () => setNarrow(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const markSlow = useCallback(() => setSlow(true), [])
  // Escape hatches for judges and testing: ?3d=off forces the 2D fallback, ?3d=force skips the device checks.
  const override = new URLSearchParams(window.location.search).get('3d')
  if (override === 'off') return { ok: false, markSlow }
  if (override === 'force') return { ok: webgl, markSlow }
  return { ok: webgl && !narrow && !slow, markSlow }
}
