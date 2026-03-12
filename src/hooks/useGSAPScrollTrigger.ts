import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const createOneShotTrigger = (trigger: Element, start: string) => ({
  trigger,
  start,
  once: true,
  toggleActions: 'play none none none',
})

export const useScrollReveal = (
  ref: RefObject<Element | null>,
  options: gsap.TweenVars = {},
) => {
  useGSAP(
    () => {
      if (!ref.current) return

      if (prefersReducedMotion()) {
        gsap.set(ref.current, { opacity: 1, y: 0 })
        return
      }

      gsap.from(ref.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: createOneShotTrigger(ref.current, 'top 80%'),
        ...options,
      })
    },
    { scope: ref },
  )
}

export const useImageReveal = (
  wrapperRef: RefObject<Element | null>,
  imgRef: RefObject<Element | null>,
) => {
  useGSAP(
    () => {
      if (!wrapperRef.current || !imgRef.current) return

      if (prefersReducedMotion()) {
        gsap.set(wrapperRef.current, { clipPath: 'inset(0 0 0% 0)' })
        gsap.set(imgRef.current, { scale: 1 })
        return
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          ...createOneShotTrigger(wrapperRef.current, 'top 75%'),
        },
      })

      tl.from(wrapperRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.4,
        ease: 'expo.out',
      })

      tl.from(
        imgRef.current,
        {
          scale: 1.15,
          duration: 1.4,
          ease: 'expo.out',
        },
        '<',
      )
    },
    { scope: wrapperRef },
  )
}

export const useBatchReveal = (selector: string, containerRef: RefObject<Element | null>) => {
  useGSAP(
    () => {
      if (!containerRef.current) return

      const elements = gsap.utils.toArray<HTMLElement>(selector, containerRef.current)
      if (!elements.length) return

      if (prefersReducedMotion()) {
        gsap.set(elements, { opacity: 1, y: 0, x: 0, scale: 1 })
        return
      }

      ScrollTrigger.batch(elements, {
        onEnter: (batch) => {
          gsap.from(batch, {
            opacity: 0,
            y: 60,
            stagger: 0.1,
            duration: 0.9,
            ease: 'power2.out',
            overwrite: true,
          })
        },
        start: 'top 75%',
        once: true,
      })
    },
    { scope: containerRef },
  )
}

export const useCountUp = (
  ref: RefObject<HTMLElement | null>,
  target: number,
  formatter?: (value: number) => string,
) => {
  useGSAP(
    () => {
      if (!ref.current) return

      if (prefersReducedMotion()) {
        ref.current.textContent = formatter ? formatter(target) : Math.round(target).toString()
        return
      }

      const value = { current: 0 }
      gsap.to(value, {
        current: target,
        duration: 2,
        ease: 'power2.out',
        snap: { current: 1 },
        scrollTrigger: createOneShotTrigger(ref.current, 'top 80%'),
        onUpdate: () => {
          if (!ref.current) return
          const rounded = Math.round(value.current)
          ref.current.textContent = formatter ? formatter(rounded) : rounded.toString()
        },
      })
    },
    { scope: ref },
  )
}

export const useParallax = (
  targetRef: RefObject<Element | null>,
  triggerRef: RefObject<Element | null>,
  yPercent = -15,
  scrub: boolean | number = 1,
) => {
  useGSAP(
    () => {
      if (!targetRef.current || !triggerRef.current || prefersReducedMotion()) return

      gsap.to(targetRef.current, {
        yPercent,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub,
        },
      })
    },
    { scope: triggerRef },
  )
}
