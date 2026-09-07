import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Features } from '@/components/sections/Features'
import { Testimonials } from '@/components/sections/Testimonials'
import { FinalCTA } from '@/components/sections/FinalCTA'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero id="hero" />
        <Features id="beneficios" />
        <Testimonials id="depoimentos" />
        <FinalCTA id="checkout" />
      </main>
      <Footer />
    </>
  )
}

export default App