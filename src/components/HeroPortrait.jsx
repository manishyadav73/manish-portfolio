import { useMotionView } from '../motion/useMotionView'
import { useEffect, useRef, useState } from 'react'
import manishPhoto from '../assets/manish.webp'
import { portraitCopy, experience, profile } from '../data/site'

const clockFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
  timeZone: 'Asia/Kolkata',
})

function useClock(visible) {
  const [time, setTime] = useState(() => clockFormat.format(new Date()))
  useEffect(() => {
    if (!visible) return
    const id = setInterval(() => setTime(clockFormat.format(new Date())), 1000)
    return () => clearInterval(id)
  }, [visible])
  return time
}

export default function HeroPortrait() {
  const root = useRef(null)
  const visible = useMotionView(root)
  const time = useClock(visible)
  return (
    <div className="studio" ref={root}>
      <figure className="studio-frame">
        <div className="studio-mat">
          <svg
            className="studio-photo"
            viewBox="244 15 296 321"
            role="img"
            aria-labelledby="portrait-alt"
          >
            <title id="portrait-alt">{portraitCopy.alt}</title>
            <defs>
              <clipPath id="studio-silhouette">
                <path d="M237 374Q241 312 268 269L291 227Q303 206 340 195L368 181 375 160 372 140Q352 136 355 104L361 98Q354 76 363 53 373 30 401 25 426 18 450 33 474 40 473 66L467 101Q478 99 467 122L459 137 451 158 451 174Q463 185 484 190 521 200 529 244 538 274 534 309L525 345 506 374Z" />
              </clipPath>
            </defs>
            <rect x="244" y="15" width="296" height="321" fill="#b9af8d" />
            <path
              d="M263 337V128a127 127 0 0 1 254 0v209"
              fill="#cdbb94"
              stroke="#a69a78"
              strokeWidth="3"
            />
            <image
              href={manishPhoto}
              width="560"
              height="373.333"
              clipPath="url(#studio-silhouette)"
              style={{ filter: 'saturate(.52) sepia(.19)' }}
            />
          </svg>
          <figcaption>{portraitCopy.year}</figcaption>
        </div>
      </figure>
      <img className="studio-cart" src="/cart-print.svg" width="206" height="155" alt="" />
      <p className="studio-time">
        {profile.location.split(',')[0]} {time} {portraitCopy.zone}
      </p>
      <div className="studio-ticket">
        <div>
          <small>{portraitCopy.current}</small>
          <strong>{experience.role}</strong>
          <span>{experience.org}</span>
        </div>
        <div className="ticket-score">
          <small>{portraitCopy.scoreLabel}</small>
          <strong>{portraitCopy.score}</strong>
        </div>
      </div>
    </div>
  )
}
