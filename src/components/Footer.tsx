import { profile } from '../data/content'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <a className="mega" href={profile.emailHref} data-magnetic>
          Let’s talk ↗
        </a>
        <div className="footer-bar">
          <span>
            © {new Date().getFullYear()} {profile.name}. Built with React, Three.js and GSAP.
          </span>
          <nav aria-label="Social">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
