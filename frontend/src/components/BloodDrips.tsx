import { play } from '../audio/useSound'

/**
 * Two blood drips that form under a wax-seal button on hover or focus. A bulb swells at the tip, the neck thins,
 * the drop falls with gravity and splats. The drip sound fires at the moment of impact (end of each animation cycle).
 * Hidden in Faint of Heart. Static when reduced motion is on. Sound follows mute and the sound policy.
 */
export function BloodDrips() {
  const onImpact = play('drip')
  return (
    <span aria-hidden="true" className="drips">
      <span className="drip drip-a">
        <span className="drip-stem" />
        <span className="drip-drop" onAnimationIteration={onImpact} />
        <span className="drip-splat" />
      </span>
      <span className="drip drip-b">
        <span className="drip-stem" />
        <span className="drip-drop" onAnimationIteration={onImpact} />
        <span className="drip-splat" />
      </span>
    </span>
  )
}
