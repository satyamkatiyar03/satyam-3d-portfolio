import { useEffect, useState } from 'react'

type Phase = 'loading' | 'leaving' | 'gone'

export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)
  const [phase, setPhase] = useState<Phase>('loading')

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let timer = 0

    const finish = () => {
      setPhase('leaving')
      onDone()
      timer = window.setTimeout(() => setPhase('gone'), 1000)
    }

    if (reduce) {
      finish()
      return () => window.clearTimeout(timer)
    }

    const start = performance.now()
    const duration = 1700
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      setCount(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else timer = window.setTimeout(finish, 250)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
    }
  }, [onDone])

  if (phase === 'gone') return null

  return (
    <div className={`preloader ${phase === 'leaving' ? 'is-leaving' : ''}`} aria-hidden="true">
      <div className="pre-inner">
        <span className="pre-brand">SK</span>
        <div className="pre-bar">
          <i style={{ transform: `scaleX(${count / 100})` }} />
        </div>
        <span className="pre-count">{String(count).padStart(3, '0')}</span>
      </div>
    </div>
  )
}
