import { useEffect, useRef } from 'react'
import { useMotionView, useQuietMotion } from '../motion/useMotionView'

export default function ShopShutter() {
  const root = useRef(null)
  const awake = useMotionView(root)
  const quiet = useQuietMotion()
  const opened = useRef(false)
  useEffect(() => {
    const shutter = root.current
    if (quiet || opened.current) {
      shutter.style.transform = 'scaleY(0)'
      return
    }
    if (!awake) return
    opened.current = true
    const animation = shutter.animate(
      [
        { transform: 'scaleY(1)' },
        { transform: 'scaleY(.045)', offset: 0.8 },
        { transform: 'scaleY(.068)', offset: 0.9 },
        { transform: 'scaleY(0)' },
      ],
      { duration: 590, easing: 'cubic-bezier(.35,.05,.17,1)', fill: 'both' },
    )
    return () => {
      animation.cancel()
      shutter.style.transform = 'scaleY(0)'
    }
  }, [awake, quiet])
  return <div ref={root} aria-hidden="true" className="shop-shutter" />
}
