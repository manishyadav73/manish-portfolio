import { cubicRoute } from './curve'
import { useEffect, useRef } from 'react'
import { clamp, ease } from './streetScroll'
import { useMotionView, useQuietMotion } from './useMotionView'

const outward = cubicRoute(
  [290, 33],
  [
    [223, 33, 215, 9, 164, 9],
    [113, 9, 85, 36, 30, 36],
  ],
)
const reply = cubicRoute(
  [30, 36],
  [
    [88, 36, 98, 53, 157, 53],
    [216, 53, 236, 33, 290, 33],
  ],
)

function place(node, route, p, show) {
  const { x, y } = route.at(p)
  node.style.transform = `translate(${x}px,${y}px)`
  node.style.opacity = show ? '1' : '0'
}

export default function OrderWire({ order }) {
  const svg = useRef(null)
  const quiet = useQuietMotion(),
    awake = useMotionView(svg)
  const seen = useRef(0)
  useEffect(() => {
    const art = svg.current,
      scene = art.closest('.story-run')
    if (!awake) return
    const [out, back] = art.querySelectorAll('.wire-ink')
    const ticket = art.querySelector('.wire-ticket'),
      pulse = art.querySelector('.wire-pulse'),
      stamp = art.querySelector('.accepted-stamp')
    let frame = 0,
      manual = false,
      lastScroll = scrollY
    function draw(progress) {
      const a = ease(progress / 0.53),
        b = ease((progress - 0.55) / 0.43)
      out.style.strokeDashoffset = 1 - a
      back.style.strokeDashoffset = 1 - b
      place(ticket, outward, a, progress > 0 && progress < 0.6)
      place(pulse, reply, b, progress > 0.55 && progress < 0.98)
      stamp.style.opacity = progress >= 0.95 ? '1' : '0'
      stamp.style.transform = `scale(${0.85 + 0.15 * b})`
    }
    function scrub(event) {
      if (quiet || (Math.abs(scrollY - lastScroll) < 2 && manual)) return
      manual = false
      cancelAnimationFrame(frame)
      draw(event.detail)
    }
    const requested = order !== seen.current
    seen.current = order
    if (requested && !quiet) {
      manual = true
      const start = performance.now()
      const roll = (time) => {
        const p = clamp((time - start) / 1470)
        draw(p)
        if (p < 1) frame = requestAnimationFrame(roll)
      }
      frame = requestAnimationFrame(roll)
    } else draw(quiet || order > 0 ? 1 : Number(scene.dataset.progress || 0))
    scene.addEventListener('street-scrub', scrub)
    return () => {
      cancelAnimationFrame(frame)
      scene.removeEventListener('street-scrub', scrub)
    }
  }, [order, awake, quiet])
  return (
    <svg className="order-wire" viewBox="0 0 320 62" ref={svg} aria-hidden="true">
      {[outward.d, reply.d].map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="#b5a98a" strokeDasharray="2 4" />
          <path
            className="wire-ink"
            d={d}
            fill="none"
            stroke={i ? '#32624d' : '#9f4931'}
            strokeWidth="2.5"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        </g>
      ))}
      <g className="wire-ticket">
        <path d="M-8-6H8v12H-8Z" fill="#fff5d8" stroke="#854a2f" />
        <path d="M-5-2h9m-9 4h6" stroke="#805e3f" />
      </g>
      <g className="wire-pulse">
        <circle r="7" fill="#c4d4b7" stroke="#375c44" />
        <circle r="3.3" fill="#375c44" />
      </g>
      <g transform="translate(290 33)">
        <g className="accepted-stamp">
          <circle r="9" fill="#305d47" />
          <path d="m-4 0 3 3 5-6" fill="none" stroke="#ffedbf" strokeWidth="2" />
        </g>
      </g>
    </svg>
  )
}
