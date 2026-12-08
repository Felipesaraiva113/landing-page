import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ClockIcon, SparkIcon, UsersIcon, VideoIcon } from '@/components/ui/icons'
import { howItWorks } from '@/data/how-it-works'

const icons = {
  1: VideoIcon,
  2: ClockIcon,
  3: UsersIcon,
}

export const HowItWorks = () => {
  return (
    <Section id="como-funciona">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Como funciona"
              eyebrowIcon={<SparkIcon className="h-4 w-4" />}
              title="Como funciona a plataforma online"
            />

            <ol className="relative space-y-8 border-l border-white/10 pl-8">
              {howItWorks.map((item) => {
                const Icon = icons[item.id]
                return (
                  <li key={item.id} className="relative">
                    <span className="absolute -left-[3.25rem] top-0 flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/30 bg-navy-950 text-gold-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 max-w-md text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-900">
            <div className="relative h-48 sm:h-56">
              <img
                src={`${import.meta.env.BASE_URL}1358310.png`}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover opacity-100 grayscale brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/20 to-navy-950/70" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-5">
                <p className="text-sm font-medium text-white">Plataforma Formação Python</p>
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-navy-950/70 px-3 py-1 text-xs text-gold-300">
                  <span className="h-2 w-2 rounded-full bg-gold-400" />
                  Online
                </span>
              </div>
            </div>

            <ul className="space-y-3 p-5 pt-0 sm:p-6 sm:pt-0">
              {howItWorks.map((item) => {
                const Icon = icons[item.id]
                return (
                  <li
                    key={item.id}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-navy-950/60 p-4 backdrop-blur-sm"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                    <div>
                      <p className="text-sm font-medium text-white">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  )
}
