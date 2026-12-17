import { mixCopy } from '../data/site'
import { useState } from 'react'
import SoundStall from './SoundStall'
import ShopShutter from './ShopShutter'
import './MixPreview.css'

const decks = [
  { label: mixCopy.a, offset: 1 },
  { label: mixCopy.b, offset: 4 },
]

function Deck({ label, offset, gain }) {
  return (
    <div className="mix-deck">
      <div className="mix-readout">
        <span>
          {mixCopy.deck} {label}
        </span>
        <output>
          {Math.round(gain * 100)}
          {mixCopy.percent}
        </output>
      </div>
      <div className="mix-wave" aria-hidden="true">
        {Array.from({ length: 42 }, (_, i) => {
          const peak = Math.abs(Math.sin(i * 0.36 + offset) * Math.cos(i * 0.91 + offset))
          return (
            <i
              key={i}
              style={{
                height: 8 + peak * 92 + '%',
                transform: 'scaleY(' + (0.14 + gain * 0.86) + ')',
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

export default function MixPreview() {
  const [position, setPosition] = useState(35)
  const angle = (position * Math.PI) / 200
  const gains = [Math.cos(angle), Math.sin(angle)]

  return (
    <article className="mix-feature" id="dj-nova">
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
        <SoundStall />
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
