import { concepts } from '@/data/portfolio'
import { MARK_HEIGHT, MARK_WIDTH, PATH_A, PATH_B } from '@/lib/blades'

/** Ideas, not finished work: blades that are drawn but not yet lit. */
export function WhatsNext() {
  return (
    <section
      id="next"
      data-nav="next"
      aria-labelledby="next-title"
      className="relative overflow-clip outline-none [background:radial-gradient(75%_60%_at_80%_0%,#3b2048,transparent_70%),linear-gradient(#1a1020,#0b0a0d)]"
    >
      <div className="gutter section-y">
        <div className="wrap">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <h2 id="next-title" data-reveal="line" className="title">
              Exploring What’s Next
            </h2>
            <p data-reveal className="lead max-w-[27rem] text-bone/80">
              Four ideas I want to build with Agentic and Generative AI. These are concepts, not finished projects.
            </p>
          </div>

          <ul className="mt-14 grid gap-x-3 gap-y-3 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
            {concepts.map((c, i) => (
              <li
                key={c.title}
                data-reveal
                style={{ '--d': `${i * 80}ms`, '--glow': 'rgb(166 108 192 / 0.5)' } as React.CSSProperties}
                className="concept lit flex flex-col rounded-2xl border border-dashed border-violet/55 p-7 lg:min-h-[29rem]"
              >
                <div className="flex items-start justify-between">
                  <svg
                    viewBox={`-6 -6 ${MARK_WIDTH + 12} ${MARK_HEIGHT + 12}`}
                    className="concept-blade h-24 w-auto lg:h-36"
                    aria-hidden
                    style={{ transform: `rotate(${[0, 14, -10, 24][i]}deg)` }}
                  >
                    <path d={PATH_A} />
                    <path d={PATH_B} />
                  </svg>
                  <span className="tag !border-violet/60 text-[#dcbfe8]">Concept</span>
                </div>
                <h3 className="mt-10 text-[1.6rem] leading-[1.12] tracking-[-0.02em] lg:mt-auto">{c.title}</h3>
                <p className="mt-3 text-bone/80 lg:min-h-[8.7rem]">{c.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
