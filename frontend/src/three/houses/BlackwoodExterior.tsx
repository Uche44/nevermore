import { Bats, FogLayers, Moon, Sign, Stars } from '../Extras'
import { Manor } from '../Manor'

/** Blackwood Manor seen from the road: the same crooked manor as the landing page, with its moon, sign and bats. */
export function BlackwoodExterior({ animated }: { animated: boolean }) {
  return (
    <group>
      <Stars />
      <Moon />
      <Manor animated={animated} />
      <Sign />
      <Bats animated={animated} count={4} />
      <FogLayers animated={animated} count={3} />
    </group>
  )
}
