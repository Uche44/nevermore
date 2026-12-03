import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { sound } from '../audio/SoundManager'
import { DEFAULT_SETTINGS, motionAllowed, type Settings } from '../lib/settings'

const KEY = 'nevermore.settings.v1'

interface Ctx extends Settings {
  motion: boolean
  setFaint: (v: boolean) => void
  setMuted: (v: boolean) => void
}

const SettingsCtx = createContext<Ctx | null>(null)

function load(): Pick<Settings, 'faint' | 'muted'> {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { faint: false, muted: false }
    const o: unknown = JSON.parse(raw)
    if (typeof o === 'object' && o !== null) {
      const r = o as Record<string, unknown>
      return { faint: r.faint === true, muted: r.muted === true }
    }
  } catch {
    /* ignore corrupt storage */
  }
  return { faint: false, muted: false }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState(load)
  const [reducedMotion, setReduced] = useState(
    () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (typeof matchMedia !== 'function') return
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const settings: Settings = { ...DEFAULT_SETTINGS, ...saved, reducedMotion }
  const motion = motionAllowed(settings)

  useEffect(() => {
    sound.setSettings({ faint: saved.faint, muted: saved.muted, reducedMotion })
  }, [saved.faint, saved.muted, reducedMotion])

  useEffect(() => {
    const el = document.documentElement
    el.dataset.faint = saved.faint ? 'on' : 'off'
    el.dataset.motion = motion ? 'on' : 'off'
  }, [saved.faint, motion])

  const persist = useCallback((next: typeof saved) => {
    setSaved(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* storage may be unavailable */
    }
  }, [])

  const value = useMemo<Ctx>(
    () => ({
      ...settings,
      motion,
      setFaint: (faint) => persist({ ...saved, faint }),
      setMuted: (muted) => persist({ ...saved, muted }),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [saved, reducedMotion, motion, persist],
  )
  return <SettingsCtx.Provider value={value}>{children}</SettingsCtx.Provider>
}

export function useSettings(): Ctx {
  const c = useContext(SettingsCtx)
  if (!c) throw new Error('useSettings must be used inside SettingsProvider')
  return c
}
