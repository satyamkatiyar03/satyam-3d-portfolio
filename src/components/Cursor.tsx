import { useEffect, useRef } from 'react'

/** Dot + trailing ring cursor, with magnetic pull on [data-magnetic] elements. Fine pointers only. */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.documentElement.classList.add('has-cursor')

    let x = 0
    let y = 0
    let rx = 0
    let ry = 0
    let raf = 0
    let magnet: HTMLElement | null = null

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`

      const target = e.target instanceof Element ? e.target : null
      const hit = (target?.closest('[data-magnetic]') as HTMLElement | null) ?? null

      if (magnet && magnet !== hit) magnet.style.transform = ''
      magnet = hit
      if (hit) {
        const r = hit.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        hit.style.transform = `translate3d(${(x - cx) * 0.25}px, ${(y - cy) * 0.35}px, 0)`
      }

      const interactive = target?.closest('a, button, input, textarea, .tilt, [data-magnetic]')
      ring.classList.toggle('is-hover', !!interactive)
    }

    const loop = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  )
}
