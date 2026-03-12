import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef, type ReactNode } from 'react'

import { cn } from '@/lib/cn'

type SectionNumberProps = {
  children: ReactNode
  className?: string
  opacity?: number
}

export function SectionNumber({ children, className, opacity = 0.06 }: SectionNumberProps) {
  const numberRef = useRef<HTMLSpanElement | null>(null)

  useGSAP(
    () => {
      if (!numberRef.current) return

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(numberRef.current, { opacity, x: 0 })
        return
      }

      gsap.fromTo(
        numberRef.current,
        { opacity: 0, x: -40 },
        {
          opacity,
          x: 0,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: numberRef.current.parentElement,
            start: 'top 80%',
            once: true,
            toggleActions: 'play none none none',
          },
        },
      )
    },
    { scope: numberRef, dependencies: [opacity] },
  )

  return (
    <span
      ref={numberRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute z-0 select-none font-display text-[25vw] italic leading-none md:text-[18vw] lg:text-[15vw]',
        className,
      )}
    >
      {children}
    </span>
  )
}
