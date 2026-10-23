import { useEffect, useState } from 'react'

function ContactSection({ profile, contactItems }) {
  const [copied, setCopied] = useState(false)
  const otherContacts = contactItems.filter((item) => item.label !== 'Email')

  useEffect(() => {
    if (!copied) {
      return undefined
    }

    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <h2 className="contact-title" id="contact-title">
          Have a project or a role in mind? Let&apos;s talk.
        </h2>

        <p className="contact-lede">
          I reply fastest by email or Telegram. I&apos;m open to internships, freelance work,
          and software roles where I can keep learning.
        </p>

        <div className="contact-email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button className="button button-ghost" onClick={copyEmail} type="button">
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <span className="visually-hidden" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </div>

        <ul className="contact-list">
          {otherContacts.map((item) => (
            <li key={item.label}>
              <span>{item.label}</span>
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
              >
                {item.value}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className="container site-footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built with React and Three.js, hosted on Cloudflare</p>
        <a href="#home">Back to top</a>
      </footer>
    </section>
  )
}

export default ContactSection
