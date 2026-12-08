import { LeadForm } from '@/components/forms/LeadForm'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { ArrowDownIcon, CheckIcon, LockIcon, SparkIcon } from '@/components/ui/icons'
import { content } from '@/data/content'
import { scrollToId } from '@/lib/scroll'

const bullets = content.hero.bullets
  .split('•')
  .map((item) => item.trim())
  .filter(Boolean)

export const Hero = () => {
  return (
    <Section id="hero" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={`${import.meta.env.BASE_URL}1358310.png`}
          alt=""
          className="h-full w-full object-cover object-[65%_center] opacity-60 grayscale brightness-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-transparent to-navy-950" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-gold-300">
              <SparkIcon className="h-4 w-4" />
              {content.subtitle}
            </p>
            <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {content.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {content.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary" size="lg" onClick={() => scrollToId('como-funciona')}>
                Ver como funciona
                <ArrowDownIcon />
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckIcon className="h-4 w-4 text-gold-400" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          <div id="lead-form" className="scroll-mt-24 lg:justify-self-end lg:w-full lg:max-w-md">
            <div className="rounded-2xl border border-white/10 bg-navy-900/80 p-6 shadow-none sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/20 bg-gold-400/10 text-gold-300">
                  <SparkIcon />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-white">Comece agora</p>
                  <p className="text-sm text-slate-400">Garanta sua vaga na formação.</p>
                </div>
              </div>

              <LeadForm
                submitLabel="GARANTIR MINHA VAGA"
                nameLabel="Nome Completo"
                emailLabel="E-mail profissional"
              />

              <p className="mt-2 flex items-center justify-center gap-2 text-xs text-slate-400">
                <LockIcon className="h-4 w-4" />
                {content.hero.securityNote}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
