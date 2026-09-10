import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Highlights } from '@/components/sections/Highlights'
import { Features } from '@/components/sections/Features'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Testimonials } from '@/components/sections/Testimonials'
import { Faq } from '@/components/sections/Faq'
import { FinalCTA } from '@/components/sections/FinalCTA'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero id="hero" />
        <Highlights />
        <Features id="beneficios" />
        <HowItWorks />
        <Testimonials id="depoimentos" />
        <Faq />
        <FinalCTA id="checkout" />
      </main>
      <Footer />
    </>
  )
}

export default App