import { useEffect, useState } from 'react'

function SiteHeader({ name, email, links, activeHref }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled || menuOpen ? ' is-solid' : ''}`}>
      <div className="site-header-inner">
        <a className="brand" href="#home" onClick={closeMenu}>
          <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M11 9 4 16l7 7" />
            <path d="M21 9l7 7-7 7" />
            <path d="M18 7l-4 18" />
          </svg>
          <span>{name}</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          id="site-nav"
          aria-label="Primary"
        >
          {links.map((link) => (
            <a
              aria-current={activeHref === link.href ? 'true' : undefined}
              className={activeHref === link.href ? 'is-active' : ''}
              href={link.href}
              key={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a className="site-nav-cta" href={`mailto:${email}`} onClick={closeMenu}>
            Email me
          </a>
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
