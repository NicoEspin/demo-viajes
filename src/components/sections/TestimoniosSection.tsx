import { useRef } from 'react'

import { SectionNumber } from '@/components/ui/SectionNumber'
import { content } from '@/data/content'
import { createOneShotTrigger, prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

import { cn } from '@/lib/cn'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function TestimoniosSection() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      const cards = gsap.utils.toArray<HTMLElement>('[data-testimonial-card]', sectionRef.current)
      const metrics = gsap.utils.toArray<HTMLElement>('[data-metric-item]', sectionRef.current)

      if (prefersReducedMotion()) {
        gsap.set(cards, { opacity: 1, y: 0, rotate: 0, clearProps: 'transform' })
        gsap.set('[data-testimonial-avatar]', { opacity: 1, scale: 1 })
        gsap.set('[data-stars] span', { opacity: 1, scale: 1, y: 0 })
        gsap.set('[data-testimonial-body] > *', { opacity: 1, y: 0 })
        gsap.set(metrics, { opacity: 1, y: 0 })
        gsap.set('[data-testimonios-outro] > *', { opacity: 1, y: 0 })
        return
      }

      const intro = gsap.timeline({
        scrollTrigger: {
          ...createOneShotTrigger(sectionRef.current, 'top 72%'),
        },
      })

      intro.from('[data-testimonios-intro] > *', {
        opacity: 0,
        y: 22,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power2.out',
      })

      cards.forEach((card, index) => {
        const avatar = card.querySelector<HTMLElement>('[data-testimonial-avatar]')
        const stars = card.querySelectorAll<HTMLElement>('[data-stars] span')
        const bodyChildren = card.querySelectorAll<HTMLElement>('[data-testimonial-body] > *')

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: createOneShotTrigger(card, index < 2 ? 'top 78%' : 'top 82%'),
        })

        tl.from(card, {
          opacity: 0,
          y: 36,
          rotate: index % 2 === 0 ? -0.9 : 0.9,
          scale: 0.985,
          duration: 0.85,
          clearProps: 'transform',
        })

        if (avatar) {
          tl.from(
            avatar,
            {
              opacity: 0,
              scale: 0.78,
              duration: 0.55,
              ease: 'back.out(1.7)',
            },
            0.16,
          )
        }

        if (stars.length) {
          tl.from(
            stars,
            {
              opacity: 0,
              y: 10,
              scale: 0.7,
              duration: 0.4,
              stagger: 0.04,
              ease: 'back.out(1.9)',
            },
            0.26,
          )
        }

        if (bodyChildren.length) {
          tl.from(
            bodyChildren,
            {
              opacity: 0,
              y: 18,
              duration: 0.6,
              stagger: 0.07,
            },
            0.18,
          )
        }
      })

      if (metrics.length) {
        gsap.from(metrics, {
          opacity: 0,
          y: 24,
          stagger: 0.09,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: createOneShotTrigger(metrics[0], 'top 86%'),
        })
      }

      gsap.from('[data-testimonios-outro] > *', {
        opacity: 0,
        y: 22,
        stagger: 0.1,
        duration: 0.72,
        ease: 'power2.out',
        scrollTrigger: createOneShotTrigger(sectionRef.current, 'bottom 78%'),
      })
    },
    { scope: sectionRef },
  )

  return (
    <section id="testimonios" ref={sectionRef} data-testimonios-section className="vc-section bg-vc-cielo">
      <div className="vc-container relative">
        <SectionNumber className="-right-3 top-10 text-vc-ink" opacity={0.06}>
          {content.testimonios.sectionNumber}
        </SectionNumber>

        <div data-testimonios-intro className="relative z-10 max-w-3xl">
          <p className="vc-kicker">{content.testimonios.label}</p>
          <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-balance text-vc-ink">
            {content.testimonios.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-vc-ink-soft">{content.testimonios.subtitle}</p>
        </div>

        <div className="relative z-10 mt-14 grid gap-6 lg:grid-cols-2">
          {content.testimonios.items.map((item, index) => (
            <article
              key={item.name}
              data-testimonial-card
              className={cn(
                'rounded-[2rem] bg-white p-6 shadow-editorial',
                index === 4 ? 'lg:col-span-2' : '',
              )}
            >
              <div className="flex items-center gap-4">
                <div
                  data-testimonial-avatar
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-vc-ink text-sm font-medium tracking-[0.08em] text-vc-bg"
                >
                  {initials(item.name)}
                </div>
                <div data-testimonial-body>
                  <p className="font-medium text-vc-ink">{item.name}</p>
                  <p className="text-sm text-vc-ink-soft">{item.city}</p>
                </div>
              </div>

              <div data-stars className="mt-5 flex gap-1 text-vc-ocre">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <span key={`${item.name}-${starIndex}`} className="text-lg leading-none">
                    ★
                  </span>
                ))}
              </div>

              <div data-testimonial-body>
                <p className="mt-5 text-base leading-8 text-vc-ink-soft">“{item.quote}”</p>
              </div>
            </article>
          ))}
        </div>

        <div className="relative z-10 mt-12 border-t border-vc-border pt-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {content.testimonios.metrics.map((metric) => (
              <div key={metric.label} data-metric-item>
                <p className="font-display text-4xl italic text-vc-ink">{metric.value}</p>
                <p className="mt-2 text-sm leading-6 text-vc-ink-soft">{metric.label}</p>
              </div>
            ))}
          </div>

          <div data-testimonios-outro className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <blockquote className="max-w-2xl font-display text-3xl italic leading-tight text-vc-ink sm:text-4xl">
              {content.testimonios.quote}
            </blockquote>
            <a href="#contacto" className="vc-button-primary">
              {content.testimonios.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
