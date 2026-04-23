import SectionTitle from '../components/SectionTitle'

function AboutSection({ profile, contactItems, workingPrinciples }) {
  return (
    <section className="section-band section-band-light" id="about">
      <div className="section-container split-grid about-grid">
        <article className="section-surface content-card" data-reveal="fade-up">
          <SectionTitle
            eyebrow="About"
            title="A portfolio that reflects versatility across different kinds of software work."
            description={profile.tagline}
          />

          <div className="content-stack">
            <p>
              I enjoy working across different parts of product development,
              from interface design and frontend implementation to backend logic
              and mobile experiences. I focus on building solutions that are
              clear, reliable, and useful in real project settings.
            </p>

            <div className="principle-list">
              {workingPrinciples.map((item, index) => (
                <article className="principle-card" data-reveal="fade-up" key={item}>
                  <span className="principle-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </div>
        </article>

        <aside className="section-surface sidebar-card" data-reveal="fade-left">
          <SectionTitle
            eyebrow="Contact"
            title="Direct ways to reach me."
            description="Available for collaboration, internships, freelance work, and long-term growth opportunities."
          />

          <div className="contact-list">
            {contactItems.map((item) => (
              <a
                className="contact-link"
                data-reveal="fade-up"
                href={item.href}
                key={item.label}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
              >
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}

export default AboutSection
