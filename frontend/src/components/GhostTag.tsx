import type { ReactNode } from 'react'

/** Rot-green pill. Only for harmless or friendly spirits. */
export function GhostTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-void bg-rot px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wide text-ecto">
      <svg width="12" height="13" viewBox="0 0 16 17" aria-hidden="true" focusable="false">
        <path d="M8 1C4.5 1 2.5 3.6 2.5 7v8l2-1.5 1.5 1.5 2-1.5 2 1.5 1.5-1.5 2 1.5V7C13.5 3.6 11.5 1 8 1Z" fill="var(--bone)" stroke="var(--void)" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="6" cy="7" r="1" fill="var(--void)" />
        <circle cx="10" cy="7" r="1" fill="var(--void)" />
      </svg>
      {children}
    </span>
  )
}
