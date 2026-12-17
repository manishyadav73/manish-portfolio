import { motion, useReducedMotion } from 'framer-motion'

export default function ShopShutter() {
  const reduced = useReducedMotion()
  if (reduced) return null
  return <motion.div aria-hidden="true" className="shop-shutter" initial={{ scaleY: 1 }}
    whileInView={{ scaleY: 0 }} viewport={{once:true, amount:.12}}
    transition={{ duration:.65, ease:[.32,.06,.19,1] }}/>
}
