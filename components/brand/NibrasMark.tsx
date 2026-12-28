import { MARK_HEIGHT, MARK_WIDTH, PATH_A, PATH_B } from '@/lib/blades'

/** The flame mark. Decorative by default; pass `title` when it stands alone. */
export function NibrasMark({ className, title, id = 'flame' }: { className?: string; title?: string; id?: string }) {
  return (
    <svg
      viewBox={`0 0 ${MARK_WIDTH} ${MARK_HEIGHT}`}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="80" x2="620" y1="0" y2="0">
          <stop stopColor="#f04438" />
          <stop offset="1" stopColor="#fbaf3f" />
        </linearGradient>
      </defs>
      <path d={PATH_A} fill={`url(#${id})`} />
      <path d={PATH_B} fill={`url(#${id})`} />
    </svg>
  )
}

export function Wordmark({ id }: { id?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <NibrasMark className="h-7 w-auto" id={id} />
      <span className="font-display text-xl leading-none tracking-[0.04em]">NIBRAS</span>
    </span>
  )
}
