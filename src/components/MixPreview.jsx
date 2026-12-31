import { ShopLights } from '../motion/StreetLights'
import { mixCopy } from '../data/site'
import { useRef, useState } from 'react'
import { useMotionView, useQuietMotion } from '../motion/useMotionView'
import ShopShutter from './ShopShutter'
import './MixPreview.css'

const decks = [
  { label: mixCopy.a, offset: 1 },
  { label: mixCopy.b, offset: 4 },
]

// The silhouette of each printed band is fixed. Only its gain and beat envelope move.
const waveBands = decks.map(({ offset }) =>
  [0, 1, 2].map((group) =>
    Array.from({ length: 14 }, (_, bar) => {
      const i = group * 14 + bar
      const half = 4 + 46 * Math.abs(Math.sin(i * 0.36 + offset) * Math.cos(i * 0.91 + offset))
      return `M${bar + 0.5} ${(50 - half).toFixed(1)}V${(50 + half).toFixed(1)}`
    }).join(' '),
  ),
)

function Deck({ label, offset, gain }) {
  return (
    <div
      className="mix-deck"
      style={{ '--gain': gain, '--pulse-length': offset === 1 ? '1.18s' : '1.31s' }}
    >
      <div className="mix-readout">
        <span>
          {mixCopy.deck} {label}
        </span>
        <output>
          {Math.round(gain * 100)}
          {mixCopy.percent}
        </output>
      </div>
      <div className="vu-light" aria-hidden="true">
        <i />
      </div>
      <div className="mix-wave" aria-hidden="true">
        {waveBands[offset === 1 ? 0 : 1].map((path, group) => (
          <svg
            className="wave-band"
            key={group}
            viewBox="0 0 14 100"
            preserveAspectRatio="none"
            style={{ '--phase': -group * 0.12 + 's' }}
          >
            <path d={path} fill="none" stroke="currentColor" strokeWidth=".72" />
          </svg>
        ))}
      </div>
    </div>
  )
}

export default function MixPreview() {
  const root = useRef(null)
  const awake = useMotionView(root),
    quiet = useQuietMotion()
  const [position, setPosition] = useState(35)
  const angle = (position * Math.PI) / 200
  const gains = [Math.cos(angle), Math.sin(angle)]

  return (
    <article ref={root} data-playing={awake && !quiet} className="mix-feature" id="dj-nova">
      <ShopLights />
      <div className="mix-copy">
        <p className="mix-kicker">
          <span aria-hidden="true">{mixCopy.disc}</span> {mixCopy.kicker}
        </p>
        <h3>{mixCopy.name}</h3>
        <p>{mixCopy.description}</p>
        <ul aria-label={mixCopy.techLabel}>
          <li>{mixCopy.spring}</li>
          <li>{mixCopy.api}</li>
          <li>{mixCopy.react}</li>
          <li>{mixCopy.postgres}</li>
        </ul>
        <img
          className="sound-art"
          src="/studio/mixing-desk.webp"
          width="764"
          height="335"
          loading="lazy"
          decoding="async"
          alt=""
        />
      </div>
      <div className="mix-console">
        <ShopShutter />
        <div className="mix-label">
          <strong>{mixCopy.preview}</strong>
          <span>{mixCopy.demo}</span>
        </div>
        <div className="mix-decks">
          {decks.map((deck, index) => (
            <Deck key={deck.label} {...deck} gain={gains[index]} />
          ))}
        </div>
        <label htmlFor="crossfade">{mixCopy.crossfader}</label>
        <input
          id="crossfade"
          type="range"
          min="0"
          max="100"
          value={position}
          aria-describedby="mix-hint"
          aria-valuetext={
            Math.round(gains[0] * 100) + mixCopy.gainA + Math.round(gains[1] * 100) + mixCopy.gainB
          }
          onChange={(event) => setPosition(Number(event.target.value))}
        />
        <p id="mix-hint">{mixCopy.hint}</p>
      </div>
    </article>
  )
}
