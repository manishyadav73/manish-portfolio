import { useEffect, useRef } from 'react'
import './pointer.css'

export default function InkPointer() {
  const pen = useRef(null)
  useEffect(() => {
    const el = pen.current,
      html = document.documentElement
    const eligible = matchMedia(
      '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)',
    )
    let frame = 0,
      x = 0,
      y = 0
    const hide = () => {
      cancelAnimationFrame(frame)
      frame = 0
      html.classList.remove('ink-pointer-on')
      el.removeAttribute('data-down')
    }
    const paint = () => {
      frame = 0
      el.style.transform = `translate3d(${x - 2}px,${y - 2}px,0)`
      html.classList.add('ink-pointer-on')
    }
    const move = (e) => {
      if (e.pointerType !== 'mouse' || !eligible.matches || document.hidden) {
        hide()
        return
      }
      x = e.clientX
      y = e.clientY
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const down = (e) => {
      if (e.pointerType === 'mouse') el.dataset.down = 'true'
      else hide()
    }
    const up = () => el.removeAttribute('data-down')
    const leave = (e) => {
      if (!e.relatedTarget) hide()
    }
    const bind = () => {
      hide()
      const method = eligible.matches ? 'addEventListener' : 'removeEventListener'
      window[method]('pointermove', move)
      window[method]('pointerdown', down)
      window[method]('pointerup', up)
    }
    bind()
    eligible.addEventListener('change', bind)
    window.addEventListener('blur', hide)
    window.addEventListener('pointerout', leave)
    document.addEventListener('visibilitychange', hide)
    window.addEventListener('keydown', hide)
    return () => {
      hide()
      eligible.removeEventListener('change', bind)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('blur', hide)
      document.removeEventListener('visibilitychange', hide)
      window.removeEventListener('keydown', hide)
    }
  }, [])
  return (
    <div className="ink-pointer" ref={pen} aria-hidden="true">
      <svg viewBox="0 0 24 29" width="21" height="26" fill="none">
        <path
          d="m2 2 18.6 12.6-8.2 1.2 4.2 8-4.5 2.4-4.3-8.6-4.6 5.1Z"
          fill="#f4c06a"
          stroke="#26382f"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="m5 6 8.8 6.2" stroke="#ae5134" strokeWidth="1.5" />
      </svg>
    </div>
  )
}
