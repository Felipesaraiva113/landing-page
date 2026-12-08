import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Highlights } from '@/components/sections/Highlights'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Curriculum } from '@/components/sections/Curriculum'
import { Features } from '@/components/sections/Features'
import { Testimonials } from '@/components/sections/Testimonials'
import { Faq } from '@/components/sections/Faq'
import { FinalCTA } from '@/components/sections/FinalCTA'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <HowItWorks />
        <Curriculum />
        <Features />
        <Testimonials />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

export default App
