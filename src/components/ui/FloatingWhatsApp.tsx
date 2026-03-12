import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { MessageCircle } from 'lucide-react'
import { useRef } from 'react'

import { cn } from '@/lib/cn'

type FloatingWhatsAppProps = {
  href: string
  hidden?: boolean
}

export function FloatingWhatsApp({ href, hidden = false }: FloatingWhatsAppProps) {
  const buttonRef = useRef<HTMLAnchorElement | null>(null)

  useGSAP(
    () => {
      if (!buttonRef.current) return

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(buttonRef.current, { opacity: hidden ? 0 : 1, scale: 1 })
        return
      }

      if (hidden) {
        gsap.to(buttonRef.current, {
          opacity: 0,
          scale: 0.92,
          duration: 0.25,
          ease: 'power2.out',
        })
        return
      }

      gsap.fromTo(
        buttonRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5, delay: 2, ease: 'back.out(1.5)' },
      )
    },
    { scope: buttonRef, dependencies: [hidden] },
  )

  return (
    <a
      ref={buttonRef}
      data-whatsapp-btn
      href={href}
      aria-label="Consultá por WhatsApp"
      target="_blank"
      rel="noreferrer"
      className={cn(
        'group fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-vc-verde text-vc-bg shadow-float transition-transform duration-300 hover:scale-[1.03] focus-visible:scale-[1.03]',
        hidden && 'pointer-events-none',
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-vc-verde-light/80"
        style={{ animation: 'vc-pulse-ring 1.9s ease-out infinite' }}
      />
      <span className="pointer-events-none absolute right-[calc(100%+0.75rem)] hidden whitespace-nowrap rounded-full border border-vc-border/70 bg-vc-bg px-3 py-2 text-xs font-medium tracking-[0.08em] text-vc-ink shadow-editorial group-hover:block lg:block lg:opacity-0 lg:transition lg:duration-300 lg:group-hover:opacity-100">
        Consultá por WhatsApp
      </span>
      <MessageCircle className="relative z-10 h-6 w-6" strokeWidth={1.9} />
    </a>
  )
}
