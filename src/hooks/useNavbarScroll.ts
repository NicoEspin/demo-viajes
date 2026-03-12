import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useState, type RefObject } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useNavbarScroll(
  navRef: RefObject<HTMLElement | null>,
  isMenuOpen = false,
  transparentAtTop = true,
) {
  const [scrolled, setScrolled] = useState(false)

  useGSAP(
    () => {
      if (!navRef.current) return

      const nav = navRef.current
      const toneElements = nav.querySelectorAll<HTMLElement>('[data-nav-tone]')
      const cta = nav.querySelector<HTMLElement>('[data-nav-cta]')

      const applyState = (active: boolean) => {
        setScrolled(active)

        const useSurfaceTone = active || isMenuOpen || !transparentAtTop
        const useSolidSurface = active || !transparentAtTop

        if (prefersReducedMotion()) {
          gsap.set(nav, {
            backgroundColor: useSolidSurface ? 'rgba(247,243,238,0.96)' : 'transparent',
            borderBottomColor: useSolidSurface ? '#D8D0C8' : 'transparent',
          })
          gsap.set(toneElements, { color: useSurfaceTone ? '#1C1916' : '#F7F3EE' })

          if (cta) {
            gsap.set(cta, {
              backgroundColor: useSolidSurface ? '#3D6B52' : 'transparent',
              borderColor: useSolidSurface ? '#3D6B52' : 'rgba(247,243,238,0.85)',
              color: '#F7F3EE',
            })
          }
          return
        }

        gsap.to(nav, {
          backgroundColor: useSolidSurface ? 'rgba(247,243,238,0.96)' : 'transparent',
          backdropFilter: useSolidSurface ? 'blur(12px)' : 'blur(0px)',
          borderBottomColor: useSolidSurface ? '#D8D0C8' : 'transparent',
          duration: 0.4,
          ease: 'power2.out',
        })

        gsap.to(toneElements, {
          color: useSurfaceTone ? '#1C1916' : '#F7F3EE',
          duration: 0.35,
          ease: 'power2.out',
          overwrite: true,
        })

        if (cta) {
          gsap.to(cta, {
            backgroundColor: useSolidSurface ? '#3D6B52' : 'transparent',
            borderColor: useSolidSurface ? '#3D6B52' : 'rgba(247,243,238,0.85)',
            color: '#F7F3EE',
            duration: 0.35,
            ease: 'power2.out',
            overwrite: true,
          })
        }
      }

      if (!transparentAtTop) {
        applyState(true)
        return
      }

      applyState(window.scrollY > 80)

      const trigger = ScrollTrigger.create({
        start: 80,
        onEnter: () => applyState(true),
        onLeaveBack: () => applyState(false),
      })

      return () => trigger.kill()
    },
    { scope: navRef, dependencies: [isMenuOpen, transparentAtTop] },
  )

  return scrolled
}
