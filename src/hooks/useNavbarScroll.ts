import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useState, type RefObject } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useNavbarScroll(navRef: RefObject<HTMLElement | null>) {
  const [scrolled, setScrolled] = useState(false)

  useGSAP(
    () => {
      if (!navRef.current) return

      const nav = navRef.current
      const toneElements = nav.querySelectorAll<HTMLElement>('[data-nav-tone]')
      const cta = nav.querySelector<HTMLElement>('[data-nav-cta]')

      const applyState = (active: boolean) => {
        setScrolled(active)

        if (prefersReducedMotion()) {
          gsap.set(nav, {
            backgroundColor: active ? 'rgba(247,243,238,0.96)' : 'transparent',
            borderBottomColor: active ? '#D8D0C8' : 'transparent',
          })
          gsap.set(toneElements, { color: active ? '#1C1916' : '#F7F3EE' })
          if (cta) {
            gsap.set(cta, {
              backgroundColor: active ? '#3D6B52' : 'transparent',
              borderColor: active ? '#3D6B52' : 'rgba(247,243,238,0.85)',
              color: '#F7F3EE',
            })
          }
          return
        }

        gsap.to(nav, {
          backgroundColor: active ? 'rgba(247,243,238,0.96)' : 'transparent',
          backdropFilter: active ? 'blur(12px)' : 'blur(0px)',
          borderBottomColor: active ? '#D8D0C8' : 'transparent',
          duration: 0.4,
          ease: 'power2.out',
        })

        gsap.to(toneElements, {
          color: active ? '#1C1916' : '#F7F3EE',
          duration: 0.35,
          ease: 'power2.out',
          overwrite: true,
        })

        if (cta) {
          gsap.to(cta, {
            backgroundColor: active ? '#3D6B52' : 'transparent',
            borderColor: active ? '#3D6B52' : 'rgba(247,243,238,0.85)',
            color: '#F7F3EE',
            duration: 0.35,
            ease: 'power2.out',
            overwrite: true,
          })
        }
      }

      applyState(false)

      const trigger = ScrollTrigger.create({
        start: 80,
        onEnter: () => applyState(true),
        onLeaveBack: () => applyState(false),
      })

      return () => trigger.kill()
    },
    { scope: navRef },
  )

  return scrolled
}
