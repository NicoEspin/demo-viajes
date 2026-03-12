import { useMemo, useRef, useState } from 'react'

import type { Circuito, PuntoItinerario } from '@/data/circuitos'
import { prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { cn } from '@/lib/cn'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { BedDouble, CarFront, MapPin, Mountain, Utensils } from 'lucide-react'

const iconMap: Record<PuntoItinerario['tipo'], typeof MapPin> = {
  visita: MapPin,
  comida: Utensils,
  alojamiento: BedDouble,
  traslado: CarFront,
  actividad: Mountain,
}

type CircuitoItinerarioProps = {
  circuito: Circuito
  label: string
  titleLines: readonly string[]
  subtitle: string
}

export function CircuitoItinerario({ circuito, label, titleLines, subtitle }: CircuitoItinerarioProps) {
  const [activeDay, setActiveDay] = useState(0)
  const sectionRef = useRef<HTMLElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)

  const currentDay = useMemo(() => circuito.itinerario[activeDay], [activeDay, circuito.itinerario])

  useGSAP(
    () => {
      if (!contentRef.current) return

      const points = gsap.utils.toArray<HTMLElement>('[data-itinerario-point]', contentRef.current)
      const reduced = prefersReducedMotion()

      if (reduced) {
        gsap.set(contentRef.current, { opacity: 1, y: 0 })
        gsap.set(points, { opacity: 1, x: 0 })
        return
      }

      const tl = gsap.timeline()
      tl.fromTo(contentRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' })
      if (points.length) {
        tl.from(
          points,
          {
            opacity: 0,
            x: -20,
            stagger: 0.08,
            duration: 0.6,
            ease: 'power2.out',
          },
          '-=0.2',
        )
      }
    },
    { scope: contentRef, dependencies: [activeDay, circuito.id] },
  )

  if (!circuito.itinerario.length) {
    return (
      <section className="vc-section bg-vc-verde text-vc-bg">
        <div className="vc-container">
          <div className="max-w-3xl">
            <p className="vc-kicker text-vc-verde-light">{label}</p>
            <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-vc-bg">
              {titleLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-vc-verde-light">{subtitle}</p>
          </div>

          <div className="mt-12 rounded-[2rem] border border-white/12 bg-white/5 p-7 backdrop-blur-sm sm:p-10">
            <p className="text-[0.72rem] uppercase tracking-[0.18em] text-vc-ocre-light">Proceso abierto</p>
            <h3 className="mt-4 font-display text-4xl tracking-[-0.03em] text-vc-bg">Este circuito se diseña desde cero.</h3>
            <p className="mt-4 max-w-2xl text-base leading-8 text-vc-bg/78">No hay dias prefijados porque no trabajamos con una plantilla cerrada. Partimos de tus fechas, ritmo, presupuesto y ganas reales de viajar.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {['Primera conversacion', 'Propuesta en 48 horas', 'Ajuste fino antes de salir'].map((item, index) => (
                <div key={item} className="rounded-[1.5rem] border border-white/10 bg-black/10 p-5">
                  <p className="font-display text-4xl italic text-vc-ocre-light/80">0{index + 1}</p>
                  <p className="mt-4 text-base font-medium text-vc-bg">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} className="vc-section bg-vc-verde text-vc-bg">
      <div className="vc-container">
        <div className="max-w-3xl">
          <p className="vc-kicker text-vc-verde-light">{label}</p>
          <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-vc-bg">
            {titleLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-vc-verde-light">{subtitle}</p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {circuito.itinerario.map((day, index) => (
              <button
                key={day.dia}
                type="button"
                onClick={() => setActiveDay(index)}
                className={cn(
                  'rounded-[1.5rem] border px-5 py-4 text-left transition-all duration-300',
                  activeDay === index
                    ? 'border-vc-ocre bg-vc-ocre text-vc-bg'
                    : 'border-vc-verde-light/30 bg-transparent text-vc-verde-light hover:border-vc-ocre-light hover:text-vc-bg',
                )}
              >
                <p className="text-[0.68rem] uppercase tracking-[0.18em]">Dia {day.dia}</p>
                <p className="mt-2 font-display text-2xl tracking-[-0.03em]">{day.titulo}</p>
              </button>
            ))}
          </div>

          <div ref={contentRef} className="rounded-[2rem] border border-white/12 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-vc-ocre-light">Dia {currentDay.dia}</p>
                <h3 className="mt-4 font-display text-4xl tracking-[-0.03em] text-vc-bg">{currentDay.titulo}</h3>
                <p className="mt-4 max-w-2xl text-base leading-8 text-vc-verde-light">{currentDay.descripcion}</p>
              </div>

              {currentDay.imagen ? (
                <img src={currentDay.imagen} alt={currentDay.titulo} loading="lazy" decoding="async" className="h-[240px] w-full rounded-[1.5rem] object-cover" />
              ) : null}
            </div>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-8">
              {currentDay.puntos.map((point) => {
                const Icon = iconMap[point.tipo]

                return (
                  <div key={`${currentDay.dia}-${point.tiempo}-${point.lugar}`} data-itinerario-point className="grid gap-3 rounded-[1.4rem] border border-white/8 bg-black/10 p-4 sm:grid-cols-[110px_24px_minmax(0,1fr)] sm:items-start">
                    <p className="font-display text-lg italic text-vc-ocre-light">{point.tiempo}</p>
                    <Icon className="mt-1 h-4 w-4 text-vc-ocre-light" />
                    <div>
                      <p className="text-base font-medium text-vc-bg">{point.lugar}</p>
                      <p className="mt-2 text-sm leading-7 text-vc-verde-light">{point.descripcion}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {currentDay.alojamiento ? (
              <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-vc-verde-light/30 px-4 py-2 text-sm text-vc-bg/82">
                <BedDouble className="h-4 w-4 text-vc-ocre-light" />
                Noche en {currentDay.alojamiento}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
