import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { heroCopy, heroStack, profile } from '../data/site'
import { easeOut } from '../lib/motion'
import HeroPortrait from './HeroPortrait'
import Magnetic from './Magnetic'

const spring = { stiffness: 70, damping: 18, mass: 0.6 }

function Line({ text, start = 0, stop = false, delay, reduced }) {
  return (
    <span className="mask">
      <motion.span
        className="mask__inner"
        initial={reduced ? { opacity: 0 } : { y: '110%' }}
        animate={reduced ? { opacity: 1 } : { y: '0%' }}
        transition={{ duration: reduced ? 0.4 : 1.05, ease: easeOut, delay: reduced ? 0 : delay }}
      >
        {[...text].map((char, index) => (
          <span key={index} className="ch" style={{ '--i': start + index }}>
            {char}
          </span>
        ))}
        {stop ? <span className="hero__stop">{heroCopy.stop}</span> : null}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const reduced = useReducedMotion()
  const mx = useSpring(useMotionValue(0), spring)
  const my = useSpring(useMotionValue(0), spring)

  const onMove = (event) => {
    if (reduced || event.pointerType !== 'mouse') return
    mx.set(event.clientX / window.innerWidth - 0.5)
    my.set(event.clientY / window.innerHeight - 0.5)
  }

  const fade = (delay) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: easeOut, delay: reduced ? 0 : delay },
  })

  return (
    <section className="hero" onPointerMove={onMove}>
      <div className="wrap hero__grid grid12">
        <div className="hero__copy">
          <motion.p {...fade(0.15)} className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {heroCopy.eyebrow}
          </motion.p>

          <h1 className="hero__title">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true">
              <Line text={profile.firstName} delay={0.25} reduced={reduced} />
              <Line
                text={profile.lastName}
                start={profile.firstName.length}
                stop
                delay={0.37}
                reduced={reduced}
              />
            </span>
          </h1>

          <motion.p {...fade(0.75)} className="hero__lede">
            {profile.tagline}
          </motion.p>

          <motion.div {...fade(0.9)} className="hero__cta">
            <Magnetic>
              <a href="#projects" className="btn btn--solid">
                {heroCopy.work}
                <span className="btn__icon" aria-hidden="true">
                  <ArrowUpRight size={15} strokeWidth={2.4} />
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn btn--line">
                {heroCopy.connect}
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="hero__visual">
          <HeroPortrait mx={mx} my={my} />
        </div>
      </div>

      <motion.div {...fade(1.3)} className="wrap hero__foot">
        <ul className="hero__stack" aria-label={heroCopy.technologies}>
          {heroStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <a href="#projects" className="hero__scroll">
          <span>{heroCopy.selected}</span>
          <i aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  )
}
