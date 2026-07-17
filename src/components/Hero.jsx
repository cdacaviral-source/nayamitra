import { useLanguage } from '../context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <span className="badge">{t.hero.disclaimerBadge}</span>
        <h1>{t.hero.title}</h1>
        <p>{t.hero.subtitle}</p>
        <div className="hero-cta">
          <a href="#assistant" className="btn btn-primary">
            {t.hero.ctaPrimary}
          </a>
          <a href="#categories" className="btn btn-secondary">
            {t.hero.ctaSecondary}
          </a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <svg viewBox="0 0 320 320" width="100%" height="100%">
          <circle cx="160" cy="160" r="150" fill="var(--color-accent-soft)" />
          <g transform="translate(60,60)">
            <rect x="90" y="10" width="10" height="150" rx="4" fill="var(--color-primary)" />
            <rect x="20" y="150" width="150" height="12" rx="4" fill="var(--color-primary)" />
            <path d="M20 40 L60 40 L40 90 Z" fill="none" stroke="var(--color-primary)" strokeWidth="6" strokeLinejoin="round" />
            <line x1="40" y1="40" x2="40" y2="90" stroke="var(--color-primary)" strokeWidth="6" />
            <line x1="20" y1="40" x2="60" y2="40" stroke="var(--color-primary)" strokeWidth="6" />
            <circle cx="20" cy="40" r="16" fill="none" stroke="var(--color-primary)" strokeWidth="6" />
            <circle cx="60" cy="40" r="16" fill="none" stroke="var(--color-primary)" strokeWidth="6" />
            <path d="M140 40 L180 40 L160 90 Z" fill="none" stroke="var(--color-primary)" strokeWidth="6" strokeLinejoin="round" />
            <line x1="160" y1="40" x2="160" y2="90" stroke="var(--color-primary)" strokeWidth="6" />
            <line x1="140" y1="40" x2="180" y2="40" stroke="var(--color-primary)" strokeWidth="6" />
            <circle cx="140" cy="40" r="16" fill="none" stroke="var(--color-primary)" strokeWidth="6" />
            <circle cx="180" cy="40" r="16" fill="none" stroke="var(--color-primary)" strokeWidth="6" />
            <circle cx="100" cy="15" r="10" fill="var(--color-primary)" />
          </g>
        </svg>
      </div>
    </section>
  )
}
