import SectionTitle from '../components/SectionTitle'

function ContactSection({ profile, contactItems }) {
  const primaryContact = contactItems.filter((item) =>
    ['Email', 'Telegram', 'Phone'].includes(item.label),
  )

  return (
    <section className="section-band section-band-cta" id="contact">
      <div className="section-container">
        <div className="contact-section" data-reveal="fade-up">
          <div className="contact-section-copy">
            <SectionTitle
              eyebrow="Contact"
              title="Looking for someone who can contribute across different parts of a product?"
              description="Reach out for internships, freelance collaborations, or software roles where adaptability and strong execution matter."
              inverse
            />
            <div className="hero-actions">
              <a className="button-link button-light" href="mailto:luchvichea43@gmail.com">
                Email Me
              </a>
              <a
                className="button-link button-outline-light"
                href={profile.cvHref}
                target="_blank"
                rel="noreferrer"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="contact-rail" data-reveal="fade-left">
            {primaryContact.map((item) => (
              <a
                className="contact-rail-link"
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
        </div>
      </div>
    </section>
  )
}

export default ContactSection
