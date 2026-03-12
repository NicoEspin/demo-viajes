import { useMemo, useRef } from 'react'

import { AppLink } from '@/components/ui/AppLink'
import { Tag } from '@/components/ui/Tag'
import type { Circuito } from '@/data/circuitos'
import { prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ArrowDown, ArrowRight } from 'lucide-react'

function splitTitle(title: string) {
  const words = title.split(' ')
  if (words.length <= 2) return [title]

  const pivot = Math.ceil(words.length / 2)
  return [words.slice(0, pivot).join(' '), words.slice(pivot).join(' ')]
}

type CircuitoHeroProps = {
  circuito: Circuito
}

export function CircuitoHero({ circuito }: CircuitoHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const titleLines = useMemo(() => splitTitle(circuito.nombre), [circuito.nombre])

  useGSAP(
    () => {
      if (!sectionRef.current || !imageRef.current) return

      const section = sectionRef.current
      const titleLineElements = section.querySelectorAll<HTMLElement>('[data-circuito-hero-title] .line')
      const breadcrumb = section.querySelector<HTMLElement>('[data-circuito-breadcrumb]')
      const heroLabel = section.querySelector<HTMLElement>('[data-circuito-hero-label]')
      const heroTagline = section.querySelector<HTMLElement>('[data-circuito-hero-tagline]')
      const heroPanel = section.querySelector<HTMLElement>('[data-circuito-hero-panel]')
      const heroBadge = section.querySelector<HTMLElement>('[data-circuito-hero-badge]')
      const scrollCue = section.querySelector<HTMLElement>('[data-circuito-scroll]')
      const scrollArrow = section.querySelector<HTMLElement>('[data-circuito-scroll-arrow]')

      if (prefersReducedMotion()) {
        gsap.set(titleLineElements, { clipPath: 'inset(0% 0 0 0)' })
        gsap.set([breadcrumb, heroLabel, heroTagline, heroPanel, heroBadge, scrollCue].filter(Boolean), {
          opacity: 1,
          y: 0,
        })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from(imageRef.current, { scale: 1.08, duration: 2, ease: 'power1.out' })
      if (breadcrumb) tl.from(breadcrumb, { opacity: 0, y: 12, duration: 0.5 }, '-=1.45')
      if (heroLabel) tl.from(heroLabel, { opacity: 0, y: 12, duration: 0.6 }, '-=1.2')
      if (titleLineElements.length) {
        tl.from(titleLineElements, { clipPath: 'inset(100% 0 0 0)', duration: 0.9, stagger: 0.16 }, '-=1.05')
      }
      if (heroTagline) tl.from(heroTagline, { opacity: 0, y: 12, duration: 0.6 }, '-=0.45')
      if (heroPanel) tl.from(heroPanel, { opacity: 0, y: 26, duration: 0.75 }, '-=0.35')
      if (heroBadge) tl.from(heroBadge, { opacity: 0, duration: 0.55 }, '-=0.2')
      if (scrollCue) tl.from(scrollCue, { opacity: 0, duration: 0.5 }, '-=0.25')

      gsap.to(imageRef.current, {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      })

      if (scrollArrow) {
        gsap.to(scrollArrow, {
          y: 6,
          repeat: -1,
          yoyo: true,
          duration: 1.2,
          ease: 'sine.inOut',
        })
      }
    },
    { dependencies: [circuito.id], revertOnUpdate: true },
  )

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden bg-vc-ink text-vc-bg">
      <img
        ref={imageRef}
        src={circuito.imagenHero}
        alt={`${circuito.nombre} en ${circuito.region}`}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[rgba(28,25,22,0.4)]" />

      <div className="vc-container relative z-10 flex min-h-screen flex-col justify-between pb-12 pt-28 lg:pb-14">
        <div data-circuito-breadcrumb className="text-[0.72rem] uppercase tracking-[0.18em] text-white/72">
          <AppLink to="/" className="hover:text-white">Inicio</AppLink>
          <span className="mx-2 text-white/45">-&gt;</span>
          <AppLink to="/circuitos" className="hover:text-white">Circuitos</AppLink>
          <span className="mx-2 text-white/45">-&gt;</span>
          <span className="text-white">{circuito.nombre}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
          <div className="max-w-4xl">
            <p data-circuito-hero-label className="text-xs uppercase tracking-[0.22em] text-white/74">
              CIRCUITO · {circuito.region}
            </p>
            <div className="mt-5">
              <Tag label={circuito.tag} variant={circuito.tagVariant} className="border-white/10 bg-white/10 text-white" />
            </div>
            <h1 data-circuito-hero-title className="mt-6 font-display text-hero tracking-[-0.04em] text-white">
              {titleLines.map((line) => (
                <span key={line} className="line block overflow-hidden">
                  <span className="block">{line}</span>
                </span>
              ))}
            </h1>
            <p data-circuito-hero-tagline className="mt-6 max-w-2xl text-lg italic leading-8 text-white/82 sm:text-xl">
              {circuito.tagline}
            </p>
          </div>

          <div data-circuito-hero-panel className="rounded-[2rem] border border-white/15 bg-white/10 p-6 backdrop-blur-md">
            <div className="space-y-4 border-b border-white/15 pb-5 text-sm uppercase tracking-[0.14em] text-white/74">
              <p>{circuito.duracion}</p>
              <p>{circuito.dificultad}</p>
              <p>{circuito.precioTexto}</p>
            </div>

            <div className="mt-5 space-y-3">
              <AppLink to="#detalle-intro" className="inline-flex items-center gap-2 text-sm font-medium tracking-[0.08em] text-white">
                Ver circuito
                <ArrowDown className="h-4 w-4" />
              </AppLink>
              <AppLink to="#cta-final" className="vc-button-ocre w-full justify-center">
                Consultar
                <ArrowRight className="h-4 w-4" />
              </AppLink>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-end justify-between gap-6">
          <div data-circuito-hero-badge className="space-y-1 text-xs uppercase tracking-[0.2em] text-white/72">
            <p>Partida: {circuito.partida}</p>
            {circuito.altitudMax ? <p>Altitud: {circuito.altitudMax}</p> : null}
          </div>

          <AppLink to="#detalle-intro" data-circuito-scroll className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/74">
            <ArrowDown data-circuito-scroll-arrow className="h-4 w-4" />
            Descubri el detalle
          </AppLink>
        </div>
      </div>
    </section>
  )
}
