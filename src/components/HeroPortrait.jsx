import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useTransform } from 'framer-motion'
import manishPhoto from '../assets/manish.png'
import { easeOut } from '../lib/motion'
import { portraitCopy, experience, profile } from '../data/site'

const clockFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
  timeZone: 'Asia/Kolkata',
})

function useClock() {
  const [time, setTime] = useState(() => clockFormat.format(new Date()))
  useEffect(() => {
    const id = setInterval(() => setTime(clockFormat.format(new Date())), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function HeroPortrait({ mx, my }) {
  const reduced = useReducedMotion()
  const time = useClock()

  const frameX = useTransform(mx, (v) => v * 10)
  const frameY = useTransform(my, (v) => v * 8)
  const backX = useTransform(mx, (v) => v * -22)
  const backY = useTransform(my, (v) => v * -16)
  const floatX = useTransform(mx, (v) => v * 30)
  const floatY = useTransform(my, (v) => v * 22)

  const enter = (delay, from = { y: 24 }) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, ...from },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: { duration: 0.9, ease: easeOut, delay: reduced ? 0 : delay },
  })

  return (
    <div className="portrait">
      <motion.div className="portrait__back" style={{ x: backX, y: backY }} aria-hidden="true">
        <motion.span {...enter(0.5, { opacity: 0 })} className="portrait__back-fill" />
      </motion.div>

      <span className="portrait__dots" aria-hidden="true" />
      <span className="portrait__ring" aria-hidden="true" />
      <span className="portrait__spark portrait__spark--a" aria-hidden="true" />
      <span className="portrait__spark portrait__spark--b" aria-hidden="true" />

      <motion.div className="portrait__layer" style={{ x: frameX, y: frameY }}>
        <motion.span
          className="portrait__shadow"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: reduced ? 0 : 1 }}
        />
        <motion.div
          className="portrait__clip"
          initial={reduced ? { opacity: 0 } : { clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: reduced ? 0.4 : 1.25, ease: easeOut, delay: reduced ? 0 : 0.2 }}
        >
          <motion.img
            src={manishPhoto}
            width={1536}
            height={1024}
            alt={portraitCopy.alt}
            className="portrait__img"
            initial={reduced ? false : { scale: 1.22 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: easeOut, delay: 0.2 }}
          />
          <span className="portrait__shade" aria-hidden="true" />
          <span className="portrait__inner-line" aria-hidden="true" />
          <span className="portrait__tick portrait__tick--tl" aria-hidden="true" />
          <span className="portrait__tick portrait__tick--br" aria-hidden="true" />
        </motion.div>
      </motion.div>

      <motion.p {...enter(1.1, { x: 12 })} className="portrait__meta">
        <span className="portrait__clock">
          {profile.location.split(',')[0]} {time} {portraitCopy.zone}
        </span>
        <span>{portraitCopy.year}</span>
      </motion.p>

      <motion.div className="portrait__float portrait__float--status" style={{ x: floatX, y: floatY }}>
        <motion.div {...enter(1.0, { y: 30 })}>
          <div className="float-card float-card--drift">
            <p className="float-card__label">
              <span className="float-card__pulse" aria-hidden="true" />
              {portraitCopy.current}
            </p>
            <p className="float-card__title">{experience.role}</p>
            <p className="float-card__sub">{experience.org}</p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div className="portrait__float portrait__float--score" style={{ x: floatX, y: floatY }}>
        <motion.div {...enter(1.25, { y: -20 })}>
          <div className="float-card float-card--compact float-card--drift-alt">
            <p className="float-card__label">{portraitCopy.scoreLabel}</p>
            <p className="float-card__figure">{portraitCopy.score}</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
