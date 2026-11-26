import { profile, timeline } from '../data/content'

export function Experience() {
  return (
    <section id="experience" className="section" data-chapter="5">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">05 — Path</span>
          <h2 className="display-lg">
            How the work <span className="outline">grew</span>
          </h2>
          <p className="lead">
            Three years at {profile.company}. Started as a React intern, shipped Next.js, and moved into full stack
            in March 2026.
          </p>
        </div>

        <div className="timeline">
          <span className="timeline-line" aria-hidden="true" />
          {timeline.map((t) => (
            <article className="glass timeline-item reveal" key={t.period}>
              <time>{t.period}</time>
              <h3>{t.title}</h3>
              <p className="company">{profile.company}</p>
              <p className="stack-line">{t.stack}</p>
              <p className="body-text">{t.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
