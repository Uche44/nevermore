import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { sound } from '../../audio/SoundManager'
import { useRoomSounds } from '../../audio/useRoomSounds'
import { ghostsInHouse, ghostsInRoom, getLayout, roomWidth, type HouseLayout } from '../../lib/houseLayouts'
import { SCARE_DURATION_MS, shouldScare } from '../../lib/jumpScare'
import { describeView, EMPTY_ROOM } from '../../lib/roomDescription'
import type { Property, Temperament } from '../../lib/schemas'
import { useCanUse3D } from '../../lib/useCanUse3D'
import type { HouseView, ScareEvent } from '../../three/interior/HouseScene'
import { Button } from '../Button'
import { HouseIllustration, isHouseId } from '../HouseIllustration'
import { useSettings } from '../SettingsContext'
import { useMotionAllowed } from '../useMotionAllowed'
import { GhostCard } from './GhostCard'
import { ScareToggle } from './ScareToggle'
import { TimeOfNight } from './TimeOfNight'

const HouseScene = lazy(() => import('../../three/interior/HouseScene').then((m) => ({ default: m.HouseScene })))

const CURTAIN_MS = 240
const SCARE_CHECK_MS = 6000

const CLICK_SOUND: Record<Temperament, 'knock' | 'whisper' | 'giggle'> = {
  hostile: 'knock',
  lonely: 'whisper',
  mischievous: 'giggle',
}

/**
 * The detail-page hero for houses that have interiors: a 3D exterior you can orbit, a dollhouse cutaway, and rooms
 * you can look around. Everything is also available as plain controls below, which double as the 2D fallback.
 */
export function HouseExplorer({ property }: { property: Property }) {
  const layout = getLayout(property.id)
  if (!layout) return null
  return <Explorer property={property} layout={layout} />
}

function Explorer({ property, layout }: { property: Property; layout: HouseLayout }) {
  const { ok: can3D, markSlow } = useCanUse3D()
  const { faint, reducedMotion, scares, setScares } = useSettings()
  const animated = useMotionAllowed()

  const [wanted, setWanted] = useState<HouseView>('exterior')
  const [roomId, setRoomId] = useState<string | null>(null)
  const [hour, setHour] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [curtain, setCurtain] = useState(false)
  const [scare, setScare] = useState<ScareEvent | null>(null)
  const [alert, setAlert] = useState('')

  // Without 3D there is no road to stand on, so start at the cutaway list.
  const view: HouseView = !can3D && wanted === 'exterior' ? 'dollhouse' : wanted

  const houseGhosts = useMemo(() => ghostsInHouse(layout, property, hour), [layout, property, hour])
  const roomGhosts = useMemo(() => (roomId ? ghostsInRoom(layout, property, roomId, hour) : []), [layout, property, roomId, hour])
  const room = roomId ? layout.rooms.find((r) => r.id === roomId) : undefined
  const selected = houseGhosts.find((g) => g.resident.id === selectedId)?.resident ?? null

  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  const go = useCallback(
    (next: HouseView, nextRoom: string | null = null) => {
      const apply = () => {
        setWanted(next)
        setRoomId(next === 'room' ? nextRoom : null)
        setSelectedId(null)
      }
      if (next === 'room') sound.play('creak')
      else sound.play('whoosh')
      if (!animated || !can3D) {
        apply()
        return
      }
      setCurtain(true)
      timers.current.push(
        window.setTimeout(() => {
          apply()
          setCurtain(false)
        }, CURTAIN_MS),
      )
    },
    [animated, can3D],
  )

  async function stepInside() {
    await sound.unlock() // an explicit click: audio may start now
    go('dollhouse')
  }

  function selectGhost(id: string) {
    setSelectedId(id)
    const g = houseGhosts.find((x) => x.resident.id === id)
    if (g) sound.play(CLICK_SOUND[g.resident.temperament])
  }

  // Ambient sound while inside a room (works in the 2D fallback too).
  useRoomSounds(
    view === 'room',
    useMemo(() => roomGhosts.map((g) => ({ temperament: g.resident.temperament, x: g.anchor[0] })), [roomGhosts]),
    room ? roomWidth(room) / 2 : 3,
  )

  // Opt-in jump scares: every few seconds inside a room, the policy decides.
  const lastScare = useRef<number | null>(null)
  const nonce = useRef(0)
  const scareGhosts = useRef(roomGhosts)
  useEffect(() => {
    scareGhosts.current = roomGhosts
  }, [roomGhosts])
  useEffect(() => {
    if (view !== 'room' || !can3D) return
    const id = window.setInterval(() => {
      const here = scareGhosts.current
      const fire = shouldScare({
        scaresEnabled: scares,
        faint,
        reducedMotion,
        ghostPresent: here.length > 0,
        now: performance.now(),
        lastAt: lastScare.current,
        roll: Math.random(),
      })
      const pick = here[Math.floor(Math.random() * here.length)]
      if (!fire || !pick || document.hidden) return
      lastScare.current = performance.now()
      nonce.current += 1
      sound.play('sting')
      setScare({ ghostId: pick.resident.id, nonce: nonce.current })
      setAlert(`${pick.resident.name} lunges at you.`)
      timers.current.push(window.setTimeout(() => setScare(null), SCARE_DURATION_MS + 50))
    }, SCARE_CHECK_MS)
    return () => window.clearInterval(id)
  }, [view, can3D, scares, faint, reducedMotion])

  const live = `${describeView(layout, property, view, roomId, hour)} ${alert}`.trim()

  return (
    <section aria-label={`Explore ${property.name}`} className="flex flex-col gap-4">
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl border-2 border-crust bg-void shadow-cel">
        {can3D ? (
          <Suspense fallback={<p className="grid h-full place-items-center font-mono text-sm text-smoke">Lighting the lanterns…</p>}>
            <HouseScene
              layout={layout}
              ghosts={houseGhosts}
              view={view}
              roomId={roomId}
              faint={faint}
              animated={animated}
              selectedGhostId={selected?.id ?? null}
              scare={scare}
              onPickRoom={(id) => go('room', id)}
              onSelectGhost={selectGhost}
              onGhostHover={() => sound.play('boing')}
              onSlow={markSlow}
            />
          </Suspense>
        ) : (
          isHouseId(property.id) && <HouseIllustration id={property.id} className="h-full w-full" />
        )}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-void transition-opacity duration-200 ${curtain ? 'opacity-100' : 'opacity-0'}`}
        />
        {can3D && (
          <p className="pointer-events-none absolute bottom-2 left-3 max-w-[80%] rounded bg-void/80 px-2 py-1 font-mono text-[11px] text-smoke">
            {view === 'exterior' && 'Drag to circle the house.'}
            {view === 'dollhouse' && 'Click a room to enter it. Drag to turn the house.'}
            {view === 'room' && 'Drag or use the arrow keys to look around. Click a spirit to meet them.'}
          </p>
        )}
      </div>
      {!can3D && (
        <p className="font-mono text-xs text-smoke">
          Your device keeps the house flat. The rooms still work from the list below, and the spirits still talk.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {view === 'exterior' && <Button onClick={stepInside}>Step inside, if you dare</Button>}
        {view === 'dollhouse' && can3D && <Button variant="plaque" onClick={() => go('exterior')}>Back to the road</Button>}
        {view === 'room' && <Button variant="plaque" onClick={() => go('dollhouse')}>Back to the cutaway</Button>}
        {view !== 'exterior' && !can3D && !sound.unlocked && <Button variant="plaque" onClick={() => void sound.unlock()}>Turn the sound on</Button>}
      </div>

      {view !== 'exterior' && (
        <div className="grid gap-4 md:grid-cols-2">
          <TimeOfNight hour={hour} onChange={setHour} spiritsAbout={houseGhosts.length} />
          <ScareToggle checked={scares} onChange={setScares} blocked={faint} />
        </div>
      )}

      {view !== 'exterior' && (
        <nav aria-label="Rooms">
          <ul className="flex list-none flex-wrap gap-2 p-0">
            {layout.rooms.map((r) => {
              const n = houseGhosts.filter((g) => g.roomId === r.id).length
              const current = r.id === roomId
              return (
                <li key={r.id}>
                  <button
                    type="button"
                    aria-current={current ? 'true' : undefined}
                    onClick={() => go('room', r.id)}
                    className={`press cursor-pointer rounded-lg border-2 px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-bone shadow-cel ${current ? 'border-rust bg-blood-dry' : 'border-ash bg-crypt hover:border-smoke'}`}
                  >
                    {r.label} <span className="text-smoke">· {n}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      )}

      {view === 'room' && room && (
        <div className="rounded-xl border-2 border-ash bg-crypt p-4">
          <h2 className="text-2xl text-bone">{room.label}</h2>
          <p className="mt-1 font-body text-lg text-smoke">{room.blurb}</p>
          {roomGhosts.length === 0 ? (
            <p className="mt-3 font-body text-lg italic text-bone">{EMPTY_ROOM}</p>
          ) : (
            <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
              {roomGhosts.map((g) => (
                <li key={g.resident.id}>
                  <button
                    type="button"
                    onClick={() => selectGhost(g.resident.id)}
                    className="press cursor-pointer rounded-full border-2 border-ash bg-void px-3 py-1 font-mono text-xs text-bone hover:border-smoke"
                  >
                    Meet {g.resident.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {selected && <GhostCard resident={selected} onClose={() => setSelectedId(null)} />}

      <p role="status" aria-live="polite" className="sr-only">{live}</p>
    </section>
  )
}
