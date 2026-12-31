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
        <image href="/studio/postbox.webp" x="35" y="8" width="105" height="213" />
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
      </svg>
    </button>
  )
}
