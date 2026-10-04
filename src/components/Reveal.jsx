import { motion, useReducedMotion } from 'framer-motion'
import { revealProps } from '../lib/motion'

export default function Reveal({ as = 'div', delay, y, amount, children, ...rest }) {
  const reduced = useReducedMotion()
  const Tag = motion[as]

  return (
    <Tag {...revealProps(reduced, { delay, y, amount })} {...rest}>
      {children}
    </Tag>
  )
}
