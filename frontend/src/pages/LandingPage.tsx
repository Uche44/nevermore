import { ButtonLink } from '../components/Button'
import { HouseIllustration } from '../components/HouseIllustration'

/** Placeholder 2D hero. The 3D scroll choreography replaces this (see landing-3d-scroll spec). */
export function LandingPage() {
  return (
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-10">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-smoke">Est. 1887 · Restoring hauntings</p>
        <h1 className="mt-3 text-5xl text-bone md:text-6xl">
          Some homes are <span className="italic text-blood-wet">never really</span> empty.
        </h1>
        <p className="mt-5 max-w-lg font-body text-xl text-bone">
          Five certified-haunted residences. Fully furnished, pre-owned, and move-in ready for the brave.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/listings">Enter if you dare</ButtonLink>
          <ButtonLink to="/viewing" variant="plaque">Book a viewing</ButtonLink>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border-2 border-crust shadow-cel">
        <HouseIllustration id="blackwood-manor" className="aspect-[3/2] w-full" />
      </div>
    </div>
  )
}
