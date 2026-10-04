import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

export default function CountUp({ value, duration = 1.8 }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const target = parseFloat(value)
  const decimals = (String(value).split('.')[1] || '').length
  const from = target >= 1000 ? Math.round(target * 0.7) : 0
  const [shown, setShown] = useState(from.toFixed(decimals))

  useEffect(() => {
    if (!inView || reduced) return undefined
    const controls = animate(from, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setShown(latest.toFixed(decimals)),
    })
    return () => controls.stop()
  }, [inView, reduced, from, target, decimals, duration])

  return <span ref={ref}>{reduced ? value : shown}</span>
}
