import { useActiveSection } from './hooks/useActiveSection'
import SiteHeader from './components/SiteHeader'
import {
  contactItems,
  languages,
  navigationLinks,
  profile,
  projectKinds,
  projects,
  quickFacts,
  skillGroups,
  strengths,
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

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to content
      </a>

      <SiteHeader
        activeHref={activeHref}
        email={profile.email}
        links={navigationLinks}
        name={profile.name}
      />

      <main>
        <HeroSection profile={profile} quickFacts={quickFacts} />
        <ProjectsSection projects={projects} kinds={projectKinds} />
        <AboutSection
          profile={profile}
          workingPrinciples={workingPrinciples}
          timeline={timeline}
          languages={languages}
        />
        <SkillsSection skillGroups={skillGroups} strengths={strengths} />
        <ContactSection profile={profile} contactItems={contactItems} />
      </main>
    </>
  )
}

export default App
