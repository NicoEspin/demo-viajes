import { useMemo, useRef } from 'react'

import { CircuitoCard } from '@/components/circuitos/CircuitoCard'
import type { Circuito } from '@/data/circuitos'
import { prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { cn } from '@/lib/cn'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

type CircuitoGridProps = {
  circuitos: Circuito[]
  className?: string
}

export function CircuitoGrid({ circuitos, className }: CircuitoGridProps) {
  const gridRef = useRef<HTMLDivElement | null>(null)
  const ids = useMemo(() => circuitos.map((circuito) => circuito.id).join(','), [circuitos])

  useGSAP(
    () => {
      if (!gridRef.current) return

      const items = gsap.utils.toArray<HTMLElement>('[data-grid-item]', gridRef.current)
      if (!items.length) return

      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 1, y: 0, clearProps: 'transform' })
        return
      }

      gsap.fromTo(
        items,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          stagger: 0.08,
          clearProps: 'transform',
          overwrite: true,
        },
      )
    },
    { scope: gridRef, dependencies: [ids] },
  )

  return (
    <div ref={gridRef} className={cn('grid grid-cols-1 gap-6 lg:grid-cols-12', className)}>
      {circuitos.map((circuito, index) => {
        if (circuito.precioConsultar) {
          return <CircuitoCard key={circuito.id} circuito={circuito} variant="banner" className="lg:col-span-12" />
        }

        if (index === 0) {
          return <CircuitoCard key={circuito.id} circuito={circuito} variant="large" className="lg:col-span-7" />
        }

        if (index === 1) {
          return <CircuitoCard key={circuito.id} circuito={circuito} variant="medium" className="lg:col-span-5" />
        }

        return <CircuitoCard key={circuito.id} circuito={circuito} variant="medium" className="lg:col-span-4" />
      })}
    </div>
  )
}
