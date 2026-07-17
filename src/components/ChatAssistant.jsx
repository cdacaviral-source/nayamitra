import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { chatKeywordMap, faqData } from '../data/legalData'

function findAnswer(rawInput, lang, t) {
  const input = rawInput.toLowerCase()

  // Find the category whose keywords best match the input
  let matchedCategory = null
  let bestScore = 0
  for (const entry of chatKeywordMap) {
    const score = entry.keywords.filter((kw) => input.includes(kw.toLowerCase())).length
    if (score > bestScore) {
      bestScore = score
      matchedCategory = entry.category
    }
  }

  if (!matchedCategory) {
    return { text: t.assistant.fallback, category: null }
  }

  const categoryFaqs = faqData[lang][matchedCategory] || []

  // Try to find the FAQ whose question shares the most words with the input
  const inputWords = new Set(input.split(/\s+/).filter((w) => w.length > 2))
  let bestFaq = categoryFaqs[0]
  let bestOverlap = -1
  for (const faq of categoryFaqs) {
    const qWords = faq.q.toLowerCase().split(/\s+/)
    const overlap = qWords.filter((w) => inputWords.has(w)).length
    if (overlap > bestOverlap) {
      bestOverlap = overlap
      bestFaq = faq
    }
  }

  return { text: bestFaq ? bestFaq.a : t.assistant.fallback, category: matchedCategory }
}

export default function ChatAssistant({ onCategoryDetected }) {
  const { lang, t } = useLanguage()
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    setMessages([{ role: 'bot', text: t.assistant.greeting }])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const quickPrompts =
    lang === 'en'
      ? ['How do I file an FIR?', 'How do I file a consumer complaint?', 'What is the women helpline number?']
      : ['एफआईआर कैसे दर्ज करें?', 'उपभोक्ता शिकायत कैसे दर्ज करें?', 'महिला हेल्पलाइन नंबर क्या है?']

  const sendMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const { text: answer, category } = findAnswer(trimmed, lang, t)
      setMessages((prev) => [...prev, { role: 'bot', text: answer }])
      setIsTyping(false)
      if (category) onCategoryDetected?.(category)
    }, 500)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  const clearChat = () => {
    setMessages([{ role: 'bot', text: t.assistant.greeting }])
  }

  return (
    <section id="assistant" className="section">
      <div className="section-head">
        <h2>{t.assistant.heading}</h2>
        <p>{t.assistant.subheading}</p>
      </div>

      <div className="chat-widget">
        <div className="chat-log" ref={scrollRef}>
          {messages.map((m, idx) => (
            <div key={idx} className={`chat-bubble-row ${m.role}`}>
              <span className="chat-label">{m.role === 'user' ? t.assistant.you : t.assistant.bot}</span>
              <div className="chat-bubble">{m.text}</div>
            </div>
          ))}
          {isTyping && (
            <div className="chat-bubble-row bot">
              <span className="chat-label">{t.assistant.bot}</span>
              <div className="chat-bubble typing">{t.assistant.typing}</div>
            </div>
          )}
        </div>

        <div className="quick-prompts">
          <span>{t.assistant.quickPrompts}</span>
          <div className="quick-prompt-list">
            {quickPrompts.map((p) => (
              <button key={p} className="quick-prompt" onClick={() => sendMessage(p)}>
                {p}
              </button>
            ))}
          </div>
        </div>

        <form className="chat-input-row" onSubmit={handleSubmit}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.assistant.placeholder}
            aria-label={t.assistant.placeholder}
          />
          <button type="submit" className="btn btn-primary">
            {t.assistant.send}
          </button>
          <button type="button" className="btn btn-ghost" onClick={clearChat}>
            {t.assistant.clear}
          </button>
        </form>
      </div>
    </section>
  )
}
