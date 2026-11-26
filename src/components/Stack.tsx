import { Fragment } from 'react'
import { stack } from '../data/content'

export function Stack() {
  const row = [...stack, ...stack]

  return (
    <section id="stack" className="section" data-chapter="3">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">03 — Stack</span>
          <h2 className="display-lg">
            The tools that <span className="outline">ship</span> the work
          </h2>
          <p className="lead">
            Product UI, APIs, scraping, browser automation, and the systems that keep auth and delivery tidy.
          </p>
        </div>
      </div>

      <div className="marquee reveal" aria-hidden="true">
        <div className="marquee-track">
          {row.map((s, i) => (
            <Fragment key={`a-${i}`}>
              <span className={`marquee-word ${i % 3 === 0 ? 'is-solid' : ''}`}>{s.name}</span>
              <span className="marquee-dot" />
            </Fragment>
          ))}
        </div>
      </div>

      <div className="marquee is-reverse reveal" aria-hidden="true">
        <div className="marquee-track">
          {row.map((s, i) => (
            <span className="marquee-chip" key={`b-${i}`}>
              {s.desc}
            </span>
          ))}
        </div>
      </div>

      <ul className="sr-only">
        {stack.map((s) => (
          <li key={s.name}>
            {s.name}: {s.desc}
          </li>
        ))}
      </ul>
    </section>
  )
}
