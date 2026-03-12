import { useMemo, useRef } from 'react'

import { CircuitoGrid } from '@/components/circuitos/CircuitoGrid'
import { AppLink } from '@/components/ui/AppLink'
import { SectionNumber } from '@/components/ui/SectionNumber'
import { circuitoMedida, circuitosCatalogo } from '@/data/circuitos'
import { content } from '@/data/content'
import { useCountUp, prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { cn } from '@/lib/cn'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

type FilterKey = 'todos' | '1-dia' | '2-3-dias' | '4+-dias' | 'cultural' | 'aventura' | 'familias'

const filters: { key: FilterKey; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: '1-dia', label: '1 dia' },
  { key: '2-3-dias', label: '2-3 dias' },
  { key: '4+-dias', label: '4+ dias' },
  { key: 'cultural', label: 'Cultural' },
  { key: 'aventura', label: 'Aventura' },
  { key: 'familias', label: 'Familias' },
]

function applyFilter(key: FilterKey) {
  switch (key) {
    case '1-dia':
      return circuitosCatalogo.filter((circuito) => circuito.duracionDias === 1)
    case '2-3-dias':
      return circuitosCatalogo.filter((circuito) => circuito.duracionDias >= 2 && circuito.duracionDias <= 3)
    case '4+-dias':
      return circuitosCatalogo.filter((circuito) => circuito.duracionDias >= 4)
    case 'cultural':
      return circuitosCatalogo.filter((circuito) => circuito.dificultad === 'Cultural')
    case 'aventura':
      return circuitosCatalogo.filter((circuito) => circuito.dificultad === 'Activo' || circuito.dificultad === 'Aventura suave')
    case 'familias':
      return circuitosCatalogo.filter((circuito) => circuito.publico.includes('Familias'))
    default:
      return circuitosCatalogo
  }
}

export function CircuitosPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const heroRef = useRef<HTMLElement | null>(null)
  const statOneRef = useRef<HTMLSpanElement | null>(null)
  const statTwoRef = useRef<HTMLSpanElement | null>(null)
  const statThreeRef = useRef<HTMLSpanElement | null>(null)
  const statFourRef = useRef<HTMLSpanElement | null>(null)

  const activeFilter = (searchParams.get('tipo') as FilterKey | null) ?? 'todos'
  const filteredCircuitos = useMemo(() => applyFilter(activeFilter), [activeFilter])
  const gridItems = useMemo(
    () => (activeFilter === 'todos' && filteredCircuitos.length ? [...filteredCircuitos, circuitoMedida] : filteredCircuitos),
    [activeFilter, filteredCircuitos],
  )

  useCountUp(statOneRef, 6)
  useCountUp(statTwoRef, 300)
  useCountUp(statThreeRef, 2790, (value) => `${value.toLocaleString('es-AR')}m`)
  useCountUp(statFourRef, 0)

  useGSAP(
    () => {
      if (!heroRef.current) return

      const catalogNumber = heroRef.current.querySelector<HTMLElement>('[data-catalog-number]')
      const catalogLabel = heroRef.current.querySelector<HTMLElement>('[data-catalog-label]')
      const catalogTitleLines = heroRef.current.querySelectorAll<HTMLElement>('[data-catalog-title] .line')
      const catalogIntroItems = heroRef.current.querySelectorAll<HTMLElement>('[data-catalog-intro] > *')

      if (prefersReducedMotion()) {
        gsap.set(catalogTitleLines, { clipPath: 'inset(0% 0 0 0)' })
        gsap.set([catalogNumber, catalogLabel, ...catalogIntroItems].filter(Boolean), { opacity: 1, y: 0, x: 0 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      if (catalogNumber) tl.from(catalogNumber, { opacity: 0, x: -30, duration: 0.9 })
      if (catalogLabel) tl.from(catalogLabel, { opacity: 0, y: 10, duration: 0.5 }, '-=0.5')
      if (catalogTitleLines.length) {
        tl.from(catalogTitleLines, { clipPath: 'inset(100% 0 0 0)', duration: 0.9, stagger: 0.16 }, '-=0.25')
      }
      if (catalogIntroItems.length) {
        tl.from(catalogIntroItems, { opacity: 0, y: 16, duration: 0.6, stagger: 0.08 }, '-=0.45')
      }
    },
    [],
  )

  return (
    <>
      <Helmet>
        <title>{content.seo.catalog.title}</title>
        <meta name="description" content={content.seo.catalog.description} />
        <meta property="og:title" content={content.seo.catalog.title} />
        <meta property="og:description" content={content.seo.catalog.description} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`${content.seo.siteUrl}/circuitos`} />
      </Helmet>

      <main className="bg-vc-bg text-vc-ink">
        <section ref={heroRef} className="relative overflow-hidden bg-vc-surface pb-14 pt-32 md:pb-16 md:pt-36 lg:min-h-[45vh] lg:pb-20">
          <div className="vc-container relative">
            <SectionNumber className="left-0 top-0 text-vc-border" opacity={0.7}>
              <span data-catalog-number>02</span>
            </SectionNumber>

            <div className="relative z-10 max-w-5xl lg:ml-auto lg:w-[72%]">
              <p data-catalog-label className="vc-kicker">{content.catalogo.label}</p>
              <h1 data-catalog-title className="mt-5 font-display text-h2 tracking-[-0.04em] text-vc-ink sm:text-[clamp(3rem,5vw,5.5rem)]">
                {content.catalogo.titleLines.map((line) => (
                  <span key={line} className="line block overflow-hidden">
                    <span className="block">{line}</span>
                  </span>
                ))}
              </h1>

              <div data-catalog-intro className="mt-6 space-y-5">
                <p className="max-w-2xl text-lg leading-8 text-vc-ink-soft">{content.catalogo.subtitle}</p>
                <p className="max-w-3xl text-base leading-8 text-vc-ink-soft sm:text-[1.05rem]">{content.catalogo.intro}</p>
              </div>

              <div className="mt-10 grid gap-5 border-t border-vc-border pt-8 sm:grid-cols-2 xl:grid-cols-4">
                <div>
                  <span ref={statOneRef} className="font-display text-5xl italic leading-none text-vc-verde" />
                  <p className="mt-3 text-sm leading-6 text-vc-ink-soft">{content.catalogo.stats[0].label}</p>
                </div>
                <div>
                  <span ref={statTwoRef} className="font-display text-5xl italic leading-none text-vc-verde" />
                  <p className="mt-3 text-sm leading-6 text-vc-ink-soft">{content.catalogo.stats[1].label}</p>
                </div>
                <div>
                  <span ref={statThreeRef} className="font-display text-5xl italic leading-none text-vc-verde" />
                  <p className="mt-3 text-sm leading-6 text-vc-ink-soft">{content.catalogo.stats[2].label}</p>
                </div>
                <div>
                  <span ref={statFourRef} className="font-display text-5xl italic leading-none text-vc-verde" />
                  <p className="mt-3 text-sm leading-6 text-vc-ink-soft">{content.catalogo.stats[3].label}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sticky top-20 z-30 border-b border-vc-border bg-vc-bg/95 py-4 backdrop-blur-md">
          <div className="vc-container flex flex-wrap gap-3">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.key

              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => {
                    if (filter.key === 'todos') {
                      setSearchParams({})
                      return
                    }

                    setSearchParams({ tipo: filter.key })
                  }}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium tracking-[0.08em] transition-all duration-300',
                    isActive
                      ? 'border-vc-verde bg-vc-verde text-vc-bg'
                      : 'border-vc-border text-vc-ink-soft hover:border-vc-ocre hover:text-vc-ink',
                  )}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </section>

        <section className="vc-section pt-14">
          <div className="vc-container">
            {gridItems.length ? (
              <CircuitoGrid circuitos={gridItems} />
            ) : (
              <div className="rounded-[2rem] border border-dashed border-vc-border bg-vc-surface/75 p-8 text-center sm:p-12">
                <p className="font-display text-4xl italic tracking-[-0.03em] text-vc-ink">{content.catalogo.filtersEmpty}</p>
                <div className="mt-8 flex justify-center">
                  <AppLink to="/#contacto" className="vc-button-primary">
                    {content.catalogo.filtersCta}
                  </AppLink>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="vc-section bg-vc-verde text-vc-bg">
          <div className="vc-container flex min-h-[35vh] flex-col justify-center">
            <p className="vc-kicker text-vc-verde-light">{content.catalogo.ctaBanner.label}</p>
            <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-vc-bg">
              {content.catalogo.ctaBanner.titleLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-vc-verde-light">{content.catalogo.ctaBanner.text}</p>
            <div className="mt-8">
              <AppLink to="/#contacto" className="vc-button-ocre">
                {content.catalogo.ctaBanner.cta}
              </AppLink>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
