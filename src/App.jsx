import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import ChatAssistant from './components/ChatAssistant'
import FAQ from './components/FAQ'
import Helplines from './components/Helplines'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [activeCategory, setActiveCategory] = useState('property')

  const goToFaq = (categoryId) => {
    setActiveCategory(categoryId)
    document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories onSelectCategory={goToFaq} />
        <ChatAssistant onCategoryDetected={setActiveCategory} />
        <FAQ activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        <Helplines />
      </main>
      <Footer />
    </>
  )
}

export default App
