import { about } from '@/data/portfolio'
import { LitStatement } from './LitStatement'

/** The lights come on: the one bright room on the page. */
export function About() {
  return (
    <section
      id="about"
      data-nav="about"
      aria-labelledby="about-title"
      className="relative overflow-clip bg-bone text-night outline-none [--focus:#a8320f]"
    >
      <div className="gutter section-y">
        <div className="wrap">
          <h2 id="about-title" data-reveal="line" className="title">
            A Little About Me
          </h2>

          <LitStatement
            text={about.statement}
            className="mt-10 max-w-[24ch] font-display text-[clamp(1.9rem,4.7vw,4.25rem)] leading-[1.08] tracking-[-0.03em] lg:ml-auto lg:mt-20 lg:max-w-[21ch]"
          />

          <div className="mt-16 grid gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-10">
            {/* The name, in the script it comes from. */}
            <figure
              data-reveal
              className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl p-7 lg:col-span-5 lg:p-9"
              style={{ background: 'linear-gradient(150deg, #fbaf3f, #f7803c 48%, #f04438)' }}
            >
              <span
                lang="ar"
                dir="rtl"
                className="block text-center font-arabic text-[clamp(6rem,17vw,12.5rem)] leading-[1.45] lg:text-[clamp(8rem,13vw,12.5rem)]"
              >
                نبراس
              </span>
              <figcaption className="lead max-w-[24ch] font-medium">
                Nibras means “Guiding Light”. It is the name I build under.
              </figcaption>
            </figure>

            <div className="flex flex-col justify-between gap-12 lg:col-span-6 lg:col-start-7">
              <div className="lead space-y-5">
                {about.paragraphs.map((p, i) => (
                  <p key={i} data-reveal style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
                    {p}
                  </p>
                ))}
              </div>

              <div>
                <dl className="grid grid-cols-2 gap-6 border-t border-night/20 pt-7">
                  {about.facts.map((f) => (
                    <div key={f.label} data-reveal className="flex flex-col-reverse justify-end">
                      <dt className="mt-2 text-night/75">{f.label}</dt>
                      <dd className="font-display text-[clamp(3.75rem,9vw,7.5rem)] leading-[0.85] tracking-[-0.05em]">
                        {f.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {about.notes.map((n) => (
                    <li key={n} className="tag">{n}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
