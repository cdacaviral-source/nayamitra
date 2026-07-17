import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

export default function Header() {
  const { lang, toggleLang, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#categories', label: t.nav.categories },
    { href: '#assistant', label: t.nav.assistant },
    { href: '#faq', label: t.nav.faq },
    { href: '#helplines', label: t.nav.helplines },
  ]

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="brand">
          <span className="brand-mark" aria-hidden="true">⚖️</span>
          <span className="brand-text">
            <span className="brand-name">{t.brand}</span>
            <span className="brand-tag">{t.tagline}</span>
          </span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'open' : ''}`} aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            className="lang-toggle"
            onClick={toggleLang}
            aria-label="Toggle language"
            title={lang === 'en' ? 'हिंदी में देखें' : 'View in English'}
          >
            <span className={lang === 'en' ? 'active' : ''}>EN</span>
            <span className="divider">/</span>
            <span className={lang === 'hi' ? 'active' : ''}>हि</span>
          </button>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
