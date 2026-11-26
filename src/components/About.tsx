import { profile, stats } from '../data/content'
import { TiltCard } from './TiltCard'

export function About() {
  return (
    <section id="about" className="section" data-chapter="1">
      <div className="wrap">
        <div className="about-copy">
          <div className="reveal">
            <span className="eyebrow">01 — About</span>
            <h2 className="display-lg">
              Engineer who ships <span className="outline">screens</span> and{' '}
              <span className="outline">servers</span>.
            </h2>
          </div>
          <p className="lead reveal">{profile.about}</p>
          <blockquote className="quote reveal">“{profile.quote}”</blockquote>
        </div>

        <div className="stat-grid">
          {stats.map((s) => (
            <div className="reveal" key={s.label}>
              <TiltCard className="glass stat">
                <strong>
                  <span data-count={s.value}>0</span>
                  {s.suffix}
                </strong>
                <span>{s.label}</span>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
