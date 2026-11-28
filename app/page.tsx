import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import StatStrip from '@/components/home/StatStrip'
import {
  AboutPreview,
  CapabilityStrip,
  ExperienceSnapshot,
  Hero,
  SelectedWork,
} from '@/components/home/HomeSections'
import ContactPanel from '@/components/ui/ContactPanel'

export default function HomePage() {
  return (
    <>
      <SiteHeader overHero />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <StatStrip />
        <SelectedWork />
        <CapabilityStrip />
        <ExperienceSnapshot />
        {/* [FILL: Playground items — add 4-6 real experiments before re-enabling nav and teaser] */}
        <AboutPreview />
        <ContactPanel />
      </main>
      <SiteFooter />
    </>
  )
}
