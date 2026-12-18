export const clamp = (value) => Math.max(0, Math.min(1, value))
export const ease = (value) => {
  const p = clamp(value)
  return p * p * (3 - 2 * p)
}

// Measure geometry on entry or resize. Scroll frames only read the cached geometry and scroll position.
export function watchStreet(element, measure, paint) {
  let visible = false,
    dirty = true,
    frame = 0,
    geometry
  const render = (time) => {
    frame = 0
    if (!visible || document.hidden) return
    if (dirty) {
      geometry = measure()
      dirty = false
    }
    paint(window.scrollY, geometry, time)
  }
  const schedule = () => {
    if (visible && !document.hidden && !frame) frame = requestAnimationFrame(render)
  }
  const resize = () => {
    dirty = true
    schedule()
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) {
      window.addEventListener('scroll', schedule, { passive: true })
      resize()
    } else window.removeEventListener('scroll', schedule)
  })
  observer.observe(element)
  const sizes = new ResizeObserver(resize)
  sizes.observe(document.body)
  sizes.observe(element)
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', resize)
  return () => {
    observer.disconnect()
    sizes.disconnect()
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', resize)
  }
}
