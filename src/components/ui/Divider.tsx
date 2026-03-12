import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

import { cn } from '@/lib/cn'

type DividerProps = {
  className?: string
}

export function Divider({ className }: DividerProps) {
  const dividerRef = useRef<HTMLDivElement | null>(null)

  useGSAP(
    () => {
      if (!dividerRef.current) return

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(dividerRef.current, { scaleX: 1 })
        return
      }

      gsap.fromTo(
        dividerRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: 'left center',
          duration: 1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: dividerRef.current,
            start: 'top 85%',
            once: true,
            toggleActions: 'play none none none',
          },
        },
      )
    },
    { scope: dividerRef },
  )

  return <div ref={dividerRef} data-divider className={cn('h-px w-full origin-left bg-vc-border', className)} />
}
