'use client'

import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useRef, useState } from 'react'
import { pauseScroll, scrollToY } from '@/components/site/scroll'
import { projects, type Project } from '@/data/portfolio'
import { InteractiveProjectCard } from './InteractiveProjectCard'
import { ProjectDialog } from './ProjectDialog'

const shortNames: Record<string, string> = {
  'workflow-builder': 'Workflow Builder',
  'ai-operations-assistant': 'Operations Assistant',
  'ai-test-case-generator': 'Test Case Generator',
  'intent-based-chatbot': 'Chatbot',
  auctioneer: 'Auctioneer',
  'medical-insurance-predictor': 'Insurance Predictor',
  'blogging-application': 'Blogging App',
}

export function ProjectShowcase() {
  const showcase = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [openProject, setOpenProject] = useState<Project | null>(null)
  const { scrollYProgress } = useScroll({ target: showcase, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const next = Math.min(projects.length - 1, Math.max(0, Math.floor(p * projects.length)))
    if (next === active) return
    setDirection(next > active ? 1 : -1)
    setActive(next)
  })

  const goTo = (i: number) => {
    const el = showcase.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    scrollToY(top + ((i + 0.5) / projects.length) * (el.offsetHeight - window.innerHeight))
  }

  const open = (project: Project | null) => {
    setOpenProject(project)
    pauseScroll(Boolean(project))
  }

  return (
    <section id="work" data-nav="work" aria-labelledby="work-title" className="relative outline-none">
      <div className="gutter relative z-10 pb-14 pt-24 motion-safe:lg:-mt-[38vh] lg:pb-24 lg:pt-32">
        <div className="wrap grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <h2 id="work-title" data-reveal="line" className="title !text-[clamp(3rem,9.5vw,9rem)]">
            Selected Works
          </h2>
          <p data-reveal className="lead max-w-[25rem] text-smoke lg:pb-4">
            A collection of projects exploring software engineering, AI, automation, and creative problem-solving.
          </p>
        </div>
      </div>

      <div
        ref={showcase}
        className="showcase"
        style={{ '--count': projects.length, '--dir': direction } as React.CSSProperties}
      >
        <div className="showcase-pin">
          <div className="project-list mx-auto max-w-3xl px-3 sm:px-5 lg:max-w-none">
            {projects.map((project, i) => (
              <InteractiveProjectCard
                key={project.slug}
                project={project}
                active={i === active}
                onOpen={() => open(project)}
              />
            ))}
          </div>

          <nav aria-label="Projects" className="stage-index gutter absolute inset-x-0 bottom-6 z-10">
            <ol className="wrap grid grid-cols-7 gap-4">
              {projects.map((project, i) => (
                <li key={project.slug}>
                  <button
                    onClick={() => goTo(i)}
                    aria-current={i === active ? 'true' : undefined}
                    className={`group w-full cursor-pointer pt-1 text-left text-[0.9rem] leading-tight transition-colors duration-300 ${
                      i === active ? 'text-bone' : 'text-bone/70 hover:text-bone'
                    }`}
                  >
                    <span className="mb-2.5 block h-0.5 overflow-hidden rounded-full bg-bone/25">
                      <span
                        className={`block h-full origin-left bg-bone transition-transform duration-700 ${
                          i === active ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </span>
                    {shortNames[project.slug]}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>

      <ProjectDialog project={openProject} onClose={() => open(null)} />
    </section>
  )
}
