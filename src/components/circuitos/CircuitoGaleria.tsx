import { useRef } from 'react'

import type { Circuito } from '@/data/circuitos'
import { createOneShotTrigger, prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

type CircuitoGaleriaProps = {
  circuito: Circuito
  label: string
  titleLines: readonly string[]
}

export function CircuitoGaleria({ circuito, label, titleLines }: CircuitoGaleriaProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const images = circuito.imagenes.slice(0, 4)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      const cards = gsap.utils.toArray<HTMLElement>('[data-galeria-item]', sectionRef.current)
      const innerItems = sectionRef.current.querySelectorAll<HTMLElement>('[data-galeria-inner]')

      if (prefersReducedMotion()) {
        gsap.set(cards, { opacity: 1, y: 0 })
        gsap.set(innerItems, { scale: 1 })
        gsap.set(cards, { clipPath: 'inset(0 0 0% 0)' })
        return
      }

      cards.forEach((card, index) => {
        const inner = card.querySelector<HTMLElement>('[data-galeria-inner]')
        const caption = card.querySelector<HTMLElement>('[data-galeria-caption]')

        const tl = gsap.timeline({ scrollTrigger: createOneShotTrigger(card, 'top 80%') })
        tl.from(card, { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.out', delay: index * 0.05 })

        if (inner) {
          tl.from(inner, { scale: 1.12, duration: 1.2, ease: 'expo.out' }, '<')
        }

        if (caption) {
          tl.from(caption, { opacity: 0, y: 14, duration: 0.45 }, '-=0.55')
        }
      })
    },
    { dependencies: [circuito.id], revertOnUpdate: true },
  )

  return (
    <section ref={sectionRef} className="vc-section bg-vc-bg">
      <div className="vc-container">
        <div className="max-w-3xl">
          <p className="vc-kicker">{label}</p>
          <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-vc-ink">
            {titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:grid-rows-[320px_260px]">
          {images.map((image, index) => (
            <article
              key={image}
              data-galeria-item
              className={index === 0 ? 'group relative overflow-hidden rounded-[2rem] lg:col-span-2 lg:row-span-1' : index === 3 ? 'group relative overflow-hidden rounded-[2rem] lg:col-span-2' : 'group relative overflow-hidden rounded-[2rem]'}
            >
              <img
                data-galeria-inner
                src={image}
                alt={`${circuito.nombre} - postal ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div data-galeria-caption className="absolute bottom-0 left-0 right-0 p-5 text-vc-bg sm:p-6">
                <p className="text-[0.7rem] uppercase tracking-[0.18em] text-white/72">Postal {index + 1}</p>
                <p className="mt-2 max-w-sm font-display text-2xl tracking-[-0.03em]">
                  {circuito.itinerario[index]?.titulo ?? circuito.region}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
