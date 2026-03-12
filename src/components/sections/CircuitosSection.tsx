import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'

import { SectionMedia } from '@/components/ui/SectionMedia'
import { SectionNumber } from '@/components/ui/SectionNumber'
import { Tag } from '@/components/ui/Tag'
import { content } from '@/data/content'
import { createOneShotTrigger, prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { cn } from '@/lib/cn'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export function CircuitosSection() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      const cards = gsap.utils.toArray<HTMLElement>('[data-circuit-card]', sectionRef.current)
      if (!cards.length) return

      if (prefersReducedMotion()) {
        gsap.set(cards, { opacity: 1, y: 0, rotate: 0, scale: 1, clearProps: 'transform' })
        gsap.set('[data-circuit-media]', { clipPath: 'inset(0 0 0% 0)' })
        gsap.set('[data-circuit-media-inner]', { scale: 1, yPercent: 0 })
        gsap.set('[data-circuit-body] > *', { opacity: 1, y: 0 })
        return
      }

      cards.forEach((card, index) => {
        const media = card.querySelector<HTMLElement>('[data-circuit-media]')
        const mediaInner = card.querySelector<HTMLElement>('[data-circuit-media-inner]')
        const bodyChildren = card.querySelectorAll<HTMLElement>('[data-circuit-body] > *')

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: createOneShotTrigger(card, 'top 78%'),
        })

        tl.from(card, {
          opacity: 0,
          y: index % 2 === 0 ? 72 : 54,
          rotate: index % 2 === 0 ? -1.2 : 1.2,
          scale: 0.985,
          duration: 0.95,
          clearProps: 'transform',
        })

        if (media) {
          tl.from(
            media,
            {
              clipPath: 'inset(0 0 100% 0)',
              duration: 1.05,
              ease: 'expo.out',
            },
            0.08,
          )
        }

        if (mediaInner) {
          tl.from(
            mediaInner,
            {
              scale: 1.12,
              yPercent: 6,
              duration: 1.2,
              ease: 'expo.out',
              clearProps: 'transform',
            },
            0.08,
          )
        }

        if (bodyChildren.length) {
          tl.from(
            bodyChildren,
            {
              opacity: 0,
              y: 26,
              duration: 0.65,
              stagger: 0.08,
            },
            0.22,
          )
        }
      })
    },
    { scope: sectionRef },
  )

  return (
    <section id="circuitos" ref={sectionRef} className="vc-section bg-vc-surface">
      <div className="vc-container relative">
        <SectionNumber className="-right-3 top-8 text-vc-ocre" opacity={0.06}>
          {content.circuitos.sectionNumber}
        </SectionNumber>

        <div className="relative z-10 max-w-3xl">
          <p className="vc-kicker">{content.circuitos.label}</p>
          <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-balance text-vc-ink">
            {content.circuitos.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-vc-ink-soft">{content.circuitos.subtitle}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-vc-ink-soft sm:text-[1.05rem]">
            {content.circuitos.intro}
          </p>
        </div>

        <div className="relative z-10 mt-14 grid gap-6 lg:grid-cols-2">
          {content.circuitos.cards.map((card, index) => (
            <article
              key={card.title}
              data-circuit-card
              className={cn(
                'group overflow-hidden rounded-[2rem] border p-5 transition-transform duration-300 hover:-translate-y-1',
                card.featured
                  ? 'border-vc-verde bg-vc-ink text-vc-bg shadow-float'
                  : 'border-black/5 bg-white/80 shadow-editorial',
                index % 2 === 0 ? 'lg:translate-y-8' : '',
              )}
            >
              <div data-circuit-media className="relative overflow-hidden rounded-[1.5rem] [clip-path:inset(0_0_0%_0)]">
                <SectionMedia
                  alt={card.image.alt}
                  title={card.image.title}
                  caption={card.image.caption}
                  tone={card.image.tone}
                  className="h-[250px] rounded-[1.5rem]"
                  innerClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                  innerRef={(node) => {
                    if (node) {
                      node.setAttribute('data-circuit-media-inner', '')
                    }
                  }}
                />
                <div
                  className={cn(
                    'pointer-events-none absolute inset-0 transition-opacity duration-500',
                    card.featured
                      ? 'bg-white/6 opacity-100'
                      : 'bg-vc-verde/55 opacity-0 group-hover:opacity-100',
                  )}
                />
              </div>

              <div data-circuit-body className="mt-5">
                <Tag
                  label={card.tag}
                  variant={card.tagVariant}
                  className={cn(card.featured && 'border-white/10 bg-white/10 text-vc-bg/78')}
                />
                <h3 className="mt-4 font-display text-3xl tracking-[-0.03em]">{card.title}</h3>
                <p className={cn('mt-2 text-sm tracking-[0.08em]', card.featured ? 'text-vc-verde-light' : 'text-vc-ink-soft')}>
                  {card.meta}
                </p>
                <p className={cn('mt-4 text-sm leading-7 sm:text-base', card.featured ? 'text-vc-bg/78' : 'text-vc-ink-soft')}>
                  {card.description}
                </p>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-current/10 pt-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-vc-ink-soft">Tarifa</p>
                    <p
                      className={cn(
                        'mt-2 inline-block font-display text-2xl tracking-[-0.02em] [background-image:linear-gradient(transparent_calc(100%-2px),#B8722A_0)] [background-size:0%_100%] [background-repeat:no-repeat] transition-[background-size] duration-500 group-hover:[background-size:100%_100%]',
                        card.featured ? 'text-vc-bg' : 'text-vc-ink',
                      )}
                    >
                      {card.price}
                    </p>
                  </div>

                  <a
                    href={card.featured ? '#contacto' : '#contacto'}
                    className={cn(
                      'inline-flex items-center gap-2 text-sm font-medium tracking-[0.08em]',
                      card.featured ? 'text-vc-ocre-light' : 'text-vc-verde',
                    )}
                  >
                    {card.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="relative z-10 mt-16 flex flex-col items-start gap-6 border-t border-vc-border pt-10 lg:flex-row lg:items-center lg:justify-between">
          <blockquote className="max-w-2xl font-display text-3xl italic leading-tight text-vc-ink sm:text-4xl">
            {content.circuitos.quote}
          </blockquote>

          <div className="flex flex-col gap-3 sm:flex-row w-full sm:w-fit">
            <a href="#contacto" className="vc-button-primary w-full md:w-fit">
              {content.circuitos.primaryCta}
            </a>
            <a href="#contacto" className="vc-button-secondary border-vc-ink text-vc-ink w-full md:w-fit">
              {content.circuitos.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
