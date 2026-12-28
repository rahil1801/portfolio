'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import dynamic from 'next/dynamic'
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { NibrasMark } from '@/components/brand/NibrasMark'
import { site } from '@/data/portfolio'

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), { ssr: false })

/** If the 3D scene throws, the drawn version underneath simply stays. */
class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

type Mode = { lite: boolean; still: boolean }

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const [mode, setMode] = useState<Mode | null>(null)
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(true)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const copyOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const copyY = useTransform(scrollYProgress, [0, 0.4], [0, -90])
  const copyVisibility = useTransform(scrollYProgress, (p) => (p > 0.32 ? 'hidden' : 'visible'))

  // Load the scene after first paint, sized to the device.
  useEffect(() => {
    // Cheap check only: opening a test context blocks the main thread. If WebGL is
    // present but fails to start, SceneBoundary falls back to the drawn version.
    if (!('WebGL2RenderingContext' in window)) return
    const start = () => {
      const nav = navigator as Navigator & { deviceMemory?: number }
      setMode({
        still: matchMedia('(prefers-reduced-motion: reduce)').matches,
        lite:
          !matchMedia('(min-width: 1024px)').matches ||
          (nav.deviceMemory ?? 8) <= 2 ||
          navigator.hardwareConcurrency <= 2,
      })
    }
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(start, { timeout: 1200 })
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(start, 300)
    return () => clearTimeout(id)
  }, [])

  // Stop rendering when the hero is off screen or the tab is hidden.
  useEffect(() => {
    let onScreen = true
    const update = () => setActive(onScreen && !document.hidden)
    const observer = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      update()
    })
    observer.observe(section.current!)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const progress = useCallback(() => scrollYProgress.get(), [scrollYProgress])
  const onReady = useCallback(() => setReady(true), [])

  return (
    <section
      ref={section}
      id="home"
      data-nav="home"
      aria-label="Introduction"
      className="relative outline-none lg:h-[190vh] motion-reduce:lg:h-svh"
    >
      <div className="sticky top-0 h-svh min-h-[46rem] overflow-clip lg:min-h-[36rem]">
        {/* Drawn version: first paint, and the fallback without WebGL. */}
        <div className="hero-sky absolute inset-0" aria-hidden>
          <NibrasMark
            id="flame-hero"
            className={`absolute left-1/2 top-[5rem] h-[max(230px,calc(100%-36rem))] max-h-[460px] w-auto -translate-x-1/2 transition-opacity duration-700 lg:left-[71%] lg:top-[20%] lg:h-[56%] lg:max-h-none ${ready ? 'opacity-0' : ''}`}
          />
        </div>
        {mode && (
          <SceneBoundary
            onError={() => {
              setMode(null)
              setReady(false)
            }}
          >
            <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
              <HeroScene {...mode} progress={progress} active={active} onReady={onReady} />
            </div>
          </SceneBoundary>
        )}

        <motion.div
          style={{ opacity: copyOpacity, y: copyY, visibility: copyVisibility }}
          // Below lg the hero has no extra scroll length, so its copy never animates out.
          className="absolute inset-0 motion-reduce:!visible motion-reduce:!transform-none motion-reduce:!opacity-100 max-lg:!visible max-lg:!transform-none max-lg:!opacity-100"
        >
          <div className="hero-scrim absolute inset-0" aria-hidden />
          <div className="gutter relative flex h-full flex-col justify-end pb-7 lg:justify-center lg:pb-0 lg:pt-10">
            <div className="wrap">
              <p className="hero-line mb-4 text-sm tracking-[0.08em] text-bone/85 lg:mb-7 lg:text-[0.95rem]">
                FULL STACK DEVELOPER <span className="text-ember">•</span> AI ENTHUSIAST
              </p>
              <h1 className="text-[clamp(2.5rem,10.4vw,4rem)] font-normal leading-[0.98] tracking-[-0.04em] lg:text-[clamp(3.5rem,min(6vw,10.5vh),6.5rem)]">
                {['Building Digital', 'Experiences That', 'Illuminate Ideas.'].map((text, i) => (
                  <span key={text} className="hero-line" style={{ '--d': `${80 + i * 100}ms` } as React.CSSProperties}>
                    {text}{' '}
                  </span>
                ))}
              </h1>
              <p
                className="hero-line lead mt-5 max-w-[32rem] text-bone/85 lg:mt-8"
                style={{ '--d': '300ms' } as React.CSSProperties}
              >
                {site.intro}
              </p>
              <div
                className="hero-line mt-6 flex flex-wrap items-center gap-2.5 lg:mt-10 lg:gap-3"
                style={{ '--d': '400ms', display: 'flex' } as React.CSSProperties}
              >
                <a href="#work" className="btn btn-solid max-sm:w-full">
                  View My Work <ArrowUpRight aria-hidden />
                </a>
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-icon="down"
                  className="btn btn-line max-sm:flex-1 max-sm:!px-3"
                >
                  Download Resume <ArrowDownToLine aria-hidden className="max-sm:hidden" />
                </a>
                <a href="#contact" className="btn btn-line max-sm:flex-1 max-sm:!px-3">
                  Contact Me
                </a>
              </div>
              <p className="mt-5 flex items-center gap-2.5 text-[0.9rem] text-bone/80 lg:hidden">
                <span className="status-dot shrink-0" aria-hidden /> Open to opportunities, based in India
              </p>
            </div>
          </div>
          <ul className="gutter absolute inset-x-0 bottom-7 hidden lg:block">
            <li className="wrap flex flex-wrap items-center gap-x-10 gap-y-2 text-[0.95rem] text-bone/80">
              <span className="flex items-center gap-3">
                <span className="status-dot" aria-hidden /> Currently open to opportunities
              </span>
              <span>Based in India</span>
              <span>Production Technical Intern at Ardem Data Services</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
