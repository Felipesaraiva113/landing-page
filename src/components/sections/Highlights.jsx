import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { MonitorIcon, ClockIcon, AwardIcon } from '@/components/ui/icons'
import { highlights } from '@/data/highlights'

const icons = {
  monitor: MonitorIcon,
  clock: ClockIcon,
  award: AwardIcon,
}

export const Highlights = () => {
  return (
    <Section padding="sm" className="border-y border-white/10">
      <Container>
        <ul className="flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center sm:gap-0 sm:divide-x sm:divide-white/10">
          {highlights.map((item) => {
            const Icon = icons[item.icon]
            return (
              <li key={item.id} className="flex items-center justify-center gap-3 px-6 py-2">
                <Icon className="h-5 w-5 text-gold-400" />
                <span className="text-sm font-medium text-slate-200">{item.label}</span>
              </li>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
