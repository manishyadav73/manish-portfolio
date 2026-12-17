import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { navCopy, navLinks, profile } from '../data/site'
import { easeOut } from '../lib/motion'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [ids])

  return active
}

const sectionIds = navLinks.map((link) => link.href.slice(1))

export default function Navbar() {
  const reduced = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
    <motion.header
      initial={reduced ? { opacity: 0 } : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: easeOut, delay: 0.1 }}
      className={`nav${scrolled || open ? ' nav--solid' : ''}`}
    >
      <nav className="wrap nav__bar" aria-label={navCopy.primary}>
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
          {navCopy.brand}<span>{navCopy.suffix}</span>
        </a>

        <ul className="nav__links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav__link${active === link.href.slice(1) ? ' is-active' : ''}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__end">
          <a href={profile.github} target="_blank" rel="noreferrer" className="nav__github">
            <GitHubIcon size={15} />
            {navCopy.github}
          </a>
          <button
            type="button"
            className={`nav__toggle${open ? ' is-open' : ''}`}
            aria-label={open ? navCopy.closeMenu : navCopy.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav__toggle-text">{open ? navCopy.close : navCopy.menu}</span>
            <span className="nav__toggle-bars" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </nav>
      {reduced ? null : <motion.i className="nav__progress" style={{ scaleX: progress }} aria-hidden="true" />}
    </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="sheet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="sheet__links">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: easeOut, delay: reduced ? 0 : 0.06 + index * 0.05 }}
                >
                  <a href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="sheet__foot">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GitHubIcon size={16} /> {navCopy.github}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon size={16} /> {navCopy.linkedin}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
