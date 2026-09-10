import { Button } from '@/components/ui/Button'

export const FinalCTA = () => {
  const scrollToHero = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="checkout">
      <div className="relative overflow-hidden text-navy-950 py-12 md:py-16">
        <img
          src={`${import.meta.env.BASE_URL}1358310.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-gold-300/80 via-gold-400/80 to-gold-500/80" />
        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">Quero começar agora e dar meus primeiros passos em Python.</h2>
          <p className="text-navy-950 text-lg mb-6">Acesso por 1 ano, direto ao ponto, sem enrolação.</p>
          <Button variant="navy-on-gold" size="lg" onClick={scrollToHero}>
            INSCREVA-SE AGORA
          </Button>
          <p className="mt-6 text-navy-950 text-sm">
            Garantia incondicional de 7 dias • Sem mensalidade • Acesso imediato
          </p>
        </div>
      </div>
    </section>
  )
}