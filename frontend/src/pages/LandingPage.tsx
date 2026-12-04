import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lazy, Suspense, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { sound } from '../audio/SoundManager'
import { Button, ButtonLink } from '../components/Button'
import { Portrait } from '../components/Portrait'
import { HouseIllustration } from '../components/HouseIllustration'
import { PropertyCard } from '../components/PropertyCard'
import { useSettings } from '../components/SettingsContext'
import { useMotionAllowed } from '../components/useMotionAllowed'
import { SkullMeter } from '../components/SkullMeter'
import { formatPrice } from '../lib/dates'
import { PROPERTIES } from '../lib/seed'
import { useCanUse3D } from '../components/useCanUse3D'
import { sceneState } from '../three/scrollStore'

gsap.registerPlugin(ScrollTrigger)

const SceneCanvas = lazy(() => import('../three/SceneCanvas').then((m) => ({ default: m.SceneCanvas })))

const FEATURED = PROPERTIES[0]!
const RESIDENTS = PROPERTIES.flatMap((p) => p.residents.slice(0, 2).map((r) => ({ r, house: p.name, id: p.id }))).slice(0, 8)

const panel = 'rounded-xl border-2 border-crust bg-void/85 shadow-cel'

function Fallback2D() {
  return (
    <div className="absolute inset-0 opacity-30">
      <HouseIllustration id="blackwood-manor" className="absolute inset-0 size-full" decorative />
    </div>
  )
}

export function LandingPage() {
  const { muted } = useSettings()
  const motion = useMotionAllowed()
  const { ok: can3D, markSlow } = useCanUse3D()
  const root = useRef<HTMLDivElement>(null)
  const hero = useRef<HTMLDivElement>(null)
  const featured = useRef<HTMLElement>(null)

  // Scroll progress feeds the camera. Hero text recedes; property cards shrink into the fog.
  useEffect(() => {
    sceneState.progress = 0
    sceneState.enter = 0
    if (!motion) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          sceneState.progress = self.progress
        },
      })
      gsap.to(hero.current, {
        scale: 0.78,
        opacity: 0,
        y: -80,
        ease: 'none',
        scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom 35%', scrub: true },
      })
      gsap.utils.toArray<HTMLElement>('[data-fog-card]').forEach((el) => {
        gsap.to(el, {
          scale: 0.82,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 22%', end: 'bottom top', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [motion])

  // Heartbeat deepens and quickens as you scroll away from the house. Silent in Faint of Heart (see soundAllowed).
  useEffect(() => {
    let timer = 0
    const beat = () => {
      const p = sceneState.progress
      if (p > 0.5 && !document.hidden) sound.play('heartbeat')
      const depth = Math.min(1, Math.max(0, (p - 0.5) / 0.5))
      timer = window.setTimeout(beat, 2600 - depth * 1500)
    }
    timer = window.setTimeout(beat, 2600)
    return () => window.clearTimeout(timer)
  }, [])

  async function enter() {
    await sound.unlock()
    sound.play('creak')
    const target = featured.current
    if (!target) return
    if (!motion || !can3D) {
      target.scrollIntoView({ behavior: motion ? 'smooth' : 'auto' })
      return
    }
    sound.play('whoosh')
    gsap.to(sceneState, {
      enter: 1,
      duration: 1.6,
      ease: 'power2.in',
      onComplete: () => {
        target.scrollIntoView({ behavior: 'auto' })
        gsap.to(sceneState, { enter: 0, duration: 1.4, ease: 'power2.out' })
      },
    })
  }

  return (
    <div ref={root} className="relative">
      <div className="fixed inset-0 -z-10" aria-hidden="true">
        {can3D ? (
          <Suspense fallback={<Fallback2D />}>
            <SceneCanvas animated={motion} onSlow={markSlow} />
          </Suspense>
        ) : (
          <Fallback2D />
        )}
      </div>

      {/* 1. Hero */}
      <section className="flex min-h-[105vh] items-start px-5 pt-[14vh] md:px-10">
        <div ref={hero} className="mx-auto w-full max-w-7xl will-change-transform">
          <div className="max-w-2xl rounded-xl bg-void/70 p-6 md:p-8">
            <p className="font-mono text-xs uppercase tracking-wider text-smoke">Est. 1887 · Five certified hauntings</p>
            <h1 className="mt-3 text-5xl text-bone md:text-7xl">
              Some homes are <span className="italic text-blood-wet">never really</span> empty.
            </h1>
            <p className="mt-5 max-w-lg font-body text-xl text-bone">
              Fully furnished, pre-owned, and move-in ready for the brave. Residents included, at no extra charge.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={enter}>Enter if you dare</Button>
              <ButtonLink to="/listings" variant="plaque">Browse the hauntings</ButtonLink>
            </div>
            <p className="mt-4 font-mono text-[11px] text-smoke">
              {muted ? 'Sound is muted.' : 'Sound plays only after you enter.'} Scroll to step back from the house.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Featured listing: normal scroll, camera holds */}
      <section ref={featured} id="featured" className="flex min-h-screen items-center px-5 py-16 md:px-10" aria-labelledby="feat">
        <div className="mx-auto w-full max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-wider text-smoke">Featured haunted domain</p>
          <h2 id="feat" className="mb-6 mt-1 text-4xl text-bone md:text-5xl">The one that started it all</h2>
          <article className={`${panel} grid overflow-hidden md:grid-cols-2`}>
            <HouseIllustration id={FEATURED.id as 'blackwood-manor'} className="aspect-[3/2] size-full border-b-2 border-void md:border-b-0 md:border-r-2" />
            <div className="flex flex-col gap-4 p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-smoke">Built {FEATURED.builtYear} · {FEATURED.location}</p>
              <h3 className="text-3xl text-bone">{FEATURED.name}</h3>
              <p className="font-display text-3xl font-bold text-bone">{formatPrice(FEATURED.price)}</p>
              <p className="font-body text-lg italic text-bone">“{FEATURED.tagline}”</p>
              <div className="flex items-center gap-3">
                <SkullMeter level={FEATURED.scareLevel} size={24} />
                <span className="font-mono text-xs font-bold text-bone">{FEATURED.ghostCount} resident spirits</span>
              </div>
              <div className="mt-auto"><ButtonLink to={`/properties/${FEATURED.id}`}>Open the file</ButtonLink></div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. The five properties: camera dollies back, cards shrink into fog */}
      <section className="px-5 py-20 md:px-10" aria-labelledby="five">
        <div className="mx-auto max-w-7xl">
          <h2 id="five" className="text-4xl text-bone md:text-5xl">The five sanctioned properties</h2>
          <p className="mb-10 mt-2 max-w-xl font-body text-lg italic text-smoke">Each residence carries its own classification, persistent temperature drops and verified previous inhabitants.</p>
          <ul className="grid list-none gap-8 p-0 md:grid-cols-2 lg:grid-cols-3">
            {PROPERTIES.map((p) => (
              <li key={p.id} data-fog-card><PropertyCard property={p} /></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Meet the residents: normal scroll */}
      <section className="px-5 py-20 md:px-10" aria-labelledby="residents">
        <div className="mx-auto max-w-7xl">
          <h2 id="residents" className="text-4xl text-bone md:text-5xl">Meet the residents <span className="text-smoke">(they don't move out)</span></h2>
          <ul className="mt-10 grid list-none grid-cols-2 gap-5 p-0 md:grid-cols-4">
            {RESIDENTS.map(({ r, house, id }) => (
              <li key={r.id} className={`${panel} flex flex-col items-center p-4 text-center`}>
                <Portrait id={r.id} temperament={r.temperament} name={r.name} size={118} />
                <h3 className="mt-2 font-display text-lg font-semibold text-bone">{r.name}</h3>
                <p className="font-mono text-[11px] uppercase text-smoke">{r.temperament} · {r.activeHours.label}</p>
                <Link to={`/properties/${id}`} className="mt-2 font-body text-sm italic text-bone underline decoration-ash underline-offset-4 hover:text-blood-wet">{house}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Book a viewing: final wide shot */}
      <section className="flex min-h-screen items-end justify-center px-5 pb-24 md:px-10" aria-labelledby="book">
        <div className={`${panel} max-w-2xl p-8 text-center`}>
          <h2 id="book" className="text-4xl text-bone md:text-5xl">Schedule an after-hours inspection</h2>
          <p className="mt-3 font-body text-lg italic text-smoke">Daylight viewings are pleasant. Midnight viewings are honest.</p>
          <div className="mt-6"><ButtonLink to="/viewing">Book a viewing</ButtonLink></div>
        </div>
      </section>
    </div>
  )
}
