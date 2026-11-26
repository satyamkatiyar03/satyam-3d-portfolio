import { processSteps } from '../data/content'
import { TiltCard } from './TiltCard'

export function Process() {
  return (
    <section id="process" className="section" data-chapter="4">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">04 — Process</span>
          <h2 className="display-lg">
            How a piece of work <span className="outline">moves</span>
          </h2>
        </div>

        <div className="process-grid">
          {processSteps.map((s) => (
            <div className="reveal" key={s.id}>
              <TiltCard className="glass step">
                <span className="step-num">{s.id}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
