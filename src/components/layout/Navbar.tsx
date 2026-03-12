import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { AppLink } from '@/components/ui/AppLink'
import { content } from '@/data/content'
import { useNavbarScroll } from '@/hooks/useNavbarScroll'
import { cn } from '@/lib/cn'

type NavbarProps = {
  isMenuOpen: boolean
  onMenuChange: (open: boolean) => void
  transparentAtTop?: boolean
}

function CompassWordmark() {
  return (
    <div className="inline-flex items-center gap-3">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/30">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M14.8 9.2 13 13l-3.8 1.8L11 11z" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className="font-display text-[1.35rem] font-medium tracking-[-0.02em]">Viajes Córdoba</span>
    </div>
  )
}

export function Navbar({ isMenuOpen, onMenuChange, transparentAtTop = true }: NavbarProps) {
  const navRef = useRef<HTMLElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const scrolled = useNavbarScroll(navRef, isMenuOpen, transparentAtTop)
  const forceSolidAtTop = !transparentAtTop

  useEffect(() => {
    const previous = document.body.style.overflow
    if (isMenuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = previous || ''

    return () => {
      document.body.style.overflow = previous
    }
  }, [isMenuOpen])

  useEffect(() => {
    if (!isMenuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onMenuChange(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen, onMenuChange])

  useGSAP(
    () => {
      if (!menuRef.current) return

      const menuItems = menuRef.current.querySelectorAll<HTMLElement>('[data-menu-item]')

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        gsap.set(menuRef.current, { autoAlpha: isMenuOpen ? 1 : 0 })
        gsap.set(menuItems, { opacity: 1, y: 0 })
        return
      }

      if (isMenuOpen) {
        gsap.to(menuRef.current, {
          autoAlpha: 1,
          duration: 0.3,
          ease: 'power2.out',
        })

        gsap.fromTo(
          menuItems,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.6,
            ease: 'power3.out',
          },
        )
      } else {
        gsap.to(menuRef.current, {
          autoAlpha: 0,
          duration: 0.25,
          ease: 'power2.inOut',
        })
      }
    },
    { dependencies: [isMenuOpen], revertOnUpdate: true },
  )

  return (
    <>
      <nav
        ref={navRef}
        data-navbar
        role="navigation"
        aria-label="Navegación principal"
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-300',
          forceSolidAtTop && 'border-vc-border bg-[rgba(247,243,238,0.96)] backdrop-blur-[12px]',
        )}
        style={
          forceSolidAtTop
            ? {
                backgroundColor: 'rgba(247,243,238,0.96)',
                backdropFilter: 'blur(12px)',
                borderBottomColor: '#D8D0C8',
              }
            : undefined
        }
      >
        <div className="vc-container flex h-20 items-center justify-between gap-4">
          <AppLink
            to="/"
            data-nav-tone
            className={cn('transition-colors duration-300', forceSolidAtTop && 'text-vc-ink')}
          >
            <CompassWordmark />
          </AppLink>

          <div className="hidden items-center gap-7 lg:flex">
            {content.nav.links.map((link) => (
              <AppLink
                key={link.href}
                to={link.href}
                data-nav-tone
                className={cn(
                  'vc-link-underline text-sm font-medium tracking-[0.08em] transition-colors duration-300',
                  forceSolidAtTop && 'text-vc-ink',
                )}
              >
                {link.label}
              </AppLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <AppLink
              to="/#contacto"
              data-nav-cta
              className={cn(
                'hidden rounded-full border px-5 py-2.5 text-sm font-medium tracking-[0.08em] transition-all duration-300 lg:inline-flex',
                scrolled || forceSolidAtTop
                  ? 'border-vc-verde bg-vc-verde text-vc-bg'
                  : 'bg-transparent text-vc-bg',
              )}
            >
              {content.nav.cta}
            </AppLink>

            <button
              type="button"
              data-nav-tone
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => onMenuChange(!isMenuOpen)}
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/15 transition-colors duration-300 lg:hidden',
                forceSolidAtTop && 'text-vc-ink',
              )}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      <div
        ref={menuRef}
        className={cn(
          'fixed inset-0 z-40 bg-vc-bg px-6 pb-8 pt-28 opacity-0 lg:hidden',
          isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none',
        )}
      >
        <div className="flex h-full flex-col justify-between">
          <div className="space-y-5">
            {content.nav.links.map((link) => (
              <AppLink
                key={link.href}
                to={link.href}
                data-menu-item
                onClick={() => onMenuChange(false)}
                className="block font-display text-5xl leading-none tracking-[-0.03em] text-vc-ink"
              >
                {link.label}
              </AppLink>
            ))}
          </div>

          <div className="space-y-6">
            <AppLink to="/#contacto" onClick={() => onMenuChange(false)} className="vc-button-primary w-full">
              {content.nav.cta}
            </AppLink>
            <p className="text-sm leading-relaxed text-vc-ink-soft">
              Circuitos con criterio. Sin apuro. Una mirada editorial sobre Córdoba, pensada para
              consultas reales y viajes bien armados.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
