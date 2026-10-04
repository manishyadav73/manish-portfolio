import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { revealProps } from '../lib/motion'

const spring = { stiffness: 140, damping: 16, mass: 0.5 }

export default function TiltCard({ span, className = '', delay = 0, id, children }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const rotateX = useSpring(useMotionValue(0), spring)
  const rotateY = useSpring(useMotionValue(0), spring)

  const onMove = (event) => {
    if (reduced || event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    rotateY.set((px - 0.5) * 5)
    rotateX.set((0.5 - py) * 4)
    ref.current.style.setProperty('--mx', `${px * 100}%`)
    ref.current.style.setProperty('--my', `${py * 100}%`)
  }

  const onLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      id={id}
      className={`projcell projcell--${span}`}
      {...revealProps(reduced, { delay, amount: 0.12 })}
    >
      <motion.article
        ref={ref}
        className={`proj ${className}`}
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        {children}
      </motion.article>
    </motion.div>
  )
}
