import { useSettings } from './SettingsContext'

/** True only when neither OS reduced motion nor Faint of Heart is on. Every animated component reads this. */
export function useMotionAllowed(): boolean {
  return useSettings().motion
}
