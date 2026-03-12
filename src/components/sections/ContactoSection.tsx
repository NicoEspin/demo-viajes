import { Clock3, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { FormEvent } from 'react'
import { useRef } from 'react'

import { SectionNumber } from '@/components/ui/SectionNumber'
import { content } from '@/data/content'
import { createOneShotTrigger, prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export function ContactoSection() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return

      const infoItems = gsap.utils.toArray<HTMLElement>('[data-contacto-info-item]', sectionRef.current)
      const socials = gsap.utils.toArray<HTMLElement>('[data-contacto-social]', sectionRef.current)
      const quote = sectionRef.current.querySelector<HTMLElement>('[data-contacto-quote]')
      const form = sectionRef.current.querySelector<HTMLElement>('[data-contacto-form]')
      const fields = gsap.utils.toArray<HTMLElement>('[data-contacto-field]', sectionRef.current)
      const submit = sectionRef.current.querySelector<HTMLElement>('[data-contacto-submit]')
      const introItems = sectionRef.current.querySelectorAll<HTMLElement>('[data-contacto-intro] > *')
      const outro = sectionRef.current.querySelector<HTMLElement>('[data-contacto-outro]')

      if (prefersReducedMotion()) {
        gsap.set(introItems, { opacity: 1, y: 0 })
        gsap.set(infoItems, { opacity: 1, x: 0, y: 0 })
        gsap.set(socials, { opacity: 1, y: 0 })
        gsap.set(quote, { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' })
        gsap.set(outro, { opacity: 1, y: 0 })
        gsap.set(form, { opacity: 1, y: 0, scale: 1, clipPath: 'inset(0 0 0% 0)' })
        gsap.set(fields, { opacity: 1, y: 0 })
        gsap.set(submit, { opacity: 1, y: 0 })
        return
      }

      const intro = gsap.timeline({
        scrollTrigger: {
          ...createOneShotTrigger(sectionRef.current, 'top 72%'),
        },
      })

      if (introItems.length) {
        intro.from(introItems, {
          opacity: 0,
          y: 24,
          duration: 0.78,
          stagger: 0.08,
          ease: 'power2.out',
        })
      }

      if (infoItems.length) {
        intro.from(
          infoItems,
          {
            opacity: 0,
            x: -22,
            y: 12,
            duration: 0.65,
            stagger: 0.07,
            ease: 'power2.out',
          },
          '-=0.34',
        )
      }

      if (socials.length) {
        intro.from(
          socials,
          {
            opacity: 0,
            y: 18,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
          },
          '-=0.28',
        )
      }

      if (quote) {
        intro.from(
          quote,
          {
            opacity: 0,
            y: 28,
            clipPath: 'inset(0 0 100% 0)',
            duration: 1,
            ease: 'expo.out',
          },
          '-=0.12',
        )
      }

      if (outro) {
        intro.from(
          outro,
          {
            opacity: 0,
            y: 22,
            duration: 0.72,
            ease: 'power2.out',
          },
          '-=0.5',
        )
      }

      if (form) {
        const formTl = gsap.timeline({
          scrollTrigger: createOneShotTrigger(form, 'top 78%'),
        })

        formTl.from(form, {
          opacity: 0,
          y: 44,
          scale: 0.985,
          clipPath: 'inset(0 0 12% 0 round 2rem)',
          duration: 1.05,
          ease: 'expo.out',
        })

        if (fields.length) {
          formTl.from(
            fields,
            {
              opacity: 0,
              y: 18,
              duration: 0.58,
              stagger: 0.07,
              ease: 'power2.out',
            },
            '-=0.62',
          )
        }

        if (submit) {
          formTl.from(
            submit,
            {
              opacity: 0,
              y: 18,
              duration: 0.6,
              ease: 'power2.out',
            },
            '-=0.18',
          )
        }
      }
    },
    [],
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <section id="contacto" ref={sectionRef} className="vc-section bg-vc-ink text-vc-bg">
      <div className="vc-container relative">
        <SectionNumber className="-left-2 top-10 text-white" opacity={0.05}>
          {content.contacto.sectionNumber}
        </SectionNumber>

        <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-2xl">
            <div data-contacto-intro>
              <p className="vc-kicker text-vc-verde-light">{content.contacto.label}</p>
              <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-balance text-vc-bg">
                {content.contacto.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-vc-verde-light">
                {content.contacto.subtitle}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-vc-bg/78 sm:text-[1.05rem]">
                {content.contacto.intro}
              </p>
              <p className="mt-8 max-w-2xl text-base leading-8 text-vc-bg/78">{content.contacto.closing}</p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-vc-bg/78">{content.contacto.detail}</p>
            </div>

            <div className="mt-10 space-y-4 text-sm text-vc-bg/80 sm:text-base">
              <p data-contacto-info-item className="inline-flex items-center gap-3">
                <MapPin className="h-4 w-4 text-vc-verde-light" />
                {content.brand.location}
              </p>
              <p data-contacto-info-item className="inline-flex items-center gap-3">
                <Phone className="h-4 w-4 text-vc-verde-light" />
                {content.brand.phone}
              </p>
              <p data-contacto-info-item className="inline-flex items-center gap-3">
                <Mail className="h-4 w-4 text-vc-verde-light" />
                {content.brand.email}
              </p>
              <p data-contacto-info-item className="inline-flex items-center gap-3">
                <Clock3 className="h-4 w-4 text-vc-verde-light" />
                {content.brand.schedule}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                data-contacto-social
                href={content.brand.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="vc-button-secondary text-vc-bg"
              >
                <Instagram className="h-4 w-4" />
                @viajescordoba
              </a>
              <a
                data-contacto-social
                href={content.brand.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="vc-button-primary"
              >
                <MessageCircle className="h-4 w-4" />
                {content.contacto.whatsappCta}
              </a>
            </div>

            <blockquote
              data-contacto-quote
              className="mt-10 max-w-xl font-display text-4xl italic leading-tight text-vc-ocre-light sm:text-5xl"
            >
              {content.contacto.quote}
            </blockquote>

            <p data-contacto-outro className="mt-8 max-w-2xl text-sm leading-7 text-vc-bg/72 sm:text-base">
              {content.contacto.closingEditorial}
            </p>
          </div>

          <form
            data-contacto-form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-float backdrop-blur-sm sm:p-8"
          >
            <div className="grid gap-5">
              <label data-contacto-field className="space-y-2">
                <span className="text-sm text-vc-bg/72">Nombre completo *</span>
                <input className="vc-input" name="name" type="text" required placeholder="Tu nombre" />
              </label>

              <label data-contacto-field className="space-y-2">
                <span className="text-sm text-vc-bg/72">Email *</span>
                <input className="vc-input" name="email" type="email" required placeholder="vos@ejemplo.com" />
              </label>

              <label data-contacto-field className="space-y-2">
                <span className="text-sm text-vc-bg/72">Teléfono</span>
                <input className="vc-input" name="phone" type="tel" placeholder="+54..." />
              </label>

              <label data-contacto-field className="space-y-2">
                <span className="text-sm text-vc-bg/72">¿Cuándo querés viajar?</span>
                <select className="vc-input appearance-none" name="timeframe" defaultValue="">
                  <option value="" disabled>
                    Elegí una opción
                  </option>
                  {content.contacto.formOptions.map((option) => (
                    <option key={option} value={option} className="text-vc-ink">
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label data-contacto-field className="space-y-2">
                <span className="text-sm text-vc-bg/72">¿Cuántas personas viajan?</span>
                <input className="vc-input" name="travelers" type="number" min="1" placeholder="2" />
              </label>

              <label data-contacto-field className="space-y-2">
                <span className="text-sm text-vc-bg/72">¿Tenés algún destino en mente?</span>
                <textarea
                  className="vc-input min-h-[160px] resize-none"
                  name="destination"
                  placeholder="Contanos qué querés vivir o qué necesitás evitar."
                />
              </label>

              <button data-contacto-submit type="submit" className="vc-button-ocre mt-2 w-full">
                {content.contacto.submit}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
