import { lazy, Suspense, useRef } from 'react'
import SceneBoundary from '../components/SceneBoundary'
import { useInView } from '../hooks/useInView'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const StackScene = lazy(() => import('../components/StackScene'))

function HeroSection({ profile, quickFacts }) {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef)
  const reducedMotion = usePrefersReducedMotion()
  const [firstName, ...rest] = profile.name.split(' ')

  return (
    <section className="hero" id="home" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero-scene" aria-hidden="true">
        <div className="hero-glow" />
        <SceneBoundary>
          <Suspense fallback={null}>
            <StackScene active={inView} still={reducedMotion} />
          </Suspense>
        </SceneBoundary>
      </div>

      <div className="container hero-content">
        <p className="hero-status hero-step" style={{ '--step': 0 }}>
          <span className="status-dot" aria-hidden="true" />
          {profile.availability}
        </p>

        <h1 className="hero-title" id="hero-title">
          <span className="hero-step" style={{ '--step': 1 }}>{firstName}</span>
          <span className="hero-step" style={{ '--step': 2 }}>{rest.join(' ')}</span>
        </h1>

        <p className="hero-lede hero-step" style={{ '--step': 3 }}>
          {profile.headline}
        </p>

        <div className="hero-actions hero-step" style={{ '--step': 4 }}>
          <a className="button button-primary" href="#work">
            See my work
          </a>
          <a className="button button-ghost" href={profile.cvHref} target="_blank" rel="noreferrer">
            Download CV
          </a>
        </div>

        <dl className="hero-facts hero-step" style={{ '--step': 5 }}>
          {quickFacts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          <div>
            <dt>based in</dt>
            <dd>{profile.location.split(',')[0]}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export default HeroSection
