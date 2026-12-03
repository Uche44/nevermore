import { useId } from 'react'

interface Props {
  checked: boolean
  onChange: (v: boolean) => void
  /** Faint of Heart overrides the choice. */
  blocked: boolean
}

/** Opt-in jump scares. Off by default. Faint of Heart switches them off regardless. */
export function ScareToggle({ checked, onChange, blocked }: Props) {
  const id = useId()
  const on = checked && !blocked
  return (
    <div className="rounded-lg border-2 border-ash bg-crypt p-3">
      <div className="flex items-center justify-between gap-3">
        <span id={id} className="font-mono text-[11px] font-bold uppercase tracking-wider text-smoke">Jump scares</span>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-labelledby={id}
          disabled={blocked}
          onClick={() => onChange(!checked)}
          className="press relative h-7 w-14 cursor-pointer rounded-full border-2 border-ash bg-void disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className={`absolute top-0.5 size-5 rounded-full border-2 border-void transition-[left] duration-150 ${on ? 'left-7 bg-blood-dry' : 'left-0.5 bg-smoke'}`} />
        </button>
      </div>
      <p className="mt-1 font-mono text-xs text-smoke">
        {blocked ? 'Faint of Heart is on. The scares are waiting politely.' : on ? 'They know you are here.' : 'Off. They can wait.'}
      </p>
    </div>
  )
}
