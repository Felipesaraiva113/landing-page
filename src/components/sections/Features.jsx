import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import {
  AwardIcon,
  CheckCircleIcon,
  CodeIcon,
  LifeBuoyIcon,
  SparkIcon,
  TerminalIcon,
} from '@/components/ui/icons'
import { features } from '@/data/features'

const icons = {
  1: SparkIcon,
  2: TerminalIcon,
  3: CheckCircleIcon,
  4: CodeIcon,
  5: LifeBuoyIcon,
  6: AwardIcon,
}

export const Features = () => {
  return (
    <Section id="beneficios" className="border-t border-white/10">
      <Container>
        <SectionHeading
          eyebrow="O que você vai dominar"
          eyebrowIcon={<SparkIcon className="h-4 w-4" />}
          title="Feito para quem parte do absoluto zero"
          subtitle="6 pilares essenciais para o seu crescimento"
        />

        <div className="grid gap-x-12 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = icons[feature.id] ?? SparkIcon

            return (
              <article
                key={feature.id}
                className="group flex gap-4 border-t border-white/10 py-6 md:gap-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-400/20 text-gold-300 transition-colors duration-200 group-hover:border-gold-400/50 group-hover:bg-gold-400/10">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
