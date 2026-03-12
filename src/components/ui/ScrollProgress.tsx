import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null)

  useGSAP(
    () => {
      if (!barRef.current) return

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(barRef.current, { scaleX: 1 })
        return
      }

      gsap.to(barRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })
    },
    { scope: barRef },
  )

  return (
    <div
      ref={barRef}
      data-scroll-progress
      className="fixed left-0 top-0 z-[100] h-[5px] w-full origin-left scale-x-0 bg-vc-verde"
    />
  )
}
