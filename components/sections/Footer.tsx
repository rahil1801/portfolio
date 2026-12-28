import { ArrowUp } from 'lucide-react'
import { Wordmark } from '@/components/brand/NibrasMark'
import { nav, site, socials } from '@/data/portfolio'

export function Footer() {
  return (
    <footer className="gutter pb-8 pt-16 lg:pt-20">
      <div className="wrap">
        <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-10">
          <div>
            <Wordmark id="flame-footer" />
            <p className="mt-4 text-smoke">{site.name}, Full Stack Developer</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 sm:grid-cols-3">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="block py-1.5 text-bone/85 transition-colors hover:text-gold">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="grid grid-cols-2 gap-x-12">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-1.5 text-bone/85 transition-colors hover:text-gold"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#home" className="btn btn-line group">
            Back to top
            <ArrowUp aria-hidden className="group-hover:!translate-x-0 group-hover:!-translate-y-1" />
          </a>
        </div>
        <p className="mt-14 border-t border-bone/15 pt-6 text-[0.95rem] text-smoke">
          © {new Date().getFullYear()} {site.name} | Nibras. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
