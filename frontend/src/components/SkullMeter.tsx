interface Props {
  level: number
  max?: number
  size?: number
  /** Accessible label prefix. */
  label?: string
}

function Skull({ filled, size }: { filled: boolean; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2.5c-5 0-8.2 3.4-8.2 7.7 0 2.7 1.3 4.4 3 5.6V19a1.6 1.6 0 0 0 1.6 1.6h1.2V18h1.4v2.6h2.4V18h1.4v2.6h1.2A1.6 1.6 0 0 0 17.6 19v-3.2c1.7-1.2 3-2.9 3-5.6 0-4.3-3.2-7.7-8.6-7.7Z"
        fill={filled ? 'var(--bone)' : 'var(--ash)'}
        stroke="var(--void)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="8.6" cy="11" r="2" fill={filled ? 'var(--candle)' : 'var(--crust)'} stroke="var(--void)" strokeWidth="1" />
      <circle cx="15.4" cy="11" r="2" fill={filled ? 'var(--candle)' : 'var(--crust)'} stroke="var(--void)" strokeWidth="1" />
    </svg>
  )
}

export function SkullMeter({ level, max = 5, size = 20, label = 'Scare level' }: Props) {
  return (
    <span role="img" aria-label={`${label}: ${level} of ${max}`} className="inline-flex gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <Skull key={i} filled={i < level} size={size} />
      ))}
    </span>
  )
}
