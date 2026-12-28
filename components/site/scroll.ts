import type Lenis from 'lenis'

/** The one Lenis instance, when smooth scrolling is on. */
let lenis: Lenis | null = null
export const setLenis = (l: Lenis | null) => {
  lenis = l
}
export const pauseScroll = (paused: boolean) => (paused ? lenis?.stop() : lenis?.start())

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 1.2 })
  else window.scrollTo({ top: y })
}

/** Scrolls to a section, then moves keyboard focus there. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const offset = id === 'home' ? 0 : Number(el.dataset.offset ?? 0)
  scrollToY(id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY + offset)
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
  history.replaceState(null, '', id === 'home' ? location.pathname : `#${id}`)
}
