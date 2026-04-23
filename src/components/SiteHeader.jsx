function SiteHeader({ name, role, links, activeHref }) {
  return (
    <header className="site-header">
      <div className="site-header-inner" data-reveal="fade-down">
        <a className="brand" href="#home">
          <span className="brand-mark">LT</span>
          <span className="brand-copy">
            <em>Portfolio</em>
            <strong>{name}</strong>
            <span>{role}</span>
          </span>
        </a>

        <div className="site-header-actions">
          <nav className="site-nav" aria-label="Primary">
            {links.map((link) => (
              <a
                className={activeHref === link.href ? 'is-active' : ''}
                key={link.href}
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a className="site-nav-cta" href="#contact">
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </header>
  )
}

export default SiteHeader
