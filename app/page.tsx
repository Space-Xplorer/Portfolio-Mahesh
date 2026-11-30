import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import StatStrip from '@/components/home/StatStrip'
import {
  AboutPreview,
  ExperienceSnapshot,
  Hero,
  ProjectsShowcase,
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
        <ExperienceSnapshot />
        <ProjectsShowcase />
        <AboutPreview />
        <ContactPanel />
      </main>
      <SiteFooter />
    </>
  )
}
