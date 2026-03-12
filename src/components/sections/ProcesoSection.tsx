import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'

import { AppLink } from '@/components/ui/AppLink'
import { SectionNumber } from '@/components/ui/SectionNumber'
import { content } from '@/data/content'
import { createOneShotTrigger, prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export function ProcesoSection() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      const steps = gsap.utils.toArray<HTMLElement>('[data-step]', sectionRef.current)
      const guarantee = sectionRef.current.querySelector<HTMLElement>('[data-proceso-guarantee]')
      const divider = sectionRef.current.querySelector<HTMLElement>('[data-proceso-divider]')
      const introItems = sectionRef.current.querySelectorAll<HTMLElement>('[data-proceso-intro] > *')
      const stepNumbers = sectionRef.current.querySelectorAll<HTMLElement>('[data-step-number]')
      const stepCopyItems = sectionRef.current.querySelectorAll<HTMLElement>('[data-step-copy] > *')
      const guaranteeCopyItems = sectionRef.current.querySelectorAll<HTMLElement>('[data-proceso-guarantee-copy] > *')
      const cta = sectionRef.current.querySelector<HTMLElement>('[data-proceso-cta]')

      if (prefersReducedMotion()) {
        gsap.set(steps, { opacity: 1, x: 0, y: 0, scale: 1, clearProps: 'transform' })
        gsap.set(stepNumbers, { opacity: 0.7, y: 0, rotate: 0 })
        gsap.set(stepCopyItems, { opacity: 1, y: 0 })
        gsap.set(divider, { opacity: 1, scaleX: 1 })
        gsap.set(guaranteeCopyItems, { opacity: 1, y: 0 })
        gsap.set(cta, { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          ...createOneShotTrigger(sectionRef.current, 'top 68%'),
        },
      })

      if (introItems.length) {
        tl.from(introItems, {
          opacity: 0,
          y: 24,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power2.out',
        })
      }

      tl.from(
        steps,
        {
          opacity: 0,
          y: 44,
          x: (index) => (index % 2 === 0 ? -28 : 28),
          scale: 0.97,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        '-=0.2',
      )

      if (stepNumbers.length) {
        tl.from(
          stepNumbers,
          {
            opacity: 0,
            y: 26,
            rotate: (_index) => (_index % 2 === 0 ? -8 : 8),
            duration: 0.8,
            stagger: 0.12,
            ease: 'expo.out',
          },
          '-=0.72',
        )
      }

      if (stepCopyItems.length) {
        tl.from(
          stepCopyItems,
          {
            opacity: 0,
            y: 22,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power2.out',
          },
          '-=0.74',
        )
      }

      if (divider) {
        tl.from(
          divider,
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.9,
            ease: 'power2.inOut',
          },
          '-=0.18',
        )
      }

      if (guarantee) {
        tl.from(
          guaranteeCopyItems,
          {
            opacity: 0,
            y: 26,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '-=0.18',
        )
      }

      if (cta) {
        tl.from(
          cta,
          {
            opacity: 0,
            y: 20,
            duration: 0.7,
            ease: 'power2.out',
          },
          '-=0.4',
        )
      }
    },
    [],
  )

  return (
    <section id="proceso" ref={sectionRef} data-proceso-section className="vc-section bg-vc-verde text-vc-bg">
      <div className="vc-container relative">
        <SectionNumber className="-left-2 top-8 text-white" opacity={0.08}>
          {content.proceso.sectionNumber}
        </SectionNumber>

        <div data-proceso-intro className="relative z-10 max-w-3xl">
          <p className="vc-kicker text-vc-verde-light">{content.proceso.label}</p>
          <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-balance text-vc-bg">
            {content.proceso.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-vc-verde-light">{content.proceso.subtitle}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-vc-bg/82 sm:text-[1.05rem]">
            {content.proceso.intro}
          </p>
        </div>

        <div className="relative z-10 mt-14 grid gap-5 md:grid-cols-2">
          {content.proceso.steps.map((step) => (
            <article key={step.number} data-step className="rounded-[2rem] border border-white/12 bg-white/5 p-6 backdrop-blur-sm">
              <span
                data-step-number
                className="font-display text-6xl italic leading-none text-vc-ocre-light/70 sm:text-7xl"
              >
                {step.number}
              </span>
              <div data-step-copy>
                <h3 className="mt-5 font-display text-3xl tracking-[-0.03em] text-vc-bg">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-vc-bg/80 sm:text-base">{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="relative z-10 mt-12 pt-8 lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div data-proceso-guarantee className="max-w-2xl border-t border-vc-verde-light/30 pt-8">
            <div data-proceso-divider className="mb-8 h-px origin-left scale-x-100 bg-vc-verde-light/30" />
            <div data-proceso-guarantee-copy>
              <p className="text-sm uppercase tracking-[0.18em] text-vc-verde-light">Garantía simple</p>
              <p className="mt-4 text-base leading-8 text-vc-bg/82 sm:text-[1.05rem]">{content.proceso.guarantee}</p>
              <blockquote className="mt-8 max-w-xl font-display text-4xl italic leading-tight text-vc-ocre-light sm:text-5xl">
                {content.proceso.quote}
              </blockquote>
            </div>
          </div>

          <AppLink to="/#contacto" data-proceso-cta className="vc-button-ocre mt-8 lg:mt-0">
            {content.proceso.cta}
            <ArrowRight className="h-4 w-4" />
          </AppLink>
        </div>
      </div>
    </section>
  )
}
