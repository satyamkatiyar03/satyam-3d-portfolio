import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/content'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  // Scroll progress + "scrolled" state, written straight to the DOM (no re-renders).
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--progress', String(max > 0 ? window.scrollY / max : 0))
      document.documentElement.classList.toggle('is-scrolled', window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className="nav">
      <div className="nav-pill">
        <a className="brand" href="#top" onClick={close}>
          <span className="brand-box">SK</span>
          <span>
            Satyam <em>Katiyar</em>
          </span>
        </a>

        <nav aria-label="Primary">
          <ul className={`nav-links ${open ? 'is-open' : ''}`}>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={l.href} className={active === l.id ? 'is-active' : ''} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-right">
          <a className="btn btn-primary btn-sm" href={profile.emailHref} data-magnetic>
            Hire me
          </a>
          <button
            className={`nav-toggle ${open ? 'is-open' : ''}`}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
