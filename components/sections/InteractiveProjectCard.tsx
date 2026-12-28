'use client'

import { useRef } from 'react'
import type { Project } from '@/data/portfolio'
import { ProjectLinks } from './ProjectDialog'
import { ProjectVisual } from './ProjectVisual'

type Props = {
  project: Project
  active: boolean
  onOpen: () => void
}

/**
 * One project on its stage. On small screens it is a card in a list; on large
 * ones the stylesheet turns it into a full-screen scene inside the pinned
 * showcase (see `.project` in globals.css).
 */
export function InteractiveProjectCard({ project, active, onOpen }: Props) {
  const tilt = useRef<HTMLDivElement>(null)

  // The screen leans toward the pointer. Written straight to the element, no re-render.
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !tilt.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    tilt.current.style.transform = `rotateY(${x * 14}deg) rotateX(${y * -9}deg)`
  }
  const onPointerLeave = () => {
    if (tilt.current) tilt.current.style.transform = ''
  }

  return (
    <article
      className="project"
      data-active={active}
      style={{ '--field': project.field } as React.CSSProperties}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-labelledby={`project-${project.slug}`}
    >
      <div className="stage-light absolute inset-0 -z-10" aria-hidden />
      <div className="stage-beam absolute -top-[4%] bottom-[6%] left-[36%] -z-10 w-[70%]" aria-hidden />

      <div className="wrap grid h-full items-center gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[5vw]">
        <div className="project-object lg:order-2">
          <div ref={tilt} className="transition-transform duration-500 ease-out [transform-style:preserve-3d]">
            <button
              onClick={onOpen}
              className="screen block w-full cursor-pointer text-left"
            >
              <span className="screen-face block">
                <ProjectVisual project={project} sizes="(min-width: 1024px) 55vw, 92vw" />
              </span>
              <span className="sr-only">Open details of {project.title}</span>
            </button>
          </div>
        </div>

        <div className="project-copy lg:order-1">
          <p className="text-bone/85" style={{ '--i': 0 } as React.CSSProperties}>
            {project.category}
          </p>
          <h3
            id={`project-${project.slug}`}
            className="mt-2 text-[clamp(1.9rem,min(4.1vw,7vh),4rem)] font-normal leading-[1] tracking-[-0.035em] lg:mt-3"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            {project.title}
          </h3>
          <p className="lead mt-4 max-w-[34rem] text-bone/90 lg:mt-6" style={{ '--i': 2 } as React.CSSProperties}>
            {project.description}
          </p>
          <ul
            className="mt-5 flex flex-wrap gap-2 lg:mt-6"
            aria-label="Technologies"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            {project.tech.map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
          </ul>
          <div className="mt-6 lg:mt-9" style={{ '--i': 4 } as React.CSSProperties}>
            <ProjectLinks project={project}>
              <button onClick={onOpen} className="link cursor-pointer sm:not-first:ml-1.5">
                Details<span className="sr-only"> of {project.title}</span>
              </button>
            </ProjectLinks>
          </div>
        </div>
      </div>
    </article>
  )
}
