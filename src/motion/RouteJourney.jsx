import { useEffect, useRef } from 'react'
import { ease, watchStreet } from './streetScroll'
import { useQuietMotion } from './useMotionView'

export default function RouteJourney({ children }) {
  const root = useRef(null),
    quiet = useQuietMotion()
  useEffect(() => {
    const map = root.current,
      bus = map.querySelector('.journey-bus')
    return watchStreet(
      map,
      () => {
        const rect = map.getBoundingClientRect(),
          wide = matchMedia('(min-width:750px)').matches
        const stops = [...map.querySelectorAll('li')].map((li) => {
          const r = li.getBoundingClientRect()
          return { x: r.left - rect.left - (wide ? 4 : 38), y: r.top - rect.top - (wide ? 32 : 1) }
        })
        return {
          stops,
          start: rect.top + scrollY - innerHeight * 0.78,
          span: rect.height + innerHeight * 0.32,
        }
      },
      (y, { stops, start, span }) => {
        const p = quiet ? 1 : (y - start) / span
        const leg = p < 0.5 ? 0 : 1,
          t = leg ? ease((p - 0.58) / 0.29) : ease((p - 0.13) / 0.29)
        const a = stops[leg],
          b = stops[leg + 1]
        bus.style.transform = `translate3d(${a.x + (b.x - a.x) * t}px,${a.y + (b.y - a.y) * t}px,0) rotate(${quiet ? 0 : Math.sin(2 * Math.PI * t) * 1.3}deg)`
      },
    )
  }, [quiet])
  return (
    <div className="route-map" ref={root}>
      {children}
      <img
        className="journey-bus"
        src="/studio/bus.webp"
        width="180"
        height="80"
        loading="lazy"
        decoding="async"
        alt=""
      />
    </div>
  )
}
