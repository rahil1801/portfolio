import { expertise, skills } from '@/data/portfolio'

/** Line drawings of the three kinds of work. */
const drawings = {
  stack: (
    <>
      <path d="M100 26 178 62 100 98 22 62Z" />
      <path d="m22 92 78 36 78-36M22 122l78 36 78-36" />
      <path d="M100 98v0" />
    </>
  ),
  agents: (
    <>
      <circle cx="100" cy="92" r="24" />
      <circle cx="36" cy="44" r="13" />
      <circle cx="166" cy="38" r="13" />
      <circle cx="40" cy="146" r="13" />
      <circle cx="162" cy="142" r="13" />
      <path d="m47 52 33 26M155 46l-35 32M50 138l32-30M151 134l-33-26" />
    </>
  ),
  pipeline: (
    <>
      <path d="M24 92h34M96 92h16M150 92h26" />
      <circle cx="77" cy="92" r="19" />
      <path d="M112 72h38v40h-38z" />
      <path d="M77 73V46h54v26M131 112v26H77v-27" />
      <path d="m168 84 9 8-9 8" />
    </>
  ),
}

export function Expertise() {
  return (
    <section id="expertise" data-nav="expertise" aria-labelledby="expertise-title" className="outline-none">
      <div className="gutter section-y">
        <div className="wrap">
          <h2 id="expertise-title" data-reveal="line" className="title max-w-[14ch]">
            Expertise, from interface to infrastructure
          </h2>

          <div className="mt-12 grid gap-3 lg:mt-20 lg:grid-cols-3">
            {expertise.map((e, i) => (
              <article
                key={e.title}
                data-reveal
                style={{ '--d': `${i * 90}ms`, '--glow': e.glow } as React.CSSProperties}
                className="lit flex flex-col rounded-2xl bg-soot p-7 sm:p-9 lg:min-h-[33rem]"
              >
                <svg
                  viewBox="0 0 200 184"
                  className="-ml-3 h-36 w-auto self-start text-bone/85 lg:h-44"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  aria-hidden
                >
                  {drawings[e.icon]}
                </svg>
                <h3 className="mt-8 text-[1.75rem] leading-[1.1] tracking-[-0.02em] lg:mt-auto lg:text-[2rem]">{e.title}</h3>
                <p className="mt-3 text-bone/80">{e.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {e.tech.map((t) => (
                    <li key={t} className="tag">{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <h3 data-reveal="line" className="mt-24 text-[clamp(1.9rem,3.6vw,3rem)] leading-none tracking-[-0.03em] lg:mt-36">
            Technical skills
          </h3>
          <dl className="skills mt-8 border-t border-bone/15 lg:mt-12">
            {skills.map((s) => (
              <div
                key={s.group}
                data-reveal
                className="skill-row grid gap-x-10 gap-y-2 border-b border-bone/15 py-6 md:grid-cols-[13rem_1fr] lg:py-7"
              >
                  <dt className="pt-1 text-smoke">{s.group}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-x-7 gap-y-1.5 font-display text-[clamp(1.35rem,2.5vw,2.15rem)] leading-tight tracking-[-0.02em]">
                      {s.items.map((item) => (
                        <li key={item} className="skill">{item}</li>
                      ))}
                    </ul>
                  </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
