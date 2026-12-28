'use client'

import { motion, useScroll } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

/** A thread of light that follows the reader down the timeline. */
export function TimelineLight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end 0.6'] })
  return (
    <div ref={ref} className="relative pl-8 lg:pl-0">
      <div aria-hidden className="absolute bottom-0 left-[5px] top-0 w-px bg-bone/18 lg:left-[33.333%]">
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="h-full w-px origin-top bg-gradient-to-b from-gold to-ember shadow-[0_0_14px_2px_rgb(247_128_60/0.5)] motion-reduce:!transform-none"
        />
      </div>
      {children}
    </div>
  )
}
