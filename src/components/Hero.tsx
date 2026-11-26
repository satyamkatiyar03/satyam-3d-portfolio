import { useEffect, useState } from 'react'
import { profile, roles } from '../data/content'

function chars(text: string) {
  return text.split('').map((c, i) => (
    <span className="char" key={`${c}-${i}`}>
      {c === ' ' ? '\u00a0' : c}
    </span>
  ))
}

export function Hero() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = window.setInterval(() => setI((v) => (v + 1) % roles.length), 2600)
    return () => window.clearInterval(t)
  }, [])

  return (
    <section id="top" className="hero" data-chapter="0">
      <div className="wrap">
        <p className="kicker">
          <span className="pulse" aria-hidden="true" />
          {profile.since} · Digitem
        </p>

        <h1 className="hero-title" aria-label={`${profile.brand} ${profile.brandLast}`}>
          <span className="hero-line" aria-hidden="true">
            {chars(profile.brand)}
          </span>
          <span className="hero-line is-outline" aria-hidden="true">
            {chars(profile.brandLast)}
          </span>
        </h1>

        <p className="hero-role">
          <span key={i} className="role-swap">
            {roles[i]}
          </span>
        </p>

        <p className="hero-copy">{profile.tagline}</p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#contact" data-magnetic>
            Let’s build
          </a>
          <a className="btn btn-ghost" href="#work" data-magnetic>
            Explore the work
          </a>
        </div>

        <ul className="hero-meta">
          <li>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </li>
          <li>
            <a href={profile.emailHref}>{profile.email}</a>
          </li>
          <li>{profile.location}</li>
        </ul>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span />
        Scroll
      </div>
    </section>
  )
}
