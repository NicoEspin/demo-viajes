import { ArrowRight } from 'lucide-react'

import { AppLink } from '@/components/ui/AppLink'
import { Tag } from '@/components/ui/Tag'
import type { Circuito } from '@/data/circuitos'
import { cn } from '@/lib/cn'

type CircuitoCardProps = {
  circuito: Circuito
  variant: 'large' | 'medium' | 'small' | 'banner'
  className?: string
}

export function CircuitoCard({ circuito, variant, className }: CircuitoCardProps) {
  const isBanner = variant === 'banner'
  const href = circuito.precioConsultar ? '/#contacto' : `/circuitos/${circuito.id}`

  if (isBanner) {
    return (
      <AppLink
        to={href}
        data-grid-item
        className={cn(
          'group relative grid overflow-hidden rounded-[2rem] border border-vc-verde bg-vc-ink text-vc-bg shadow-float transition-all duration-500 hover:border-vc-ocre',
          'lg:grid-cols-[minmax(0,1fr)_360px]',
          className,
        )}
      >
        <div className="relative z-10 p-7 sm:p-8 lg:p-10">
          <Tag label={circuito.tag} variant="featured" className="bg-vc-ocre text-vc-bg" />
          <p className="mt-5 text-xs uppercase tracking-[0.18em] text-vc-verde-light">Circuito a medida</p>
          <h3 className="mt-4 max-w-xl font-display text-[clamp(2rem,4vw,3.5rem)] tracking-[-0.04em]">
            {circuito.nombre}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-8 text-vc-bg/78">{circuito.descripcion}</p>
          <div className="mt-8 flex items-center gap-3 text-sm font-medium tracking-[0.08em] text-vc-ocre-light">
            <span className="vc-button-ocre px-5 py-3">Arma el tuyo</span>
            <span className="inline-flex items-center gap-2">
              {circuito.precioTexto}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>

        <div className="relative min-h-[260px] overflow-hidden lg:min-h-full">
          <img
            src={circuito.imagenCard}
            alt={`${circuito.nombre} en ${circuito.region}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/10 via-black/0 to-vc-ink/60" />
        </div>
      </AppLink>
    )
  }

  const isLarge = variant === 'large'
  const isSmall = variant === 'small'

  return (
    <AppLink
      to={href}
      data-grid-item
      className={cn(
        'group block overflow-hidden rounded-[2rem] border border-vc-border bg-white/70 shadow-editorial transition-all duration-500 hover:-translate-y-1 hover:border-vc-verde',
        className,
      )}
    >
      <div className="relative overflow-hidden" data-card-media>
        <img
          src={circuito.imagenCard}
          alt={`${circuito.nombre} en ${circuito.region}`}
          loading="lazy"
          decoding="async"
          className={cn(
            'w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]',
            isLarge ? 'aspect-[16/9]' : isSmall ? 'aspect-[5/4]' : 'aspect-[4/3]',
          )}
        />
        <div className="absolute inset-0 bg-vc-verde/0 transition-colors duration-500 group-hover:bg-vc-verde/55" />
        <div className="absolute left-4 top-4 z-10">
          <Tag label={circuito.tag} variant={circuito.tagVariant} />
        </div>
      </div>

      <div className={cn('p-5 sm:p-6', isLarge && 'lg:p-7')}>
        <p className="text-[0.72rem] uppercase tracking-[0.18em] text-vc-ink-soft">
          {circuito.region} · {circuito.dificultad}
        </p>
        <h3 className={cn('mt-3 font-display tracking-[-0.03em] text-vc-ink', isLarge ? 'text-4xl' : 'text-3xl')}>
          {circuito.nombre}
        </h3>
        <p className={cn('mt-4 text-vc-ink-soft', isLarge ? 'max-w-xl text-base leading-8' : 'line-clamp-3 text-sm leading-7 sm:text-base')}>
          {isLarge ? circuito.descripcion : circuito.descripcionCorta}
        </p>

        <div className="mt-6 border-t border-vc-border pt-5">
          <div className={cn('flex items-end justify-between gap-4', isLarge && 'items-start')}>
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.18em] text-vc-ink-soft">Duracion</p>
              <p className="mt-2 text-sm font-medium text-vc-ink">{circuito.duracion}</p>
              <p className="mt-3 inline-block font-display text-2xl tracking-[-0.03em] text-vc-ink [background-image:linear-gradient(transparent_calc(100%-2px),#B8722A_0)] [background-repeat:no-repeat] [background-size:0%_100%] transition-[background-size] duration-500 group-hover:[background-size:100%_100%]">
                {circuito.precioTexto}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 text-sm font-medium tracking-[0.08em] text-vc-verde">
              {circuito.precioConsultar ? 'Consultar' : 'Ver circuito'}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>

          {isLarge ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {circuito.publico.map((item) => (
                <span key={item} className="rounded-full border border-vc-border px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] text-vc-ink-soft">
                  {item}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </AppLink>
  )
}
