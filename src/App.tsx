import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useState } from 'react'

import { ContactoSection } from '@/components/sections/ContactoSection'
import { CircuitosSection } from '@/components/sections/CircuitosSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { ManifiestoSection } from '@/components/sections/ManifiestoSection'
import { ProcesoSection } from '@/components/sections/ProcesoSection'
import { TestimoniosSection } from '@/components/sections/TestimoniosSection'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { content } from '@/data/content'
import { FloatingWhatsApp } from '@/components/ui/FloatingWhatsApp'
import { ScrollProgress } from '@/components/ui/ScrollProgress'

gsap.registerPlugin(useGSAP, ScrollTrigger)
gsap.defaults({ ease: 'power2.out' })

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useGSAP(() => {
    const refresh = () => ScrollTrigger.refresh()

    refresh()
    window.addEventListener('load', refresh)
    window.addEventListener('resize', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      window.removeEventListener('resize', refresh)
    }
  })

  return (
    <div className="bg-vc-bg text-vc-ink">
      <ScrollProgress />
      <Navbar isMenuOpen={isMenuOpen} onMenuChange={setIsMenuOpen} />
      <main>
        <HeroSection />
        <ManifiestoSection />
        <CircuitosSection />
        <ProcesoSection />
        <TestimoniosSection />
        <ContactoSection />
      </main>
      <Footer />
      <FloatingWhatsApp href={content.brand.whatsappUrl} hidden={isMenuOpen} />
    </div>
  )
}

export default App
