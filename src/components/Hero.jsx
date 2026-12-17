import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { heroCopy, heroStack, profile } from '../data/site'
import { Sprig } from './StreetArt'
import HeroPortrait from './HeroPortrait'
import '../styles/hero.css'

export default function Hero() {
  const reduced = useReducedMotion()
  return (
    <section className="hero">
      <div className="wrap hero-layout">
        <div className="hero-intro">
          <p className="eyebrow hero-label">
            <i aria-hidden="true" />
            {heroCopy.eyebrow}
          </p>
          <motion.div
            className="name-board"
            initial={reduced ? false : { rotate: -2.7 }}
            animate={{ rotate: -1 }}
            transition={{ type: 'spring', stiffness: 145, damping: 9 }}
          >
            <Sprig className="sprig sprig-left" />
            <h1 aria-label={profile.name}>
              <span>{profile.firstName}</span>{' '}
              <span>
                {profile.lastName}
                <b>{heroCopy.stop}</b>
              </span>
            </h1>
            <Sprig className="sprig sprig-right" />
          </motion.div>
          <p className="hero-lede">{profile.tagline}</p>
          <div className="hero-actions">
            <a href="#projects" className="button primary">
              {heroCopy.work}
              <ArrowDown size={18} />
            </a>
            <a href="#contact" className="text-link">
              {heroCopy.connect}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <HeroPortrait />
      </div>
      <div className="street-elevation" aria-hidden="true" />
      <div className="hero-ledger">
        <div className="wrap">
          <ul aria-label={heroCopy.technologies}>
            {heroStack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <a href="#projects">
            {heroCopy.selected}
            <ArrowDown size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
