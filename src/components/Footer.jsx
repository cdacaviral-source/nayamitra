import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">⚖️</span>
          <span className="brand-name">{t.brand}</span>
        </div>
        <p className="footer-about">{t.footer.about}</p>
        <div className="footer-disclaimer">
          <strong>{t.footer.disclaimerTitle}:</strong> {t.footer.disclaimer}
        </div>
        <p className="footer-rights">© {new Date().getFullYear()} {t.brand} — {t.footer.rights}</p>
      </div>
    </footer>
  )
}
