import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import MoreWork from '@/components/home/MoreWork'
import StatStrip from '@/components/home/StatStrip'
import {
  AboutPreview,
  CapabilityStrip,
  ExperienceSnapshot,
  Hero,
  SelectedWork,
} from '@/components/home/HomeSections'
import ContactPanel from '@/components/ui/ContactPanel'
import HeroSnake from '@/components/ui/HeroSnake'

export default function HomePage() {
  return (
    <>
      <SiteHeader overHero />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <HeroSnake />
        <StatStrip />
        <SelectedWork />
        <MoreWork />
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
