import { bloodRuns, type BloodRun } from '../lib/bloodRuns'

/** Hand the run's numbers to CSS as custom properties (no style-object casts needed). */
function setVars(el: HTMLElement | null, r: BloodRun): void {
  if (!el) return
  const v: Record<string, string> = {
    '--x': `${r.x}%`,
    '--l0': String(r.l0),
    '--l1': String(r.l1),
    '--w': String(r.w),
    '--fall': String(r.fall),
    '--d': `${r.dur}s`,
    '--o': `${-r.offset}s`,
  }
  for (const [k, val] of Object.entries(v)) el.style.setProperty(k, val)
}

/**
 * Blood running down the art from the card trim, one streak per scare level. Each streak creeps down, a bulb swells at its tip, the drop lets go
 * and falls with gravity, and the thread draws back. Place it inside the art box (it clips there, so it never reaches
 * the text below). Hidden in Faint of Heart. A still streak with a hanging bulb when motion is off.
 */
export function BloodRuns({ seed, count }: { seed: string; count: number }) {
  return (
    <div aria-hidden="true" className="blood-drip blood-runs">
      {bloodRuns(seed, count).map((r) => (
        <span key={r.x} className="run" ref={(el) => setVars(el, r)}>
          <span className="run-trail" />
          <span className="run-bulb" />
          <span className="run-fall" />
        </span>
      ))}
    </div>
  )
}
