import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { heroCopy, heroStack, profile } from '../data/site'
import OpeningSign from '../motion/OpeningSign'
import HeroPortrait from './HeroPortrait'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-layout">
        <div className="hero-intro">
          <p className="eyebrow hero-label">
            <i aria-hidden="true" />
            {heroCopy.eyebrow}
          </p>
          <OpeningSign />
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
