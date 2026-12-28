import { ArrowUpRight } from 'lucide-react'
import { certifications, education, experience } from '@/data/portfolio'
import { TimelineLight } from './TimelineLight'

export function Experience() {
  return (
    <section id="experience" data-nav="experience" aria-labelledby="experience-title" className="bg-soot outline-none">
      <div className="gutter section-y">
        <div className="wrap">
          <h2 id="experience-title" data-reveal="line" className="title">
            Experience
          </h2>

          <div className="mt-14 lg:mt-24">
            <TimelineLight>
              <ol className="space-y-20 lg:space-y-32">
                {experience.map((job) => (
                  <li key={job.company} className="relative grid gap-6 lg:grid-cols-3 lg:gap-0">
                    <span
                      aria-hidden
                      className={`absolute -left-8 top-2.5 size-[11px] rounded-full ring-8 ring-soot lg:left-[33.333%] lg:-translate-x-[5px] ${
                        job.current ? 'bg-gold' : 'bg-smoke'
                      }`}
                    />
                    <div data-reveal className="lg:pr-12">
                      <p className="font-display text-xl leading-snug tracking-[-0.01em] lg:text-2xl">{job.period}</p>
                      <p className="mt-1.5 text-smoke">{job.meta}</p>
                    </div>
                    <div data-reveal className="lg:col-span-2 lg:pl-16">
                      <h3 className="text-[clamp(1.75rem,3.4vw,2.9rem)] leading-[1.05] tracking-[-0.03em]">{job.role}</h3>
                      <p className="mt-2 text-lg text-ember">{job.company}</p>
                      <ul className="mt-7 max-w-[46rem] divide-y divide-bone/12 border-y border-bone/12">
                        {job.points.map((p) => (
                          <li key={p} className="py-3.5 text-bone/85">{p}</li>
                        ))}
                      </ul>
                      <ul className="mt-7 flex flex-wrap gap-2" aria-label="Skills used">
                        {job.skills.map((s) => (
                          <li key={s} className="tag">{s}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </TimelineLight>
          </div>

          <h2 data-reveal="line" className="mt-28 text-[clamp(2.1rem,4.4vw,3.75rem)] leading-none tracking-[-0.035em] lg:mt-44">
            Education
          </h2>
          <div className="mt-8 grid gap-3 lg:mt-12 lg:grid-cols-[1.6fr_1fr]">
            {education.map((e) => (
              <article key={e.title} data-reveal className="flex flex-col rounded-2xl bg-ash p-7 sm:p-9">
                <p className="text-smoke">{e.period}</p>
                <h3 className="mt-3 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.12] tracking-[-0.02em]">{e.title}</h3>
                <p className="mt-3 text-bone/85">
                  {e.school}
                  <br />
                  {e.place}
                </p>
                {e.coursework.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Coursework">
                    {e.coursework.map((c) => (
                      <li key={c} className="tag">{c}</li>
                    ))}
                  </ul>
                )}
                <p className="mt-auto pt-10 font-display text-[clamp(1.75rem,3vw,2.6rem)] leading-none tracking-[-0.03em] text-gold">
                  {e.result}
                </p>
              </article>
            ))}
          </div>

          <h2 data-reveal="line" className="mt-28 text-[clamp(2.1rem,4.4vw,3.75rem)] leading-none tracking-[-0.035em] lg:mt-44">
            Certifications and training
          </h2>
          <ul className="mt-8 border-t border-bone/15 lg:mt-12">
            {certifications.map((c) => (
              <li key={c.title} data-reveal className="border-b border-bone/15">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid items-center gap-x-8 gap-y-1.5 py-6 transition-colors duration-300 hover:text-gold md:grid-cols-[1fr_12rem_9.5rem_5.5rem] lg:py-7"
                >
                  <span className="font-display text-xl leading-snug tracking-[-0.01em] lg:text-[1.45rem]">{c.title}</span>
                  <span className="text-bone/85">{c.issuer}</span>
                  <span className="text-smoke">{c.date}</span>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 md:mt-0 md:justify-self-end">
                    Verify
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
