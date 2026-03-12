import { Check, X } from 'lucide-react'

import { AppLink } from '@/components/ui/AppLink'
import type { Circuito } from '@/data/circuitos'

type CircuitoIncluyeProps = {
  circuito: Circuito
  label: string
  incluyeTitle: string
  noIncluyeTitle: string
  footnote: string
}

export function CircuitoIncluye({ circuito, label, incluyeTitle, noIncluyeTitle, footnote }: CircuitoIncluyeProps) {
  return (
    <section className="vc-section bg-vc-bg">
      <div className="vc-container">
        <div className="max-w-3xl">
          <p className="vc-kicker">{label}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="rounded-[2rem] border border-vc-border bg-white/60 p-6 shadow-editorial sm:p-8">
            <h3 className="font-display text-4xl tracking-[-0.03em] text-vc-ink">{incluyeTitle}</h3>
            <div className="mt-6 space-y-4">
              {circuito.incluye.map((item) => (
                <div key={item} className="flex gap-4 text-vc-ink-soft">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-vc-verde" />
                  <p className="leading-7">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-vc-border bg-vc-surface/75 p-6 sm:p-8">
            <h3 className="font-display text-4xl tracking-[-0.03em] text-vc-ink">{noIncluyeTitle}</h3>
            <div className="mt-6 space-y-4">
              {circuito.noIncluye.map((item) => (
                <div key={item} className="flex gap-4 text-vc-ink-soft">
                  <X className="mt-1 h-4 w-4 shrink-0 text-vc-ink-soft" />
                  <p className="leading-7">{item}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 border-t border-vc-border pt-5 text-sm leading-7 text-vc-ink-soft">{footnote}</p>
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-vc-ocre bg-vc-ocre-light/45 p-6 sm:p-8">
          <p className="text-[0.72rem] uppercase tracking-[0.18em] text-vc-ink-soft">Inversion</p>
          <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-display text-4xl tracking-[-0.03em] text-vc-ink">
                {circuito.precioConsultar ? 'Precio a consultar · sin compromiso' : circuito.precioTexto}
              </p>
            </div>
            <AppLink to="#cta-final" className="vc-button-ocre w-full justify-center lg:w-auto">
              Quiero este circuito -&gt;
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  )
}
