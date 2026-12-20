import { motionControls } from '../data/motionControls'
import { useRef, useState } from 'react'
import { useMotionView, useQuietMotion } from '../motion/useMotionView'
export default function PostBox() {
  const root = useRef(null),
    last = useRef(-2000)
  const [delivery, setDelivery] = useState(0)
  const awake = useMotionView(root),
    quiet = useQuietMotion()
  function send() {
    const now = performance.now()
    if (now - last.current < 950) return
    last.current = now
    setDelivery((value) => value + 1)
  }
  return (
    <button
      ref={root}
      type="button"
      className="postbox"
      aria-label={motionControls.post}
      data-delivery={delivery > 0}
      data-awake={awake && !quiet}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') send()
      }}
      onClick={send}
    >
      <svg
        className="postbox-art"
        viewBox="0 -58 175 278"
        aria-hidden="true"
        fill="none"
        stroke="#453d2f"
        strokeWidth="2.6"
        strokeLinejoin="round"
      >
        <ellipse cx="87" cy="202" rx="61" ry="6" fill="#b5a175" stroke="none" />
        <path d="M65 184h45v17H65Z" fill="#334e3d" />
        <path d="M40 53q0-37 45-40 46 3 48 39l1 124q-47 16-94 0Z" fill="#b54e33" />
        <path d="M42 54q40-12 89 0l4 9q-50-10-99 1Z" fill="#d0754a" />
        <path d="M51 45q3-24 31-27m36 26q-2-13-11-18" stroke="#e49762" />
        <path d="M37 175q50 12 100-1v11q-47 14-101 1Z" fill="#713e2d" />
        <path d="M53 75q31-7 66 0l2 12H52Z" fill="#513d30" />
        <defs>
          <clipPath id="mail-mouth">
            <path d="M0-58h175V81H0Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#mail-mouth)">
          <g key={delivery} className="inland-letter">
            <path d="M61-38h50v25H61Z" fill="#c2d9dc" stroke="#496874" strokeWidth="1.6" />
            <path d="m63-36 23 14 23-14" stroke="#73939b" strokeWidth="1.3" />
            <g className="fold-bottom">
              <path d="M61-13h50v15H61Z" fill="#adcbd0" stroke="#496874" strokeWidth="1.5" />
            </g>
            <g className="fold-top">
              <path d="M61-38v-15h50v15l-25 8Z" fill="#dae6df" stroke="#496874" strokeWidth="1.5" />
            </g>
            <path d="M67-22h14m-14 4h10" stroke="#67858c" strokeWidth="1.4" />
            <path d="M101-34h7v8h-7Z" fill="#a95a41" strokeWidth="1" />
          </g>
        </g>
        <path d="M53 75q33-9 66-1l-1 4q-34-5-65 1Z" fill="#cc8d57" />
        <path d="M54 106q32-5 64 0v55q-35 7-64 0Z" stroke="#79412e" />
        <path d="M62 115h47v27H62Z" fill="#dec38a" />
        <path d="m63 116 22 14 23-14m-45 25 15-13m30 13-15-13" stroke="#80684b" strokeWidth="1.5" />
        <circle cx="110" cy="151" r="2" fill="#e9bf77" />
        <path d="M82 13v-3q4-7 8 0v3" fill="#c49664" />
      </svg>
    </button>
  )
}
