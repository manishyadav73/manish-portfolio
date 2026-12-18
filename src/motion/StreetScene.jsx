import { useEffect, useRef } from 'react'
import { clamp, ease, watchStreet } from './streetScroll'
import { useQuietMotion } from './useMotionView'
import './scenes.css'

export function StreetScene({ kind, children }) {
  const host = useRef(null)
  const quiet = useQuietMotion()
  useEffect(() => {
    if (quiet) return
    const run = host.current,
      pin = run.firstElementChild,
      panorama = pin.querySelector('.passing-street')
    return watchStreet(
      run,
      () => {
        const box = run.getBoundingClientRect()
        const pinned = getComputedStyle(pin).position === 'sticky'
        const top = pinned ? parseFloat(getComputedStyle(pin).top) : innerHeight * 0.76
        return {
          start: box.top + scrollY - top,
          span: pinned
            ? Math.max(1, box.height - pin.offsetHeight)
            : box.height + innerHeight * 0.45,
        }
      },
      (y, { start, span }) => {
        const progress = ease(clamp((y - start) / span))
        panorama.style.transform = `translate3d(${-progress * 19}%,0,0)`
        run.dataset.progress = progress.toFixed(4)
        run.dispatchEvent(new CustomEvent('street-scrub', { detail: progress }))
      },
    )
  }, [quiet])
  return (
    <div className="story-run" ref={host}>
      <div className="story-pin">
        <div className="panorama" aria-hidden="true">
          <img
            className="passing-street"
            loading="lazy"
            decoding="async"
            width="720"
            height="116"
            src={kind === 'ferrywala' ? '/street-elevation.svg' : '/workshop-elevation.svg'}
            alt=""
          />
        </div>
        {children}
      </div>
    </div>
  )
}
