import type { Ref } from 'react'

import { cn } from '@/lib/cn'

type Tone = 'hero' | 'earth' | 'surface' | 'cielo' | 'ink'

const toneMap: Record<Tone, string> = {
  hero: 'from-[#536a5f] via-[#8d7a58] to-[#d7c1a4]',
  earth: 'from-[#5d744b] via-[#9b835f] to-[#ead4b2]',
  surface: 'from-[#f0ece7] via-[#d9c8b1] to-[#a7b49d]',
  cielo: 'from-[#bcd0e3] via-[#ece4d8] to-[#97a9b6]',
  ink: 'from-[#0f0d0b] via-[#2d2a27] to-[#5c5650]',
}

type SectionMediaProps = {
  alt: string
  title: string
  caption: string
  tone?: Tone
  className?: string
  innerClassName?: string
  wrapperRef?: Ref<HTMLDivElement>
  innerRef?: Ref<HTMLDivElement>
}

export function SectionMedia({
  alt,
  title,
  caption,
  tone = 'earth',
  className,
  innerClassName,
  wrapperRef,
  innerRef,
}: SectionMediaProps) {
  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={alt}
      className={cn(
        'relative overflow-hidden bg-vc-surface shadow-editorial',
        'before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.45),transparent_32%)] before:content-[""]',
        className,
      )}
    >
      <div ref={innerRef} className={cn('relative h-full w-full', innerClassName)}>
        <div className={cn('absolute inset-0 bg-gradient-to-br', toneMap[tone])} />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/15 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
          Placeholder visual
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-6">
          <div className="max-w-[18rem] rounded-[1.4rem] border border-white/15 bg-black/15 p-4 backdrop-blur-sm">
            <p className="font-display text-2xl italic leading-none">{title}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/82">{caption}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
