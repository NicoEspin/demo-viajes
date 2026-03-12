import type { FormEvent } from 'react'

import { AppLink } from '@/components/ui/AppLink'
import { Tag } from '@/components/ui/Tag'
import type { Circuito } from '@/data/circuitos'
import { buildWhatsAppUrl } from '@/data/circuitos'
import { content } from '@/data/content'
import { MessageCircle } from 'lucide-react'

type CircuitoCTAProps = {
  circuito: Circuito
  label: string
  titleLines: readonly string[]
  subtitle: string
}

export function CircuitoCTA({ circuito, label, titleLines, subtitle }: CircuitoCTAProps) {
  const whatsappHref = buildWhatsAppUrl(`Hola, me interesa el circuito ${circuito.nombre}`)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <section id="cta-final" className="vc-section bg-vc-ink text-vc-bg">
      <div className="vc-container">
        <div className="max-w-3xl">
          <p className="vc-kicker text-vc-verde-light">{label}</p>
          <h2 className="mt-5 font-display text-h2 tracking-[-0.03em] text-vc-bg">
            {titleLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-vc-verde-light">{subtitle}</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
            <div className="grid gap-5">
              <label className="space-y-2">
                <span className="text-sm text-vc-bg/72">Nombre *</span>
                <input className="vc-input" name="name" type="text" required placeholder="Tu nombre" />
              </label>
              <label className="space-y-2">
                <span className="text-sm text-vc-bg/72">Email *</span>
                <input className="vc-input" name="email" type="email" required placeholder="vos@ejemplo.com" />
              </label>
              <label className="space-y-2">
                <span className="text-sm text-vc-bg/72">Telefono</span>
                <input className="vc-input" name="phone" type="tel" placeholder="+54..." />
              </label>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm text-vc-bg/72">Cuando queres viajar?</span>
                  <select className="vc-input appearance-none" name="timeframe" defaultValue="">
                    <option value="" disabled>Elegi una opcion</option>
                    {content.contacto.formOptions.map((option) => (
                      <option key={option} value={option} className="text-vc-ink">{option}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2">
                  <span className="text-sm text-vc-bg/72">Cuantas personas?</span>
                  <input className="vc-input" name="travelers" type="number" min="1" placeholder="2" />
                </label>
              </div>
              <label className="space-y-2">
                <span className="text-sm text-vc-bg/72">Mensaje</span>
                <textarea
                  className="vc-input min-h-[170px] resize-none"
                  name="message"
                  defaultValue={`Estoy interesado en el circuito ${circuito.nombre}. Queria consultar sobre...`}
                />
              </label>
              <button type="submit" className="vc-button-ocre mt-2 w-full">
                Consultar este circuito
              </button>
            </div>
          </form>

          <aside className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-float backdrop-blur-sm">
            <img src={circuito.imagenCard} alt={circuito.nombre} loading="lazy" decoding="async" className="h-60 w-full object-cover" />
            <div className="p-6">
              <Tag label={circuito.tag} variant={circuito.tagVariant} className="border-white/10 bg-white/10 text-vc-bg" />
              <h3 className="mt-5 font-display text-4xl tracking-[-0.03em] text-vc-bg">{circuito.nombre}</h3>
              <p className="mt-3 text-sm uppercase tracking-[0.14em] text-vc-verde-light">{circuito.duracion} · {circuito.dificultad}</p>
              <p className="mt-4 text-lg text-vc-bg/82">{circuito.precioTexto}</p>

              <a href={whatsappHref} target="_blank" rel="noreferrer" className="vc-button-primary mt-8 w-full justify-center">
                <MessageCircle className="h-4 w-4" />
                WhatsApp directo
              </a>

              <AppLink to="/circuitos" className="vc-button-secondary mt-3 w-full justify-center text-vc-bg">
                Ver todo el catalogo
              </AppLink>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
