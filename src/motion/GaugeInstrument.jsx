import { cubicRoute } from './curve'
import { useEffect, useRef } from 'react'
import { clamp, ease } from './streetScroll'
import { useQuietMotion } from './useMotionView'

// Both readings come from the same point on a unitless illustrative RUL trace.
const curves = [
  cubicRoute(
    [6, 8],
    [
      [21, 8, 24, 16, 37, 15],
      [50, 14, 58, 24, 72, 22],
      [86, 20, 91, 34, 107, 33],
      [123, 32, 128, 46, 148, 48],
    ],
  ),
  cubicRoute(
    [6, 10],
    [
      [19, 8, 27, 19, 40, 17],
      [53, 15, 59, 28, 78, 25],
      [97, 22, 91, 29, 109, 36],
      [127, 43, 127, 40, 148, 49],
    ],
  ),
]

export default function GaugeInstrument({ model }) {
  const root = useRef(null),
    lastModel = useRef(model)
  const quiet = useQuietMotion()
  useEffect(() => {
    const el = root.current,
      scene = el.closest('.story-run'),
      curve = el.querySelector('.rul-ink'),
      dot = el.querySelector('.rul-dot'),
      hand = el.querySelector('.gauge-hand')
    const draw = (p) => {
      const { x, y } = curves[model].at(p)
      curve.style.strokeDashoffset = 1 - p
      dot.style.transform = `translate(${x}px,${y}px)`
      hand.style.transform = `rotate(${58 - (y - 8) * 2.7}deg)`
    }
    let frame = 0,
      manual = false
    const position = Number(scene.dataset.progress || 0)
    const onScroll = (e) => {
      manual = false
      cancelAnimationFrame(frame)
      draw(quiet ? 1 : e.detail)
    }
    if (!quiet && lastModel.current !== model) {
      const start = performance.now()
      manual = true
      const tick = (t) => {
        if (!manual) return
        const p = clamp((t - start) / 980)
        draw(ease(p))
        if (p < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    } else draw(quiet ? 1 : position)
    lastModel.current = model
    scene.addEventListener('street-scrub', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      scene.removeEventListener('street-scrub', onScroll)
    }
  }, [model, quiet])
  return (
    <div className="gauge-instrument" ref={root}>
      <svg viewBox="0 0 215 136" aria-hidden="true" stroke="#273b32" strokeLinejoin="round">
        <path d="M12 130 14 92a93 89 0 0 1 186 1l3 36Z" fill="#8b9a81" strokeWidth="4" />
        <path d="M24 116a83 83 0 0 1 166 0Z" fill="#f3e7c5" strokeWidth="3" />
        <path d="M46 71a73 73 0 0 1 86-25" stroke="#5f7a5b" strokeWidth="8" fill="none" />
        <path d="M139 51a73 73 0 0 1 28 31" stroke="#b56843" strokeWidth="8" fill="none" />
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${(i - 6) * 14} 107 108)`}
            d="M107 42v8"
            strokeWidth="2"
          />
        ))}
        <g className="gauge-hand">
          <path d="m102 106 5-58 4 60Z" fill="#a8412e" strokeWidth="2" />
        </g>
        <circle cx="107" cy="108" r="8" fill="#4a5746" />
      </svg>
      <svg viewBox="0 0 154 56" aria-hidden="true" className="rul-chart">
        <path d="M5 4v47h145" fill="none" stroke="#94a088" />
        <path d={curves[model].d} fill="none" stroke="#a6b09a" />
        <path
          className="rul-ink"
          d={curves[model].d}
          fill="none"
          stroke="#385c45"
          strokeWidth="2.7"
          pathLength="1"
          strokeDasharray="1"
        />
        <circle className="rul-dot" r="3.5" fill="#a54130" />
      </svg>
    </div>
  )
}
