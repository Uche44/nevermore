import { useId } from 'react'
import { hourLabel } from '../../lib/ghostSchedule'

interface Props {
  hour: number
  onChange: (hour: number) => void
  spiritsAbout: number
}

/** Hour of the visit. Residents appear only while the hour is inside their active hours. */
export function TimeOfNight({ hour, onChange, spiritsAbout }: Props) {
  const id = useId()
  return (
    <div className="rounded-lg border-2 border-ash bg-crypt p-3">
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 font-mono text-[11px] font-bold uppercase tracking-wider text-smoke">
        <span>What time shall we visit?</span>
        <span className="text-sm text-bone">{hourLabel(hour)}</span>
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={23}
        step={1}
        value={hour}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={`${hourLabel(hour)}, ${spiritsAbout} ${spiritsAbout === 1 ? 'spirit' : 'spirits'} about`}
        className="mt-2 w-full cursor-pointer accent-[#6E1416]"
      />
      <p className="mt-1 font-mono text-xs text-smoke">
        {spiritsAbout === 0 ? 'The house is holding its breath.' : `${spiritsAbout} ${spiritsAbout === 1 ? 'spirit is' : 'spirits are'} about.`}
      </p>
    </div>
  )
}
