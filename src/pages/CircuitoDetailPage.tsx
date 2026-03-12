import { useMemo, useRef } from 'react'

import { CircuitoCTA } from '@/components/circuitos/CircuitoCTA'
import { CircuitoCard } from '@/components/circuitos/CircuitoCard'
import { CircuitoGaleria } from '@/components/circuitos/CircuitoGaleria'
import { CircuitoHero } from '@/components/circuitos/CircuitoHero'
import { CircuitoIncluye } from '@/components/circuitos/CircuitoIncluye'
import { CircuitoItinerario } from '@/components/circuitos/CircuitoItinerario'
import { CircuitoTestimonios } from '@/components/circuitos/CircuitoTestimonios'
import { AppLink } from '@/components/ui/AppLink'
import { SectionNumber } from '@/components/ui/SectionNumber'
import { getCircuitoById, getSuggestedCircuitos } from '@/data/circuitos'
import { content } from '@/data/content'
import { createOneShotTrigger, prefersReducedMotion, useImageReveal } from '@/hooks/useGSAPScrollTrigger'
import { Helmet } from 'react-helmet-async'
import { useParams } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { CalendarDays, MapPin, Mountain, Users } from 'lucide-react'

export function CircuitoDetailPage() {
  const { id } = useParams()
  const circuito = getCircuitoById(id)
  const introRef = useRef<HTMLElement | null>(null)
  const introImageWrapperRef = useRef<HTMLDivElement | null>(null)
  const introImageRef = useRef<HTMLImageElement | null>(null)
  const destacadosRef = useRef<HTMLElement | null>(null)

  useImageReveal(introImageWrapperRef, introImageRef)

  useGSAP(
    () => {
      if (!introRef.current || !circuito) return

      const introCopyItems = introRef.current.querySelectorAll<HTMLElement>('[data-intro-copy] > *')
      const introMetaItems = introRef.current.querySelectorAll<HTMLElement>('[data-intro-meta-item]')

      if (prefersReducedMotion()) {
        gsap.set(introCopyItems, { opacity: 1, y: 0 })
        gsap.set(introMetaItems, { opacity: 1, y: 0 })
        return
      }

      if (introCopyItems.length) {
        gsap.from(introCopyItems, {
          opacity: 0,
          y: 24,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: createOneShotTrigger(introRef.current, 'top 74%'),
        })
      }

      if (introMetaItems.length) {
        gsap.from(introMetaItems, {
          opacity: 0,
          y: 18,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: createOneShotTrigger(introRef.current, 'top 68%'),
        })
      }
    },
    { dependencies: [circuito?.id], revertOnUpdate: true },
  )

  useGSAP(
    () => {
      if (!destacadosRef.current || !circuito) return

      const items = gsap.utils.toArray<HTMLElement>('[data-destacado-item]', destacadosRef.current)
      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 1, x: 0 })
        return
      }

      gsap.from(items, {
        opacity: 0,
        x: -20,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: createOneShotTrigger(destacadosRef.current, 'top 75%'),
      })
    },
    { dependencies: [circuito?.id], revertOnUpdate: true },
  )

  const suggested = useMemo(() => (circuito ? getSuggestedCircuitos(circuito) : []), [circuito])

  if (!circuito) {
    return (
      <>
        <Helmet>
          <title>{content.detalleCircuito.missingTitle}</title>
          <meta name="description" content={content.detalleCircuito.missingSubtitle} />
          <meta name="robots" content="noindex" />
        </Helmet>

        <main className="bg-vc-bg text-vc-ink">
          <section className="vc-section flex min-h-[80vh] items-center bg-vc-surface pt-32">
            <div className="vc-container max-w-4xl text-center">
              <p className="vc-kicker">- 404 · CIRCUITO</p>
              <h1 className="mt-5 font-display text-[clamp(3rem,6vw,6rem)] tracking-[-0.04em] text-vc-ink">
                {content.detalleCircuito.missingTitle}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-vc-ink-soft">
                {content.detalleCircuito.missingSubtitle}
              </p>
              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                <AppLink to="/circuitos" className="vc-button-primary">
                  {content.detalleCircuito.missingPrimaryCta}
                </AppLink>
                <AppLink to="/#contacto" className="vc-button-secondary border-vc-ink text-vc-ink">
                  {content.detalleCircuito.missingSecondaryCta}
                </AppLink>
              </div>
            </div>
          </section>
        </main>
      </>
    )
  }

  return (
    <>
      <Helmet>
        <title>{`${circuito.nombre} - Viajes Cordoba`}</title>
        <meta name="description" content={circuito.descripcionCorta} />
        <meta property="og:title" content={`${circuito.nombre} - Viajes Cordoba`} />
        <meta property="og:description" content={circuito.descripcionCorta} />
        <meta property="og:image" content={circuito.imagenHero} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`${content.seo.siteUrl}/circuitos/${circuito.id}`} />
      </Helmet>

      <main className="bg-vc-bg text-vc-ink">
        <CircuitoHero circuito={circuito} />

        <section id="detalle-intro" ref={introRef} className="vc-section bg-vc-bg">
          <div className="vc-container relative grid gap-10 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)] lg:items-start">
            <SectionNumber className="-left-2 top-0 text-vc-ocre" opacity={0.06}>01</SectionNumber>

            <div data-intro-copy className="relative z-10 max-w-3xl">
              <p className="vc-kicker">{content.detalleCircuito.introLabel}</p>
              <p className="mt-6 font-display text-[clamp(1.8rem,3.2vw,3rem)] italic leading-tight tracking-[-0.03em] text-vc-ink">
                {circuito.descripcion.split('. ')[0]}.
              </p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-vc-ink-soft sm:text-[1.05rem]">{circuito.descripcion}</p>
              <blockquote className="mt-10 max-w-3xl font-display text-4xl italic leading-tight text-vc-ink sm:text-5xl">
                “{circuito.tagline}”
              </blockquote>
            </div>

            <div className="space-y-6 lg:pt-10">
              <div ref={introImageWrapperRef} className="overflow-hidden rounded-[2rem]">
                <img
                  ref={introImageRef}
                  src={circuito.imagenes[1] ?? circuito.imagenHero}
                  alt={`${circuito.nombre} - vista editorial`}
                  loading="lazy"
                  decoding="async"
                  className="h-[420px] w-full object-cover"
                />
              </div>

              <div className="grid gap-4 rounded-[2rem] border border-vc-border bg-white/65 p-6 shadow-editorial">
                <div data-intro-meta-item className="inline-flex items-start gap-3 text-vc-ink-soft">
                  <MapPin className="mt-1 h-4 w-4 text-vc-verde" />
                  <span>Region: {circuito.region}</span>
                </div>
                <div data-intro-meta-item className="inline-flex items-start gap-3 text-vc-ink-soft">
                  <CalendarDays className="mt-1 h-4 w-4 text-vc-verde" />
                  <span>Duracion: {circuito.duracion}</span>
                </div>
                <div data-intro-meta-item className="inline-flex items-start gap-3 text-vc-ink-soft">
                  <Users className="mt-1 h-4 w-4 text-vc-verde" />
                  <span>Ideal para: {circuito.publico.join(' · ')}</span>
                </div>
                <div data-intro-meta-item className="inline-flex items-start gap-3 text-vc-ink-soft">
                  <Mountain className="mt-1 h-4 w-4 text-vc-verde" />
                  <span>Mejor epoca: {circuito.mejorEpoca}</span>
                </div>
                {circuito.distanciaKm ? (
                  <div data-intro-meta-item className="inline-flex items-start gap-3 text-vc-ink-soft">
                    <MapPin className="mt-1 h-4 w-4 text-vc-verde" />
                    <span>Distancia: {circuito.distanciaKm} km de recorrido</span>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <section ref={destacadosRef} className="vc-section bg-vc-surface">
          <div className="vc-container grid gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
            <div>
              <p className="vc-kicker">- DESTACADOS</p>
              <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-vc-ink">
                {content.detalleCircuito.destacadosTitleLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </h2>
            </div>

            <div className="space-y-5">
              {circuito.destacados.map((item, index) => (
                <article key={item} data-destacado-item className="border-b border-vc-border pb-5">
                  <div className="flex gap-5">
                    <span className="font-display text-5xl italic leading-none text-vc-verde/50">0{index + 1}</span>
                    <p className="pt-2 text-base font-medium leading-8 text-vc-ink">{item}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CircuitoGaleria
          circuito={circuito}
          label={content.detalleCircuito.galeriaLabel}
          titleLines={content.detalleCircuito.galeriaTitleLines}
        />
        <CircuitoItinerario
          circuito={circuito}
          label={content.detalleCircuito.itinerarioLabel}
          titleLines={content.detalleCircuito.itinerarioTitleLines}
          subtitle={content.detalleCircuito.itinerarioSubtitle}
        />
        <CircuitoIncluye
          circuito={circuito}
          label={content.detalleCircuito.incluyeLabel}
          incluyeTitle={content.detalleCircuito.incluyeTitle}
          noIncluyeTitle={content.detalleCircuito.noIncluyeTitle}
          footnote={content.detalleCircuito.incluyeFootnote}
        />
        <CircuitoTestimonios
          circuito={circuito}
          label={content.detalleCircuito.testimoniosLabel}
          titleLines={content.detalleCircuito.testimoniosTitleLines}
        />
        <CircuitoCTA
          circuito={circuito}
          label={content.detalleCircuito.ctaLabel}
          titleLines={content.detalleCircuito.ctaTitleLines}
          subtitle={content.detalleCircuito.ctaSubtitle}
        />

        <section className="vc-section bg-vc-surface">
          <div className="vc-container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="vc-kicker">- OTROS CIRCUITOS</p>
                <h2 className="mt-4 font-display text-h2 tracking-[-0.03em] text-vc-ink">{content.detalleCircuito.suggestedTitle}</h2>
              </div>
              <AppLink to="/circuitos" className="vc-button-secondary w-full justify-center border-vc-ink text-vc-ink sm:w-auto">
                Ver todos los circuitos
              </AppLink>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {suggested.map((item) => (
                <CircuitoCard key={item.id} circuito={item} variant="medium" />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
