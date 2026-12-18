import { useEffect, useRef } from 'react'
import { Pushcart } from '../components/StreetArt'
import { clamp, ease, watchStreet } from './streetScroll'
import { useQuietMotion } from './useMotionView'

function itinerary() {
  const end = Math.max(1, document.documentElement.scrollHeight - innerHeight)
  const shops = [...document.querySelectorAll('#dj-nova, .shop')]
    .map((el) => {
      const r = el.getBoundingClientRect()
      return (
        r.top +
        scrollY -
        innerHeight * 0.38 +
        r.height * 0.12 +
        (r.left > innerWidth * 0.48 ? Math.min(135, r.height * 0.28) : 0)
      )
    })
    .sort((a, b) => a - b)
  const points = [0, ...shops.map((s) => Math.max(1, Math.min(end - 1, s))), end]
  return { end, points, width: document.querySelector('.cart-track').offsetWidth }
}
// Where supported, the compositor owns the rail, both wheels and the progress line.
// Each pair of identical positions is the dwell interval at a real shop entrance.
function scrollAnimations(track, bar, wheels, { points, end, width }, timeline) {
  const stations = [{ offset: 0, distance: 0 }]
  for (let i = 1; i < points.length - 1; i++) {
    const stop = points[i],
      before = Math.min(52, (stop - points[i - 1]) * 0.15),
      after = Math.min(52, (points[i + 1] - stop) * 0.15)
    stations.push(
      { offset: (stop - before) / end, distance: stop / end },
      { offset: (stop + after) / end, distance: stop / end },
    )
  }
  stations.push({ offset: 1, distance: 1 })
  function drive(node, transform) {
    return node.animate(
      stations.map(({ offset, distance }) => ({
        offset,
        transform: transform(distance),
        easing: 'cubic-bezier(.42,0,.58,1)',
      })),
      { timeline, fill: 'both' },
    )
  }
  const degrees = ((width / ((22 * 42) / 206)) * 180) / Math.PI
  return [
    drive(track, (p) => `translate3d(${p * width}px,0,0)`),
    drive(bar, (p) => `scaleX(${p})`),
    ...[...wheels].map((w) => drive(w, (p) => `rotate(${p * degrees}deg)`)),
  ]
}
export default function TravelCart() {
  const ref = useRef(null)
  const reduced = useQuietMotion()
  useEffect(() => {
    if (reduced) return
    const root = ref.current,
      track = root.querySelector('.cart-track'),
      bar = root.querySelector('i')
    const body = root.querySelector('.cart-body'),
      bell = root.querySelector('.cart-bell'),
      wheels = root.querySelectorAll('.spokes')
    let previousX,
      previousTime = 0,
      previousScroll,
      rest,
      bellAnimation,
      echo
    const timeline =
      typeof ScrollTimeline === 'function'
        ? new ScrollTimeline({ source: document.scrollingElement, axis: 'block' })
        : null
    let driven = []
    const measure = () => {
      const geometry = itinerary()
      if (timeline) {
        driven.forEach((effect) => effect.cancel())
        driven = scrollAnimations(track, bar, wheels, geometry, timeline)
      }
      return geometry
    }
    const cleanup = watchStreet(root, measure, (y, { points, end, width }, t) => {
      // Secondary suspension can be sampled much less often than the rolling wheels.
      if (timeline && previousTime && t - previousTime < 48) return
      const next = points.findIndex((v) => v > y)
      const i = next === -1 ? points.length - 2 : Math.max(0, next - 1)
      const a = points[i],
        b = points[i + 1],
        span = Math.max(1, b - a)
      const stop = Math.min(52, span * 0.15)
      const p = ease(
        (y - a - (i === 0 ? 0 : stop)) /
          (span - (i === 0 ? 0 : stop) - (i + 1 === points.length - 1 ? 0 : stop)),
      )
      const x = clamp((a + span * p) / end) * width
      if (!timeline) {
        track.style.transform = `translate3d(${x}px,0,0)`
        bar.style.transform = `scaleX(${x / Math.max(1, width)})`
      }
      const dx = previousX === undefined ? 0 : x - previousX,
        dt = Math.max(8, t - previousTime)
      const tilt = Math.max(-7, Math.min(7, (dx / dt) * 11))
      const spokes = ((x / ((22 * 42) / 206)) * 180) / Math.PI
      if (!timeline) wheels.forEach((g) => (g.style.transform = `rotate(${spokes}deg)`))
      const bounce = Math.sin((spokes * Math.PI) / 60) * Math.min(1, Math.abs(tilt) / 2) * 2.8
      if (!timeline) body.style.transition = 'none'
      body.style.transform = `translateY(${bounce}px) rotate(${tilt}deg)`
      clearTimeout(rest)
      rest = setTimeout(() => {
        body.style.removeProperty('transition')
        body.style.transform = 'none'
      }, 85)
      if (
        previousScroll !== undefined &&
        points
          .slice(1, -1)
          .some((s) => (previousScroll < s && y >= s) || (previousScroll > s && y <= s))
      ) {
        bellAnimation?.cancel()
        echo?.cancel()
        echo = root
          .querySelector('.bell-echo')
          .animate([{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }], {
            duration: 510,
            easing: 'ease-out',
          })
        bellAnimation = bell.animate(
          [
            { transform: 'rotate(0)' },
            { transform: 'rotate(24deg)' },
            { transform: 'rotate(-14deg)' },
            { transform: 'rotate(6deg)' },
            { transform: 'rotate(0)' },
          ],
          { duration: 510, easing: 'ease-out' },
        )
      }
      previousScroll = y
      previousX = x
      previousTime = t
    })
    return () => {
      cleanup()
      driven.forEach((effect) => effect.cancel())
      clearTimeout(rest)
      bellAnimation?.cancel()
      echo?.cancel()
      ;[track, bar, body, ...wheels].forEach((n) => n.style.removeProperty('transform'))
    }
  }, [reduced])
  return (
    <div className="cart-rail" aria-hidden="true" ref={ref}>
      <i />
      <div className="cart-track">
        <Pushcart className="rail-cart" compact />
      </div>
    </div>
  )
}
