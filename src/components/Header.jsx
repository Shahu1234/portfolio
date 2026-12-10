import { useEffect, useState } from 'react'
import { profile } from '../data/content.js'

const links = [
  ['Work', '#work'],
  ['Services', '#services'],
  ['About', '#about'],
  ['Robotics', '#robotics'],
  ['Contact', '#contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-header__inner">
        <a href="#top" className="wordmark" aria-label="Shahajadi Akter — home">
          <span className="wordmark__name">Shahajadi Akter</span>
          <span className="wordmark__dot" aria-hidden="true">.</span>
        </a>

        <nav id="site-nav" className="site-nav" aria-label="Main">
          <ul>
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a className="site-nav__cv" href={profile.cv} download>
            Download CV
          </a>
        </nav>

        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="menu-toggle__bar" aria-hidden="true" />
          <span className="menu-toggle__bar" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
