import { Link, NavLink, Outlet } from 'react-router-dom'
import { sound } from '../audio/SoundManager'
import { useSoundUnlocked } from '../audio/useSound'
import { Atmosphere } from './Atmosphere'
import { useSettings } from './SettingsContext'

function FaintToggle() {
  const { faint, setFaint } = useSettings()
  return (
    <button
      type="button"
      role="switch"
      aria-checked={faint}
      onClick={() => setFaint(!faint)}
      className="press flex cursor-pointer items-center gap-2 rounded-lg border-2 border-ash bg-crypt px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase leading-tight tracking-wider text-bone shadow-cel"
    >
      <span className="text-left">
        Faint of
        <br />
        heart
      </span>
      {/* iron gate slot with a jack-o'-lantern knob; turns into a cheerful rot knob when on */}
      <span className="relative inline-block h-7 w-12 rounded-full border-2 border-ash bg-void" aria-hidden="true">
        <span
          className={`absolute top-0.5 flex size-5 items-center justify-center rounded-full border-2 border-void transition-all duration-150 ${
            faint ? 'left-[1.45rem] bg-rot' : 'left-0.5 bg-candle'
          }`}
        >
          <svg viewBox="0 0 10 10" width="12" height="12">
            {faint ? (
              <>
                <circle cx="3.2" cy="4" r="0.9" fill="var(--void)" />
                <circle cx="6.8" cy="4" r="0.9" fill="var(--void)" />
                <path d="M2.8 6q2.2 2 4.4 0" fill="none" stroke="var(--void)" strokeWidth="0.9" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M2 4.8 3.3 3l1.2 1.800ZM5.5 4.8 6.7 3 8 4.800Z" fill="var(--void)" />
                <path d="M2.5 7l1.2-0.8 1.3 0.8 1.3-0.8 1.2 0.8" fill="none" stroke="var(--void)" strokeWidth="0.8" strokeLinejoin="round" />
              </>
            )}
          </svg>
        </span>
      </span>
      <span className="sr-only">{faint ? 'Faint of Heart mode is on' : 'Faint of Heart mode is off'}</span>
    </button>
  )
}

function MuteButton() {
  const { muted, setMuted } = useSettings()
  const unlocked = useSoundUnlocked()
  const off = !unlocked || muted
  const label = !unlocked ? 'Turn sound on' : muted ? 'Unmute sound' : 'Mute sound'
  async function onClick() {
    if (!unlocked) {
      await sound.unlock()
      setMuted(false)
      return
    }
    setMuted(!muted)
  }
  return (
    <button
      type="button"
      aria-pressed={unlocked ? muted : undefined}
      aria-label={label}
      onClick={onClick}
      className="press flex cursor-pointer items-center gap-2 rounded-lg border-2 border-ash bg-crypt px-2.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-bone shadow-cel"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor" />
        {off ? <path d="m17 9 5 6m0-6-5 6" /> : <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12" />}
      </svg>
      <span>{!unlocked ? 'Sound off' : muted ? 'Silent' : 'Sound on'}</span>
    </button>
  )
}

const navCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-1.5 font-display text-sm font-semibold ${isActive ? 'bg-blood-dry text-bone' : 'text-bone hover:text-blood-wet'}`

export function Layout() {
  return (
    <>
      <Atmosphere />
      <a href="#main" className="skip-link">Skip to the haunting</a>
      <header className="relative border-b-2 border-crust bg-crypt">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-10">
          <Link to="/" className="flex items-center gap-2 text-bone">
            <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
              <path d="M3 27V14l12-9 12 9v13Z" fill="var(--ash)" stroke="var(--void)" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M1 15 15 3l14 12" fill="none" stroke="var(--blood-dry)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="12" y="16" width="6" height="8" rx="1" fill="var(--candle)" stroke="var(--void)" strokeWidth="2" />
            </svg>
            <span className="font-logo text-2xl leading-none">Nevermore Estates</span>
          </Link>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-1">
            <NavLink to="/" end className={navCls}>Foyer</NavLink>
            <NavLink to="/listings" className={navCls}>Hauntings</NavLink>
            <NavLink to="/viewing" className={navCls}>Book a viewing</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <MuteButton />
            <FaintToggle />
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="mt-24 border-t-2 border-crust bg-void">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 md:grid-cols-2 md:px-10">
          <div>
            <p className="font-logo text-2xl">Nevermore Estates</p>
            <p className="mt-2 max-w-md text-smoke">Some homes are never really empty. We are only licensed to sell the ones that admit it.</p>
          </div>
          <p className="font-mono text-xs leading-5 text-smoke md:text-right">
            © 1887 to 2026 Nevermore Estates. Not responsible for apparitions, icy drafts, unexplained organ music or missing tenants.
          </p>
          <p className="font-mono text-xs leading-5 text-smoke md:col-span-2">
            Whisper sound effect generated with{' '}
            <a href="https://elevenlabs.io" target="_blank" rel="noreferrer" className="underline decoration-ash underline-offset-4 hover:text-bone">
              ElevenLabs (elevenlabs.io)
            </a>
            .
          </p>
        </div>
      </footer>
    </>
  )
}
