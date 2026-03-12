import { Instagram, Mail, MapPin, Phone } from 'lucide-react'

import { AppLink } from '@/components/ui/AppLink'
import { circuitos } from '@/data/circuitos'
import { content } from '@/data/content'

export function Footer() {
  return (
    <footer className="bg-[#0f0d0b] pb-8 pt-16 text-vc-bg">
      <div className="vc-container">
        <div className="grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <p className="font-display text-3xl tracking-[-0.03em]">{content.brand.name}</p>
            <p className="mt-3 text-sm italic text-vc-ink-soft">{content.brand.tagline}</p>
          </div>

          <div>
            <p className="vc-kicker text-vc-bg/55">Circuitos</p>
            <ul className="mt-4 space-y-3 text-sm text-vc-bg/82">
              {circuitos.map((item) => (
                <li key={item.id}>
                  <AppLink to={item.precioConsultar ? '/#contacto' : `/circuitos/${item.id}`} className="transition-colors duration-300 hover:text-vc-bg">
                    {item.nombre}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="vc-kicker text-vc-bg/55">Agencia</p>
            <ul className="mt-4 space-y-3 text-sm text-vc-bg/82">
              <li><AppLink to="/#nosotros">Quiénes somos</AppLink></li>
              <li><AppLink to="/#proceso">Cómo funciona</AppLink></li>
              <li><AppLink to="/#testimonios">Testimonios</AppLink></li>
              <li><AppLink to="/#contacto">Preguntas frecuentes</AppLink></li>
            </ul>
          </div>

          <div>
            <p className="vc-kicker text-vc-bg/55">Contacto</p>
            <ul className="mt-4 space-y-3 text-sm text-vc-bg/82">
              <li className="inline-flex items-center gap-3">
                <MapPin className="h-4 w-4 text-vc-verde-light" />
                <span>{content.brand.location}</span>
              </li>
              <li className="inline-flex items-center gap-3">
                <Mail className="h-4 w-4 text-vc-verde-light" />
                <span>{content.brand.email}</span>
              </li>
              <li className="inline-flex items-center gap-3">
                <Phone className="h-4 w-4 text-vc-verde-light" />
                <span>{content.brand.phone}</span>
              </li>
              <li className="inline-flex items-center gap-3">
                <Instagram className="h-4 w-4 text-vc-verde-light" />
                <span>Instagram · WhatsApp</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-vc-ink-soft lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p>{content.footer.copyright}</p>
            <p>{content.footer.credit}</p>
          </div>
          <p>{content.brand.synttekLine}</p>
        </div>
      </div>
    </footer>
  )
}
