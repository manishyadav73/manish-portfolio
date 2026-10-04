import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const INTERACTIVE = 'a, button, [data-cursor]'

export default function Cursor() {
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const dotX = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 })
  const dotY = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 })
  const ringX = useSpring(x, { stiffness: 170, damping: 22, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 170, damping: 22, mass: 0.5 })

  useEffect(() => {
    if (reduced) return undefined
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches) return undefined
    setEnabled(true)

    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
      setActive(Boolean(event.target.closest?.(INTERACTIVE)))
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced, x, y])

  if (!enabled) return null

  return (
    <div className="cursor" aria-hidden="true" style={{ opacity: visible ? 1 : 0 }}>
      <motion.span className="cursor__ring" style={{ x: ringX, y: ringY }}>
        <motion.span
          className="cursor__ring-inner"
          animate={{ scale: active ? 1.9 : 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        />
      </motion.span>
      <motion.span className="cursor__dot" style={{ x: dotX, y: dotY }} />
    </div>
  )
}
