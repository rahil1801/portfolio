'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { motion } from 'framer-motion'
import { ArrowDownToLine, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Wordmark } from '@/components/brand/NibrasMark'
import { nav, site, socials } from '@/data/portfolio'
import { cn } from '@/lib/utils'
import { pauseScroll, scrollToId } from './scroll'

/** Sections declare which nav item they belong to with `data-nav`. */
function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.nav!)
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('[data-nav]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return active
}

export function Navigation() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)

  const toggle = (next: boolean) => {
    setOpen(next)
    pauseScroll(next)
  }
  const go = (id: string) => {
    toggle(false)
    // Let the dialog release its scroll lock and focus first.
    setTimeout(() => scrollToId(id), 60)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main"
        className="wrap flex h-14 items-center justify-between rounded-full border border-bone/10 bg-night/80 pl-5 pr-2 backdrop-blur-lg"
      >
        <a href="#home" aria-label="NIBRAS, back to the top" className="py-2">
          <Wordmark id="flame-nav" />
        </a>

        <ul className="hidden items-center lg:flex">
          {nav.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={cn(
                  'relative block px-4 py-2.5 text-[0.95rem] transition-colors duration-300',
                  active === id ? 'text-bone' : 'text-smoke hover:text-bone',
                )}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-light"
                    className="absolute inset-x-4 bottom-1 h-0.5 rounded-full"
                    style={{ backgroundImage: 'var(--flame)' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 34 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            data-icon="down"
            className="btn btn-line !hidden !min-h-10 !px-4 !py-2 !text-[0.95rem] sm:!inline-flex"
          >
            Resume <ArrowDownToLine aria-hidden />
          </a>

          <Dialog.Root open={open} onOpenChange={toggle}>
            <Dialog.Trigger className="grid size-11 cursor-pointer place-items-center rounded-full lg:hidden" aria-label="Open menu">
              <Menu aria-hidden className="size-5" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="dialog-overlay fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-night px-5 pb-8 pt-4 sm:px-8"
              >
                <div className="flex h-14 items-center justify-between pl-3">
                  <Dialog.Title>
                    <Wordmark id="flame-menu" />
                  </Dialog.Title>
                  <Dialog.Close className="grid size-11 cursor-pointer place-items-center rounded-full" aria-label="Close menu">
                    <X aria-hidden className="size-6" />
                  </Dialog.Close>
                </div>
                <ul className="my-auto py-8">
                  {nav.map(({ id, label }) => (
                    <li key={id}>
                      <button
                        onClick={() => go(id)}
                        className={cn(
                          'w-full cursor-pointer px-3 py-2.5 text-left font-display text-[clamp(2.25rem,11vw,3.5rem)] leading-tight tracking-tight',
                          active === id ? 'text-ember' : 'text-bone',
                        )}
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-3">
                  <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-solid" data-icon="down">
                    Download Resume <ArrowDownToLine aria-hidden />
                  </a>
                  {socials.slice(0, 2).map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link">
                      {s.label}
                    </a>
                  ))}
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  )
}
