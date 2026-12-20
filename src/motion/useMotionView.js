import { useEffect, useState, useSyncExternalStore } from 'react'

const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
const listen = (callback) => {
  preference.addEventListener('change', callback)
  return () => preference.removeEventListener('change', callback)
}
export function useQuietMotion() {
  return useSyncExternalStore(listen, () => preference.matches)
}

// Ambient loops run only while their artwork and the browser tab are visible.
export function useMotionView(ref) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    let intersecting = false
    const update = () => setVisible(intersecting && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting
      update()
    })
    observer.observe(ref.current)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [ref])
  return visible
}
