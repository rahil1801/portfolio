'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { ArrowUpRight, Github, X } from 'lucide-react'
import { useRef } from 'react'
import type { Project } from '@/data/portfolio'
import { ProjectVisual } from './ProjectVisual'

/** The expanded view of one project. */
export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const opener = useRef<HTMLElement | null>(null)

  return (
    <Dialog.Root open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay
          data-lenis-prevent
          className="dialog-overlay fixed inset-0 z-[70] overflow-y-auto bg-night/85 p-3 backdrop-blur-sm sm:p-8"
        >
          {project && (
            <Dialog.Content
              // There is no Dialog.Trigger, so remember who opened it and hand focus back.
              onOpenAutoFocus={() => {
                opener.current = document.activeElement as HTMLElement | null
              }}
              onCloseAutoFocus={(e) => {
                e.preventDefault()
                opener.current?.focus({ preventScroll: true })
              }}
              className="dialog-panel relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-soot focus:outline-none"
              style={{ '--field': project.field } as React.CSSProperties}
            >
              <Dialog.Close
                aria-label="Close project"
                className="absolute right-3 top-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-night/85 text-bone hover:bg-night"
              >
                <X aria-hidden className="size-5" />
              </Dialog.Close>

              <div className="stage-light px-4 pb-0 pt-16 sm:px-16 sm:pt-20">
                <div className="screen !rounded-b-none !pb-0">
                  <div className="screen-face !rounded-b-none">
                    <ProjectVisual project={project} sizes="(min-width: 1024px) 60rem, 95vw" />
                  </div>
                </div>
              </div>

              <div className="grid gap-x-14 gap-y-8 p-6 sm:p-12 md:grid-cols-[1fr_1.15fr]">
                <div>
                  <p className="text-smoke">{project.category}</p>
                  <Dialog.Title className="mt-2 text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.05] tracking-[-0.03em]">
                    {project.title}
                  </Dialog.Title>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tech.map((t) => (
                      <li key={t} className="tag">{t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Dialog.Description className="lead">{project.description}</Dialog.Description>
                  <ul className="mt-6 divide-y divide-bone/12 border-y border-bone/12">
                    {project.details.map((d) => (
                      <li key={d} className="py-3.5 text-bone/85">{d}</li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function ProjectLinks({ project, children }: { project: Project; children?: React.ReactNode }) {
  if (!project.live && !project.github && !children) return null
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn bg-bone text-night hover:bg-white">
          Live Demo <ArrowUpRight aria-hidden />
          <span className="sr-only">of {project.title}</span>
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          <Github aria-hidden /> GitHub
          <span className="sr-only">repository for {project.title}</span>
        </a>
      )}
      {children}
    </div>
  )
}
