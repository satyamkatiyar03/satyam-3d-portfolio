import { workKinds } from '../data/content'
import { TiltCard } from './TiltCard'

export function Work() {
  return (
    <section id="work" className="section" data-chapter="2">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">02 — Work</span>
          <h2 className="display-lg">
            Four kinds of work <span className="outline">I take on</span>
          </h2>
          <p className="lead">
            Interfaces, APIs, data collection, and browser automation. Pick the lane that matches the job.
          </p>
        </div>

        <div className="work-grid">
          {workKinds.map((item) => (
            <div className="reveal" key={item.id}>
              <TiltCard className="glass work-card">
                <div className="work-top">
                  <span className="work-id">{item.id}</span>
                  <span className="tag">{item.stack}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <ul>
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
