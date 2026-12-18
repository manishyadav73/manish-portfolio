import { motionControls } from '../data/motionControls'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useMotionView } from './useMotionView'
import './night.css'

export function NightSwitch() {
  const [night, setNight] = useState(() => {
    try {
      return localStorage.getItem('gali-light') === 'night'
    } catch {
      return false
    }
  })
  useEffect(() => {
    const walls = document.querySelectorAll('main>section')
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        entry.target.toggleAttribute('data-lit-view', entry.isIntersecting)
    })
    walls.forEach((wall) => observer.observe(wall))
    return () => observer.disconnect()
  }, [])
  useLayoutEffect(() => {
    document.documentElement.dataset.light = night ? 'night' : 'day'
    try {
      localStorage.setItem('gali-light', night ? 'night' : 'day')
    } catch {
      /* Private storage is optional. */
    }
  }, [night])
  return (
    <button
      type="button"
      className="night-switch"
      aria-label={motionControls.light}
      aria-pressed={night}
      onClick={() => setNight((v) => !v)}
    >
      <Sun size={18} className="day-icon" />
      <Moon size={18} className="night-icon" />
    </button>
  )
}

export function ShopLights({ index = 0 }) {
  const ref = useRef(null),
    awake = useMotionView(ref)
  return (
    <div className="shop-lights" aria-hidden="true" ref={ref} data-awake={awake}>
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i}>
          <b style={{ '--wait': index * 66 + i * 94 + 'ms' }} />
        </i>
      ))}
    </div>
  )
}
