import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import {
  AboutPreview,
  CapabilityStrip,
  ContactBlock,
  ExperienceSnapshot,
  Hero,
  PlaygroundPreview,
  SelectedWork,
} from '@/components/home/HomeSections'
import ScrollThread from '@/components/ui/ScrollThread'

export default function HomePage() {
  return (
    <>
      <SiteHeader overHero />
      <main id="main-content" tabIndex={-1}>
        <ScrollThread />
        <Hero />
        <SelectedWork />
        <CapabilityStrip />
        <ExperienceSnapshot />
        <PlaygroundPreview />
        <AboutPreview />
        <ContactBlock />
      </main>
      <SiteFooter />
    </>
  )
}
