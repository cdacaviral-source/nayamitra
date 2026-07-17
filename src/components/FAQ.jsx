import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { faqData } from '../data/legalData'

export default function FAQ({ activeCategory, setActiveCategory }) {
  const { lang, t } = useLanguage()
  const [openIndex, setOpenIndex] = useState(0)
  const sectionRef = useRef(null)

  const categories = t.categories.items

  useEffect(() => {
    setOpenIndex(0)
  }, [activeCategory, lang])

  const questions = faqData[lang][activeCategory] || []

  return (
    <section id="faq" className="section" ref={sectionRef}>
      <div className="section-head">
        <h2>{t.faq.heading}</h2>
        <p>{t.faq.subheading}</p>
      </div>

      <div className="faq-tabs" role="tablist">
        {categories.map((cat) => (
          <button
            key={cat.id}
            role="tab"
            aria-selected={activeCategory === cat.id}
            className={`faq-tab ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span aria-hidden="true">{cat.icon}</span> {cat.title}
          </button>
        ))}
      </div>

      <div className="faq-list">
        {questions.map((item, idx) => (
          <div key={idx} className={`faq-item ${openIndex === idx ? 'open' : ''}`}>
            <button
              className="faq-question"
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              aria-expanded={openIndex === idx}
            >
              <span>{item.q}</span>
              <span className="faq-caret" aria-hidden="true">{openIndex === idx ? '−' : '+'}</span>
            </button>
            {openIndex === idx && <div className="faq-answer">{item.a}</div>}
          </div>
        ))}
      </div>
    </section>
  )
}
