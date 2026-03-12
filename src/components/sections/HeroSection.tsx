import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useRef } from 'react'

import { AppLink } from '@/components/ui/AppLink'
import heroImage from '@/assets/hero.webp'
import { content } from '@/data/content'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const mediaInnerRef = useRef<HTMLDivElement | null>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      const section = sectionRef.current
      const heroBg = section.querySelector<HTMLElement>('[data-hero-bg]')
      const heroOverlay = section.querySelector<HTMLElement>('[data-hero-overlay]')
      const heroLabel = section.querySelector<HTMLElement>('[data-hero-label]')
      const heroTitleLines = section.querySelectorAll<HTMLElement>('[data-hero-title] .line')
      const heroSub = section.querySelector<HTMLElement>('[data-hero-sub]')
      const heroIntro = section.querySelector<HTMLElement>('[data-hero-intro]')
      const heroCtas = section.querySelectorAll<HTMLElement>('[data-hero-cta]')
      const heroScroll = section.querySelector<HTMLElement>('[data-hero-scroll]')
      const heroBadge = section.querySelector<HTMLElement>('[data-hero-badge]')
      const heroScrollArrow = section.querySelector<HTMLElement>('[data-hero-scroll-arrow]')

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(heroOverlay, { opacity: 1 })
        gsap.set(heroTitleLines, { clipPath: 'inset(0% 0 0 0)' })
        gsap.set([heroLabel, heroSub, heroIntro, heroScroll, heroBadge, ...heroCtas].filter(Boolean), { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

      if (heroBg) tl.from(heroBg, { scale: 1.08, duration: 2, ease: 'power1.out' })
      if (heroOverlay) tl.from(heroOverlay, { opacity: 0, duration: 0.8 }, '-=1.6')
      if (heroLabel) tl.from(heroLabel, { opacity: 0, y: 15, duration: 0.8 }, '-=1.2')
      if (heroTitleLines.length) {
        tl.from(
          heroTitleLines,
          {
            clipPath: 'inset(100% 0 0 0)',
            duration: 1,
            stagger: 0.2,
          },
          '-=1.1',
        )
      }
      if (heroSub) tl.from(heroSub, { opacity: 0, y: 10, duration: 0.8 }, '-=0.5')
      if (heroIntro) tl.from(heroIntro, { opacity: 0, y: 10, duration: 0.8 }, '-=0.55')
      if (heroCtas.length) tl.from(heroCtas, { opacity: 0, y: 20, stagger: 0.12, duration: 0.6 }, '-=0.45')
      if (heroScroll) tl.from(heroScroll, { opacity: 0, duration: 0.6 }, '-=0.2')
      if (heroBadge) tl.from(heroBadge, { opacity: 0, duration: 0.6 }, '-=0.35')

      if (heroScrollArrow) {
        gsap.to(heroScrollArrow, {
          y: 6,
          repeat: -1,
          yoyo: true,
          duration: 1.2,
          ease: 'sine.inOut',
        })
      }

      gsap.to(mediaInnerRef.current, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      })
    },
    [],
  )

  return (
    <section
      id="inicio"
      ref={sectionRef}
      data-hero-section
      className="relative min-h-screen overflow-hidden bg-vc-ink text-vc-bg"
    >
      <div data-hero-bg className="absolute inset-0">
        <div ref={mediaInnerRef} className="h-full w-full">
          <img
            src={heroImage}
            alt={content.hero.image.alt}
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      <div data-hero-overlay className="absolute inset-0 bg-[color:var(--vc-overlay-img)]" />

      <div className="vc-container relative z-10 flex min-h-screen flex-col justify-end pb-16 pt-28 sm:pb-20 lg:pb-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,0.14fr)] lg:items-end">
          <div className="max-w-5xl">
            <p data-hero-label className="mb-6 text-xs tracking-[0.24em] text-vc-bg/80 sm:text-sm">
              {content.hero.label}
            </p>

            <h1
              data-hero-title
              className="max-w-4xl font-display text-hero tracking-[-0.03em] text-balance text-vc-bg"
            >
              {content.hero.titleLines.map((line) => (
                <span key={line} className="line block overflow-hidden">
                  <span className="block">{line}</span>
                </span>
              ))}
            </h1>

            <p data-hero-sub className="mt-6 max-w-xl text-lg leading-8 text-vc-bg/88 sm:text-xl">
              {content.hero.subtitle}
            </p>

            <p data-hero-intro className="mt-6 max-w-md text-sm leading-7 text-vc-bg/76 sm:text-base">
              {content.hero.intro}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <AppLink to="/circuitos" data-hero-cta className="vc-button-primary">
                {content.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </AppLink>
              <AppLink to="/#contacto" data-hero-cta className="vc-button-secondary text-vc-bg">
                {content.hero.ctaSecondary}
              </AppLink>
            </div>
          </div>

          <div className="hidden lg:block" />
        </div>

        <div className="mt-10 flex items-end justify-between gap-6">
          <AppLink
            to="/#nosotros"
            data-hero-scroll
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-vc-bg/78"
          >
            <ArrowDown data-hero-scroll-arrow className="h-4 w-4" />
            {content.hero.scrollCue}
          </AppLink>

          <p
            data-hero-badge
            className="hidden origin-bottom-right rotate-90 text-xs uppercase tracking-[0.22em] text-vc-bg/72 md:block"
          >
            {content.hero.badge}
          </p>
        </div>
      </div>
    </section>
  )
}
