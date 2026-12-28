import { ArrowUpRight } from 'lucide-react'
import { articles, socials } from '@/data/portfolio'

export function Writing() {
  return (
    <section id="writing" data-nav="writing" aria-labelledby="writing-title" className="outline-none">
      <div className="gutter section-y">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="writing-title" data-reveal="line" className="title">
              Blog & Articles
            </h2>
            <a
              href={socials.find((s) => s.label === 'Medium')!.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link mb-1"
            >
              All articles on Medium <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>

          <ul className="mt-12 lg:mt-20">
            {articles.map((a) => (
              <li key={a.href} data-reveal className="border-t border-bone/15 last:border-b">
                <article className="group relative grid gap-x-10 gap-y-4 py-9 lg:grid-cols-[13rem_1fr_19rem] lg:py-14">
                  <p className="text-smoke">
                    <span className="text-bone/90">{a.category}</span>
                    <span className="max-lg:ml-4 lg:mt-1 lg:block">{a.date}</span>
                  </p>
                  <h3 className="max-w-[24ch] text-[clamp(1.6rem,3.1vw,2.7rem)] leading-[1.08] tracking-[-0.03em] transition-colors duration-500 group-hover:text-gold">
                    {a.title}
                  </h3>
                  <div>
                    <p className="text-bone/80">{a.description}</p>
                    <a
                      href={a.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link mt-4 after:absolute after:inset-0"
                    >
                      Read Article <ArrowUpRight aria-hidden className="size-4" />
                      <span className="sr-only">: {a.title}</span>
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
