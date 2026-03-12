import { useMemo } from 'react'

import { AppLink } from '@/components/ui/AppLink'
import type { Circuito } from '@/data/circuitos'
import { getCircuitoTestimonials, getTestimonioInitials } from '@/data/circuitos'
import { cn } from '@/lib/cn'

type CircuitoTestimoniosProps = {
  circuito: Circuito
  label: string
  titleLines: readonly string[]
}

export function CircuitoTestimonios({ circuito, label, titleLines }: CircuitoTestimoniosProps) {
  const items = useMemo(() => getCircuitoTestimonials(circuito), [circuito])

  return (
    <section className="vc-section bg-vc-cielo">
      <div className="vc-container">
        <div className="max-w-3xl">
          <p className="vc-kicker">{label}</p>
          <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-vc-ink">
            {titleLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h2>
        </div>

        <div className={cn('mt-14 grid gap-6', items.length > 1 ? 'lg:grid-cols-2' : 'max-w-xl')}>
          {items.map((item) => (
            <article key={item.id} className="rounded-[2rem] bg-white p-6 shadow-editorial">
              <div className="flex items-center gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-vc-ink text-sm font-medium tracking-[0.08em] text-vc-bg">
                  {getTestimonioInitials(item.name)}
                </div>
                <div>
                  <p className="font-medium text-vc-ink">{item.name}</p>
                  <p className="text-sm text-vc-ink-soft">{item.city}</p>
                </div>
              </div>

              <div className="mt-5 flex gap-1 text-vc-ocre">
                {Array.from({ length: 5 }).map((_, index) => (
                  <span key={`${item.id}-${index}`} className="text-lg leading-none">★</span>
                ))}
              </div>

              <p className="mt-5 text-base leading-8 text-vc-ink-soft">“{item.quote}”</p>
            </article>
          ))}
        </div>

        <div className="mt-10 border-t border-vc-border pt-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-display text-4xl italic text-vc-ink">4.9/5</p>
                <p className="mt-2 text-sm leading-6 text-vc-ink-soft">Valoracion general en este recorrido</p>
              </div>
              <div>
                <p className="font-display text-4xl italic text-vc-ink">{items.length}</p>
                <p className="mt-2 text-sm leading-6 text-vc-ink-soft">Testimonios vinculados al circuito</p>
              </div>
            </div>

            <AppLink to="#cta-final" className="vc-button-primary w-full justify-center lg:w-auto">
              Consultar este circuito
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  )
}
