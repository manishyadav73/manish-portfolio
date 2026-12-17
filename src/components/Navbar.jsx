import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navCopy, navLinks, profile } from '../data/site'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'
import { Pushcart } from './StreetArt'
import '../styles/navigation.css'

function CartProgress() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const position = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const turn = useTransform(scrollYProgress, [0, 1], [0, 2160])
  return (
    <div className="cart-rail" aria-hidden="true">
      <motion.i style={{ scaleX: reduced ? 0 : scrollYProgress }} />
      <motion.div className="cart-track" style={{ x: reduced ? 0 : position }}>
        <Pushcart className="rail-cart" turn={reduced ? 0 : turn} compact />
      </motion.div>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggle = useRef(null)
  const header = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '0px 0px -65% 0px' },
    )
    for (const { href } of navLinks) observer.observe(document.querySelector(href))
    const desktop = window.matchMedia('(min-width: 900px)')
    const close = () => setOpen(false)
    desktop.addEventListener('change', close)
    return () => {
      observer.disconnect()
      desktop.removeEventListener('change', close)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    function clickAway(event) {
      if (!header.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', clickAway)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', clickAway)
    }
  }, [open])
  const links = navLinks.map((link) => (
    <li key={link.href}>
      <a
        href={link.href}
        aria-current={active === link.href.slice(1) ? 'location' : undefined}
        onClick={() => setOpen(false)}
      >
        {link.label}
      </a>
    </li>
  ))
  return (
    <header
      className="street-nav"
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <nav className="wrap nav-bar" aria-label={navCopy.primary}>
        <a className="wordmark" href="#top" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 36 36" width="36" aria-hidden="true">
            <rect x="1" y="1" width="34" height="34" rx="4" fill="#9a3c29" />
            <path d="M5 30V6h5l8 13 8-13h5v24h-5V15l-8 13-8-13v15Z" fill="#f4ecd9" />
          </svg>
          <span>
            {navCopy.brand}
            <em>{navCopy.suffix}</em>
          </span>
        </a>
        <ul className="nav-links">{links}</ul>
        <a href={profile.github} className="nav-git" target="_blank" rel="noreferrer">
          <GitHubIcon />
          {navCopy.github}
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? navCopy.closeMenu : navCopy.openMenu}
          onClick={() => setOpen(!open)}
        >
          {open ? navCopy.close : navCopy.menu}
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        <div id="mobile-menu" className="mobile-menu" hidden={!open}>
          <ul>{links}</ul>
          <div>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GitHubIcon />
              {navCopy.github}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon />
              {navCopy.linkedin}
            </a>
          </div>
        </div>
      </nav>
      <CartProgress />
    </header>
  )
}
