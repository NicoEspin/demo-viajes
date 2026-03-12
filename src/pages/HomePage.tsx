import { Helmet } from 'react-helmet-async'

import { ContactoSection } from '@/components/sections/ContactoSection'
import { CircuitosSection } from '@/components/sections/CircuitosSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { ManifiestoSection } from '@/components/sections/ManifiestoSection'
import { ProcesoSection } from '@/components/sections/ProcesoSection'
import { TestimoniosSection } from '@/components/sections/TestimoniosSection'
import { content } from '@/data/content'

export function HomePage() {
  return (
    <>
      <Helmet>
        <title>{content.seo.home.title}</title>
        <meta name="description" content={content.seo.home.description} />
        <meta property="og:title" content={content.seo.home.title} />
        <meta property="og:description" content={content.seo.home.description} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={content.seo.siteUrl} />
      </Helmet>

      <main>
        <HeroSection />
        <ManifiestoSection />
        <CircuitosSection />
        <ProcesoSection />
        <TestimoniosSection />
        <ContactoSection />
      </main>
    </>
  )
}
