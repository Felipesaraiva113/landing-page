import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { ArrowRightIcon } from '@/components/ui/icons'
import { scrollToId } from '@/lib/scroll'

export const FinalCTA = () => {
  return (
    <Section id="checkout" padding="lg" className="relative overflow-hidden border-t border-white/10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={`${import.meta.env.BASE_URL}1358310.png`}
          alt=""
          className="h-full w-full object-cover opacity-55 grayscale brightness-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/70 to-navy-950" />
      </div>

      <Container className="relative text-center">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-gold-400/30 bg-navy-900/60 p-4">
          <img
            src={`${import.meta.env.BASE_URL}Python-logo-notext.svg.webp`}
            alt="Símbolo do Python"
            width="40"
            height="40"
            className="h-10 w-10 object-contain"
          />
        </div>

        <h2 className="mx-auto max-w-3xl text-balance font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          Quero começar agora e dar meus primeiros passos em Python.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
          Acesso por 1 ano, direto ao ponto, sem enrolação.
        </p>

        <div className="mt-8 flex justify-center">
          <Button size="lg" onClick={() => scrollToId('lead-form')}>
            INSCREVA-SE AGORA
            <ArrowRightIcon />
          </Button>
        </div>

        <p className="mt-6 text-sm text-slate-400">
          Garantia incondicional de 7 dias • Sem mensalidade • Acesso imediato
        </p>
      </Container>
    </Section>
  )
}
