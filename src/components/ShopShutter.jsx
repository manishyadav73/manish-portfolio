import { motion, useReducedMotion } from 'framer-motion'

export default function ShopShutter() {
  const reduced = useReducedMotion()
  if (reduced) return null
  return (
    <motion.div
      aria-hidden="true"
      className="shop-shutter"
      initial={{ scaleY: 1 }}
      whileInView={{ scaleY: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.32, 0.06, 0.19, 1] }}
    />
  )
}
