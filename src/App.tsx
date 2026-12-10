import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Work } from './components/Work'
import { Stack } from './components/Stack'
import { Process } from './components/Process'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Preloader } from './components/Preloader'
import { Cursor } from './components/Cursor'
import { useMotionBridge } from './hooks/useMotion'

// Three.js is code-split so the page shell paints fast.
const SceneRoot = lazy(() => import('./scene/SceneRoot'))

gsap.registerPlugin(ScrollTrigger)

export type Theme = 'dark' | 'light'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return 'dark'
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const handleReady = useCallback(() => setReady(true), [])
  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('theme', theme)
  }, [theme])

  useMotionBridge()

  // Smooth scrolling (Lenis) driven by GSAP's ticker.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ duration: 1.2, smoothWheel: true, anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  // Entrance + scroll-reveal animations, started once the preloader lifts.
  useEffect(() => {
    if (!ready) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'expo.out' } })
      intro
        .from('.hero .char', { yPercent: 110, rotateX: -60, duration: 1.3, stagger: 0.035 })
        .from(
          '.hero .kicker, .hero-role, .hero-copy, .hero-actions > *, .hero-meta li, .scroll-cue',
          { y: 28, opacity: 0, duration: 1, stagger: 0.08 },
          '-=1',
        )

      gsap.utils.toArray<HTMLElement>('[data-chapter]:not(.hero)').forEach((section) => {
        gsap.from(section.querySelectorAll('.reveal'), {
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: section, start: 'top 75%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v))
          },
        })
      })

      gsap.fromTo(
        '.timeline-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true },
        },
      )

      gsap.to('.hero-title', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
    })

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [ready])

  return (
    <>
      <Preloader onDone={handleReady} />
      <Cursor />
      <div className="progress" aria-hidden="true" />
      <Suspense fallback={null}>
        <SceneRoot theme={theme} />
      </Suspense>
      <div className="atmosphere" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="app-shell">
        <Nav theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Work />
          <Stack />
          <Process />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
