import { useEffect } from 'react'

// Shared, non-reactive motion state. The 3D scene reads this every frame,
// so scrolling never triggers React re-renders.
export const motion = {
  chapter: 0, // continuous index: 0 = hero, 1 = about, ... (fractional between sections)
  px: 0, // pointer x in [-1, 1]
  py: 0, // pointer y in [-1, 1]
}

export function useMotionBridge() {
  useEffect(() => {
    let raf = 0

    const compute = () => {
      raf = 0
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'))
      if (els.length === 0) return

      const y = window.scrollY + window.innerHeight * 0.5
      const tops = els.map((el) => el.getBoundingClientRect().top + window.scrollY)

      let f = 0
      for (let i = 0; i < tops.length; i++) {
        const next = tops[i + 1]
        if (next === undefined || y < next) {
          const span = next === undefined ? window.innerHeight : next - tops[i]
          const frac = (y - tops[i]) / Math.max(1, span)
          f = i + Math.min(1, Math.max(0, frac))
          break
        }
      }
      motion.chapter = f
    }

    const requestCompute = () => {
      if (!raf) raf = requestAnimationFrame(compute)
    }

    const onPointer = (e: PointerEvent) => {
      motion.px = (e.clientX / window.innerWidth) * 2 - 1
      motion.py = (e.clientY / window.innerHeight) * 2 - 1
    }

    compute()
    window.addEventListener('scroll', requestCompute, { passive: true })
    window.addEventListener('resize', requestCompute)
    window.addEventListener('pointermove', onPointer, { passive: true })

    return () => {
      window.removeEventListener('scroll', requestCompute)
      window.removeEventListener('resize', requestCompute)
      window.removeEventListener('pointermove', onPointer)
      cancelAnimationFrame(raf)
    }
  }, [])
}
