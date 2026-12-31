import { Pause, Play } from 'lucide-react'
import { motionControls } from '../data/motionControls'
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
  const [paused, setPaused] = useState(false)
  return (
    <div className="studio" ref={root}>
      <div className="portrait-hanger">
        <div className="portrait-swing" data-moving={visible && !paused}>
          <svg className="portrait-wire" viewBox="0 0 320 44" preserveAspectRatio="none" aria-hidden="true">
            <path d="M18 46 158 3q2-1 4 0l140 43" fill="none" stroke="#48443a" strokeWidth="1.8"
              strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <figure className="studio-frame">
            <img className="studio-photo" src={manishPhoto} width="1152" height="768"
              fetchPriority="high" alt={portraitCopy.alt} />
            <figcaption>{portraitCopy.year}</figcaption>
          </figure>
        </div>
      </div>
      <div className="portrait-controls">
        <p className="studio-time">
          {profile.location.split(',')[0]} {time} {portraitCopy.zone}
        </p>
        <button type="button" className="portrait-toggle"
          aria-label={paused ? motionControls.resumeFrame : motionControls.pauseFrame}
          onClick={() => setPaused((value) => !value)}>
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      </div>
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
