import { motionControls } from '../data/motionControls'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { spring } from 'framer-motion'
import { SkipForward } from 'lucide-react'
import { Sprig } from '../components/StreetArt'
import { profile, heroCopy } from '../data/site'
import { useMotionView, useQuietMotion } from './useMotionView'
import './opening.css'

const sessionKey = 'gali-opened'
function firstVisit() {
  try {
    return !sessionStorage.getItem(sessionKey) && !location.hash && window.scrollY < 20
  } catch {
    return false
  }
}

export default function OpeningSign() {
  const reduced = useQuietMotion()
  const [opening, setOpening] = useState(
    () => firstVisit() && !matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const host = useRef(null)
  const board = useRef(null)
  const visible = useMotionView(host)
  useLayoutEffect(() => {
    try {
      sessionStorage.setItem(sessionKey, '1')
    } catch {
      /* Storage can be unavailable in private tabs. */
    }
    if (!opening || reduced) return
    // Sample the damped oscillator once. The compositor then plays the swing without a JS frame loop.
    const oscillator = spring({ keyframes: [-11, -1], stiffness: 165, damping: 11, mass: 0.8 })
    const frames = Array.from({ length: 67 }, (_, i) => ({
      transform: `rotate(${oscillator.next(i * 20).value}deg)`,
    }))
    const swing = board.current.animate(frames, { duration: 1320, delay: 250, fill: 'both' })
    return () => swing.cancel()
  }, [opening, reduced])
  useEffect(() => {
    if (!opening) return
    const finish = () => setOpening(false)
    const escape = (e) => {
      if (e.key === 'Escape') finish()
    }
    const onScroll = () => {
      if (scrollY > 40) finish()
    }
    const onVisibility = () => {
      if (document.hidden) finish()
    }
    const timer = setTimeout(finish, 2050)
    window.addEventListener('keydown', escape)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', escape)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [opening])
  const running = opening && !reduced
  return (
    <div className="sign-bay" ref={host} data-opening={running} data-awake={visible && !reduced}>
      <div className="sign-suspension" ref={board}>
        <i className="sign-chain" aria-hidden="true" />
        <i className="sign-chain right-chain" aria-hidden="true" />
        <div className="name-board">
          <Sprig className="sprig sprig-left" />
          <h1 aria-label={profile.name}>
            <span>{profile.firstName}</span>{' '}
            <span>
              {profile.lastName}
              <b>{heroCopy.stop}</b>
            </span>
          </h1>
          <Sprig className="sprig sprig-right" />
          <div className="sign-lamps" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} style={{ '--delay': 1310 + i * 85 + 'ms' }} />
            ))}
          </div>
        </div>
      </div>
      {running && (
        <>
          <div className="opening-shutter" aria-hidden="true" />
          <button
            className="skip-opening"
            type="button"
            aria-label={motionControls.skip}
            onClick={(e) => {
              if (e.detail === 0) host.current.closest('.hero').querySelector('a').focus()
              setOpening(false)
            }}
          >
            <SkipForward size={18} />
          </button>
        </>
      )}
      <i className="street-leaf" aria-hidden="true" />
    </div>
  )
}
