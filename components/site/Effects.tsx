'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'
import { scrollToId, setLenis } from './scroll'

/**
 * Page-wide behaviour in one place: smooth scrolling, reveal on scroll,
 * in-page links and pointer-lit panels. Renders nothing.
 */
export function Effects() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches

    let lenis: Lenis | null = null
    let raf = 0
    if (!reduced && mouse) {
      lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 })
      setLenis(lenis)
      const loop = (t: number) => {
        lenis?.raf(t)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue
          e.target.classList.add('is-in')
          observer.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]')
      const id = link?.getAttribute('href')?.slice(1)
      if (!id || !document.getElementById(id)) return
      e.preventDefault()
      scrollToId(id)
    }
    const onPointer = (e: PointerEvent) => {
      const panel = (e.target as Element).closest?.<HTMLElement>('.lit')
      if (!panel) return
      const r = panel.getBoundingClientRect()
      panel.style.setProperty('--x', `${e.clientX - r.left}px`)
      panel.style.setProperty('--y', `${e.clientY - r.top}px`)
    }
    document.addEventListener('click', onClick)
    if (mouse) document.addEventListener('pointermove', onPointer, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      lenis?.destroy()
      setLenis(null)
      observer.disconnect()
      document.removeEventListener('click', onClick)
      document.removeEventListener('pointermove', onPointer)
    }
  }, [])

  return null
}
