import { useActiveSection } from './hooks/useActiveSection'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'
import SiteHeader from './components/SiteHeader'
import {
  achievements,
  contactItems,
  focusAreas,
  metrics,
  navigationLinks,
  profile,
  projects,
  skillGroups,
  timeline,
  workingPrinciples,
} from './data/portfolio'
import AboutSection from './sections/AboutSection'
import ContactSection from './sections/ContactSection'
import HeroSection from './sections/HeroSection'
import ProjectsSection from './sections/ProjectsSection'
import SkillsSection from './sections/SkillsSection'
import './App.css'

function App() {
  const activeHref = useActiveSection(navigationLinks)

  useRevealOnScroll()

  return (
    <div className="app-shell">
      <div className="background-orb background-orb-left" aria-hidden="true" />
      <div className="background-orb background-orb-right" aria-hidden="true" />

      <SiteHeader
        activeHref={activeHref}
        name={profile.name}
        role={profile.role}
        links={navigationLinks}
      />

      <main className="page-layout">
        <HeroSection
          profile={profile}
          metrics={metrics}
          focusAreas={focusAreas}
        />
        <AboutSection
          profile={profile}
          contactItems={contactItems}
          workingPrinciples={workingPrinciples}
        />
        <ProjectsSection projects={projects} />
        <SkillsSection
          skillGroups={skillGroups}
          timeline={timeline}
          achievements={achievements}
        />
        <ContactSection profile={profile} contactItems={contactItems} />
      </main>
    </div>
  )
}

export default App
