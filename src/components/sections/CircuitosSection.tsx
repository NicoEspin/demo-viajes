import { useRef } from 'react'

import { CircuitoCard } from '@/components/circuitos/CircuitoCard'
import { AppLink } from '@/components/ui/AppLink'
import { SectionNumber } from '@/components/ui/SectionNumber'
import { circuitoMedida, circuitos } from '@/data/circuitos'
import { content } from '@/data/content'
import { createOneShotTrigger, prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export function CircuitosSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const landingItems = circuitos.filter((circuito) =>
    ['camino-sierras', 'punilla-norte', 'circuito-medida'].includes(circuito.id),
  )

  useGSAP(
    () => {
      if (!sectionRef.current) return

      const cards = gsap.utils.toArray<HTMLElement>('[data-grid-item]', sectionRef.current)
      if (!cards.length) return

      if (prefersReducedMotion()) {
        gsap.set(cards, { opacity: 1, y: 0, rotate: 0, scale: 1, clearProps: 'transform' })
        return
      }

      cards.forEach((card, index) => {
        gsap.from(card, {
          opacity: 0,
          y: index % 2 === 0 ? 60 : 44,
          rotate: index % 2 === 0 ? -1 : 1,
          scale: 0.985,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: createOneShotTrigger(card, 'top 78%'),
        })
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
              <span key={line} className="block">{line}</span>
            ))}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-vc-ink-soft">{content.circuitos.subtitle}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-vc-ink-soft sm:text-[1.05rem]">{content.circuitos.intro}</p>
        </div>

        <div className="relative z-10 mt-14 grid gap-6 lg:grid-cols-2">
          {landingItems
            .filter((circuito) => circuito.id !== circuitoMedida.id)
            .map((circuito) => (
              <CircuitoCard
                key={circuito.id}
                circuito={circuito}
                variant={circuito.id === 'camino-sierras' ? 'large' : 'medium'}
              />
            ))}
          <CircuitoCard circuito={circuitoMedida} variant="banner" className="lg:col-span-2" />
        </div>

        <div className="relative z-10 mt-16 flex flex-col items-start gap-6 border-t border-vc-border pt-10 lg:flex-row lg:items-center lg:justify-between">
          <blockquote className="max-w-2xl font-display text-3xl italic leading-tight text-vc-ink sm:text-4xl">
            {content.circuitos.quote}
          </blockquote>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <AppLink to="/circuitos" className="vc-button-primary w-full md:w-fit">
              {content.circuitos.primaryCta}
            </AppLink>
            <AppLink to="/#contacto" className="vc-button-secondary w-full border-vc-ink text-vc-ink md:w-fit">
              {content.circuitos.secondaryCta}
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  )
}
