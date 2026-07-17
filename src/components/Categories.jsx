import { useLanguage } from '../context/LanguageContext'

export default function Categories({ onSelectCategory }) {
  const { t } = useLanguage()

  return (
    <section id="categories" className="section">
      <div className="section-head">
        <h2>{t.categories.heading}</h2>
        <p>{t.categories.subheading}</p>
      </div>
      <div className="category-grid">
        {t.categories.items.map((cat) => (
          <button
            key={cat.id}
            className="category-card"
            onClick={() => onSelectCategory(cat.id)}
          >
            <span className="category-icon" aria-hidden="true">{cat.icon}</span>
            <span className="category-title">{cat.title}</span>
            <span className="category-desc">{cat.desc}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
