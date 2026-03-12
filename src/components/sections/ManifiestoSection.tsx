import { Check, ArrowRight } from 'lucide-react'
import { useRef } from 'react'

import aboutImage from '@/assets/about.webp'
import { AppLink } from '@/components/ui/AppLink'
import { Divider } from '@/components/ui/Divider'
import { SectionNumber } from '@/components/ui/SectionNumber'
import { content } from '@/data/content'
import { useCountUp, useImageReveal, useParallax } from '@/hooks/useGSAPScrollTrigger'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export function ManifiestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const imageWrapperRef = useRef<HTMLDivElement | null>(null)
  const imageRef = useRef<HTMLDivElement | null>(null)
  const statOneRef = useRef<HTMLSpanElement | null>(null)
  const statTwoRef = useRef<HTMLSpanElement | null>(null)
  const statThreeRef = useRef<HTMLSpanElement | null>(null)

  useImageReveal(imageWrapperRef, imageRef)
  useParallax(imageRef, sectionRef, -15, 1)
  useCountUp(statOneRef, 6, (value) => `+${value}`)
  useCountUp(statTwoRef, 840, (value) => `+${value}`)
  useCountUp(statThreeRef, 100, (value) => `${value}%`)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      const copyItems = sectionRef.current.querySelectorAll<HTMLElement>('[data-manifiesto-copy] > *')
      const copy = sectionRef.current.querySelector<HTMLElement>('[data-manifiesto-copy]')

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(copyItems, { opacity: 1, y: 0 })
        return
      }

      if (copyItems.length && copy) {
        gsap.from(copyItems, {
          opacity: 0,
          y: 50,
          stagger: 0.12,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: copy,
            start: 'top 75%',
            once: true,
            toggleActions: 'play none none none',
          },
        })
      }
    },
    [],
  )

  return (
    <section id="nosotros" ref={sectionRef} data-manifiesto-section className="vc-section bg-vc-bg">
      <div className="vc-container relative">
        <SectionNumber className="-left-3 top-10 text-vc-ocre" opacity={0.06}>
          {content.manifiesto.sectionNumber}
        </SectionNumber>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)] lg:items-start">
          <div data-manifiesto-copy className="relative z-10 max-w-3xl space-y-8 lg:pr-10">
            <p className="vc-kicker">{content.manifiesto.label}</p>
            <h2 className="font-display text-h2 tracking-[-0.03em] text-balance text-vc-ink">
              {content.manifiesto.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="max-w-xl text-lg leading-8 text-vc-ink-soft">{content.manifiesto.subtitle}</p>

            <Divider />

            {content.manifiesto.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-2xl text-base leading-8 text-vc-ink-soft sm:text-[1.05rem]">
                {paragraph}
              </p>
            ))}

            <div className="grid gap-4 border-t border-vc-border pt-8 sm:grid-cols-3">
              <div>
                <span ref={statOneRef} className="font-display text-5xl italic leading-none text-vc-verde" />
                <p className="mt-3 text-sm leading-6 text-vc-ink-soft">{content.manifiesto.stats[0].label}</p>
              </div>
              <div>
                <span ref={statTwoRef} className="font-display text-5xl italic leading-none text-vc-verde" />
                <p className="mt-3 text-sm leading-6 text-vc-ink-soft">{content.manifiesto.stats[1].label}</p>
              </div>
              <div>
                <span ref={statThreeRef} className="font-display text-5xl italic leading-none text-vc-verde" />
                <p className="mt-3 text-sm leading-6 text-vc-ink-soft">{content.manifiesto.stats[2].label}</p>
              </div>
            </div>

            <div className="grid gap-4 border-t border-vc-border pt-8">
              {content.manifiesto.bullets.map((bullet) => (
                <div key={bullet.title} className="flex gap-4">
                  <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-vc-verde/10 text-vc-verde">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-base font-medium text-vc-ink">{bullet.title}</p>
                    <p className="mt-1 text-sm leading-7 text-vc-ink-soft">{bullet.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <blockquote className="max-w-xl font-display text-4xl italic leading-tight text-vc-ink sm:text-5xl">
              {content.manifiesto.quote}
            </blockquote>

            <AppLink to="/circuitos" className="vc-button-primary">
              {content.manifiesto.cta}
              <ArrowRight className="h-4 w-4" />
            </AppLink>

            <p className="max-w-2xl text-sm leading-7 text-vc-ink-soft sm:text-base">
              {content.manifiesto.closing}
            </p>
          </div>

          <div className="relative lg:pt-16">
            <div
              ref={imageWrapperRef}
              className="relative h-[440px] overflow-hidden rounded-[2rem] bg-vc-surface shadow-editorial"
            >
              <div ref={imageRef} className="h-full w-full">
                <img
                  src={aboutImage}
                  alt={content.manifiesto.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
