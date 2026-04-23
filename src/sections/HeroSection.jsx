import profileImage from '../assets/pic.png'

function HeroSection({ profile, metrics, focusAreas }) {
  return (
    <section className="hero-section" id="home">
      <div className="section-container hero-section-inner">
        <div className="hero-copy" data-reveal="fade-up">
          <div className="hero-intro-card hero-glow-card">
            <div className="hero-badge-row">
              <span className="hero-badge">Available for opportunities</span>
              <span className="hero-badge hero-badge-muted">{profile.location}</span>
            </div>

            <p className="hero-kicker">{profile.role}</p>
            <h1>Designing and building digital products with clarity, usability, and strong execution.</h1>
            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-actions">
              <a className="button-link button-primary" href="#contact">
                Let&apos;s Connect
              </a>
              <a
                className="button-link button-secondary"
                href={profile.cvHref}
                target="_blank"
                rel="noreferrer"
              >
                View CV
              </a>
            </div>
          </div>

          <div className="metric-list" data-reveal="fade-up">
            {metrics.map((metric) => (
              <article className="metric-card" data-reveal="fade-up" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="hero-visual" data-reveal="fade-left">
          <article className="portrait-card hero-float">
            <div className="portrait-backdrop" aria-hidden="true" />
            <img
              className="portrait-image"
              src={profileImage}
              alt={`Portrait of ${profile.name}`}
            />
            <div className="portrait-badge">
              <span>{profile.location}</span>
              <strong>{profile.availability}</strong>
            </div>
          </article>

          <div className="hero-focus-panel" data-reveal="fade-up">
            <p className="hero-focus-label">Focus Areas</p>
            <div className="focus-list" aria-label="Focus areas">
              {focusAreas.map((item) => (
                <span className="focus-chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
