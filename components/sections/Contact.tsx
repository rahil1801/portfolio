import ContactForm from '@/components/ContactForm'
import { PATH_A, PATH_B } from '@/lib/blades'
import { site, socials } from '@/data/portfolio'

/** Full light: the ember colour the whole page has been leading to. */
export function Contact() {
  return (
    <section
      id="contact"
      data-nav="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-clip text-night outline-none [--focus:#0b0a0d] [background:linear-gradient(165deg,#fbaf3f,#f7803c_45%,#f2553a)]"
    >
      <svg viewBox="0 0 777 1039" aria-hidden className="absolute -left-[12%] -top-[8%] -z-10 h-[125%] w-auto text-white/[0.13]" fill="currentColor">
        <path d={PATH_A} />
        <path d={PATH_B} />
      </svg>
      <div className="gutter section-y">
        <div className="wrap">
          <h2
            id="contact-title"
            data-reveal="line"
            className="title max-w-[11ch] !text-[clamp(2.75rem,9vw,8.75rem)] !leading-[0.94]"
          >
            Let’s Build Something Meaningful.
          </h2>

          <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-[5fr_6fr] lg:gap-20">
            <div className="flex flex-col justify-between gap-12">
              <p data-reveal className="lead max-w-[28rem] font-medium">
                Have an interesting idea, an exciting opportunity, or a project in mind? Let’s connect and turn it into
                something impactful.
              </p>
              <address className="not-italic">
                <dl className="space-y-6">
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${site.email}`} className="link font-display text-[clamp(1.35rem,2.5vw,2.1rem)] tracking-[-0.02em]">
                        {site.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>
                      <a href={site.phoneHref} className="link font-display text-[clamp(1.35rem,2.5vw,2.1rem)] tracking-[-0.02em]">
                        {site.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd className="mt-1 font-display text-[clamp(1.35rem,2.5vw,2.1rem)] tracking-[-0.02em]">{site.location}</dd>
                  </div>
                </dl>
                <ul className="mt-10 flex flex-wrap gap-2.5">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn border border-night/45 hover:bg-night hover:text-bone"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </address>
            </div>

            <div className="rounded-3xl bg-night p-6 text-bone shadow-[0_3rem_6rem_-2rem_rgb(70_14_0/0.6)] [--focus:var(--gold)] sm:p-11">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
