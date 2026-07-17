import { useLanguage } from '../context/LanguageContext'
import { helplineData } from '../data/legalData'

export default function Helplines() {
  const { lang, t } = useLanguage()

  return (
    <section id="helplines" className="section">
      <div className="section-head">
        <h2>{t.helplines.heading}</h2>
        <p>{t.helplines.subheading}</p>
      </div>

      <div className="helpline-grid">
        {helplineData.map((h) => (
          <a key={h.id} className="helpline-card" href={`tel:${h.number}`}>
            <span className="helpline-number">{h.number}</span>
            <span className="helpline-label">{h[lang]}</span>
            <span className="helpline-call">{t.helplines.call} →</span>
          </a>
        ))}
      </div>
    </section>
  )
}
