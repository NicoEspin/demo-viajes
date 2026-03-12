import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { buildWhatsAppUrl, getCircuitoById } from '@/data/circuitos'
import { content } from '@/data/content'
import { prefersReducedMotion } from '@/hooks/useGSAPScrollTrigger'
import {
  consumePendingScrollRequest,
  resetWindowScroll,
  scrollToHashTarget,
} from '@/lib/scroll'
import { CircuitoDetailPage } from '@/pages/CircuitoDetailPage'
import { CircuitosPage } from '@/pages/CircuitosPage'
import { HomePage } from '@/pages/HomePage'

gsap.registerPlugin(useGSAP, ScrollTrigger)
gsap.defaults({ ease: 'power2.out' })

function AppShell() {
  const location = useLocation()
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const previousPathnameRef = useRef(location.pathname)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const currentCircuito = useMemo(() => {
    const match = location.pathname.match(/^\/circuitos\/([^/]+)$/)
    return match ? getCircuitoById(match[1]) : undefined
  }, [location.pathname])

  const transparentAtTop = location.pathname === '/' || Boolean(currentCircuito)
  const navbarMode = location.pathname === '/'
    ? 'home'
    : currentCircuito
      ? 'detail'
      : 'catalog'
  const whatsappHref = currentCircuito
    ? buildWhatsAppUrl(`Hola, me interesa el circuito ${currentCircuito.nombre}`)
    : content.brand.whatsappUrl

  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previous
    }
  }, [])

  useLayoutEffect(() => {
    const previousPathname = previousPathnameRef.current
    const pathnameChanged = previousPathname !== location.pathname
    const pendingScrollRequest = consumePendingScrollRequest()
    const hashToUse = pendingScrollRequest?.type === 'hash' ? pendingScrollRequest.hash : location.hash
    const shouldResetToTop = pendingScrollRequest?.type === 'top'
    const behavior = prefersReducedMotion() || pathnameChanged || Boolean(pendingScrollRequest) ? 'auto' : 'smooth'
    let frame = 0
    let timeout = 0
    let attempts = 0

    previousPathnameRef.current = location.pathname

    const cleanup = () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timeout)
    }

    const scrollToTarget = (hash: string, maxAttempts = 24) => {
      const run = () => {
        attempts += 1

        if (scrollToHashTarget(hash, behavior)) return

        if (attempts >= maxAttempts) return

        frame = window.requestAnimationFrame(run)
      }

      frame = window.requestAnimationFrame(run)
    }

    if (hashToUse) {
      if (pathnameChanged) {
        resetWindowScroll()
      }

      scrollToTarget(hashToUse)

      return cleanup
    }

    if (!pathnameChanged && !shouldResetToTop) {
      return cleanup
    }

    resetWindowScroll()

    frame = window.requestAnimationFrame(() => {
      resetWindowScroll()
    })

    timeout = window.setTimeout(() => {
      resetWindowScroll()
    }, 80)

    return cleanup
  }, [location.pathname, location.hash, location.key])

  useLayoutEffect(() => {
    let frameOne = 0
    let frameTwo = 0

    const refresh = () => {
      frameOne = window.requestAnimationFrame(() => {
        frameTwo = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh()
        })
      })
    }

    refresh()
    window.addEventListener('load', refresh)
    window.addEventListener('resize', refresh)

    return () => {
      window.cancelAnimationFrame(frameOne)
      window.cancelAnimationFrame(frameTwo)
      window.removeEventListener('load', refresh)
      window.removeEventListener('resize', refresh)
    }
  }, [location.pathname])

  useGSAP(
    () => {
      if (!overlayRef.current) return

      if (prefersReducedMotion()) {
        gsap.set(overlayRef.current, { autoAlpha: 0 })
        return
      }

      gsap.fromTo(
        overlayRef.current,
        { autoAlpha: 0.9 },
        { autoAlpha: 0, duration: 0.55, ease: 'power2.out' },
      )
    },
    { scope: overlayRef, dependencies: [location.pathname] },
  )

  return (
    <div className="bg-vc-bg text-vc-ink">
      <ScrollProgress />
      <div ref={overlayRef} className="pointer-events-none fixed inset-0 z-[120] bg-[#120f0d] opacity-0" />
      <Navbar
        key={navbarMode}
        isMenuOpen={isMenuOpen}
        onMenuChange={setIsMenuOpen}
        transparentAtTop={transparentAtTop}
      />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/circuitos" element={<CircuitosPage />} />
        <Route path="/circuitos/:id" element={<CircuitoDetailPage key={location.pathname} />} />
        <Route path="*" element={<CircuitoDetailPage />} />
      </Routes>

      <Footer />
      <FloatingWhatsApp href={whatsappHref} hidden={isMenuOpen} />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
