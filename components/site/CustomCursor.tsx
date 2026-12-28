'use client'

import { useEffect, useRef } from 'react'

/**
 * A soft light carried by the pointer. The system cursor stays, so nothing
 * gets harder to aim at. Mouse only, off for reduced motion.
 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return

    let raf = 0
    let x = 0
    let y = 0
    let tx = 0
    let ty = 0
    const tick = () => {
      x += (tx - x) * 0.14
      y += (ty - y) * 0.14
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      // Sleeps once it has caught up with the pointer.
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0
    }
    const move = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      if (el.style.opacity !== '1') {
        x = tx
        y = ty
        el.style.opacity = '1'
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const leave = () => (el.style.opacity = '0')
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 opacity-0 transition-opacity duration-500 will-change-transform"
    >
      <div className="-ml-40 -mt-40 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(251_175_63/0.11),transparent)]" />
    </div>
  )
}
