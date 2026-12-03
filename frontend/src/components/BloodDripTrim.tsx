/** Dripping trim for card tops. Decorative, hidden in Faint of Heart mode, never placed over text. */
export function BloodDripTrim({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`blood-drip pointer-events-none absolute inset-x-0 top-0 w-full ${className}`}
      viewBox="0 0 300 30"
      preserveAspectRatio="none"
      height="22"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 0h300v9c-6 0-9 3-11 7-2 5-3 11-8 11s-6-6-7-11c-1-4-4-7-9-7-6 0-8 4-10 9-1 4-3 8-7 8s-6-5-7-9-3-8-8-8c-7 0-9 5-10 10-1 4-3 7-7 7s-6-4-7-8-3-9-9-9c-8 0-9 6-11 11-2 4-4 6-7 6s-6-5-7-9c-1-5-4-8-10-8-7 0-9 5-11 10-1 3-3 6-6 6s-6-4-7-8-4-9-10-9c-6 0-8 4-10 8-2 5-3 9-7 9s-6-5-8-10c-1-4-4-7-9-7-5 0-7 3-9 7-2 5-3 10-7 10-3 0-5-4-6-8-1-5-3-9-9-9-3 0-6 1-7 3Z"
        fill="var(--blood-dry)"
        stroke="var(--rust)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}
