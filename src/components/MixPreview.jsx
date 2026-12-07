import { useState } from 'react'
import './MixPreview.css'

const decks = [
  { label: 'A', offset: 1 },
  { label: 'B', offset: 4 },
]

function Deck({ label, offset, gain }) {
  return (
    <div className="mix-deck">
      <div className="mix-readout"><span>Deck {label}</span><output>{Math.round(gain * 100)}%</output></div>
      <div className="mix-wave" aria-hidden="true">
        {Array.from({ length: 42 }, (_, i) => {
          const peak = Math.abs(Math.sin(i * 0.36 + offset) * Math.cos(i * 0.91 + offset))
          return <i key={i} style={{ height: (8 + peak * 92) + '%', transform: 'scaleY(' + (0.14 + gain * 0.86) + ')' }} />
        })}
      </div>
    </div>
  )
}

export default function MixPreview() {
  const [position, setPosition] = useState(35)
  const angle = position * Math.PI / 200
  const gains = [Math.cos(angle), Math.sin(angle)]

  return (
    <article className="mix-feature" id="dj-nova">
      <div className="mix-copy">
        <p className="mix-kicker"><span aria-hidden="true">◉</span> Music software · In development</p>
        <h3>DJ<span>–</span>NOVA</h3>
        <p>I’m building an autonomous DJ that hands off between tracks. When a transition calls for a clean fade, one deck eases out as the next comes in.</p>
        <ul aria-label="DJ-NOVA technologies"><li>Spring Boot</li><li>FastAPI</li><li>React</li><li>PostgreSQL</li></ul>
      </div>
      <div className="mix-console">
        <div className="mix-label"><strong>Transition preview</strong><span>Visual demo</span></div>
        <div className="mix-decks">{decks.map((deck, index) => <Deck key={deck.label} {...deck} gain={gains[index]} />)}</div>
        <label htmlFor="crossfade">Crossfader</label>
        <input id="crossfade" type="range" min="0" max="100" value={position}
          aria-describedby="mix-hint" aria-valuetext={Math.round(gains[0] * 100) + '% deck A, ' + Math.round(gains[1] * 100) + '% deck B'}
          onChange={event => setPosition(Number(event.target.value))} />
        <p id="mix-hint">Move the fader to see each deck’s gain change.</p>
      </div>
    </article>
  )
}
