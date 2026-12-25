import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { HaulixExperience } from './components/HaulixExperience'
import { Products } from './components/Products'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { QuoteModal } from './components/QuoteModal'
import { WhatsAppFab } from './components/WhatsAppFab'

export function App() {
  const [quoteProduct, setQuoteProduct] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-white text-[#141517]">
      <Navbar />
      <main>
        <Hero />
        <HaulixExperience />
        <Products onOpenQuote={(productName) => setQuoteProduct(productName)} />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
      <QuoteModal
        isOpen={quoteProduct !== null}
        initialProduct={quoteProduct ?? 'M Sand'}
        onClose={() => setQuoteProduct(null)}
      />
    </div>
  )
}

export default App
