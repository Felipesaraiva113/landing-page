import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CalendarIcon, ClockIcon, SparkIcon, VideoIcon } from '@/components/ui/icons'
import { curriculum } from '@/data/curriculum'
import { scrollToId } from '@/lib/scroll'

export const Curriculum = () => {
  return (
    <Section id="aulas" className="border-t border-white/10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHeading
              eyebrow="Cronograma"
              eyebrowIcon={<SparkIcon className="h-4 w-4" />}
              title="O que você vai aprender em 10 aulas"
              subtitle="Da lógica de programação às primeiras automações, em um passo por vez."
            />

            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-3">
                <ClockIcon className="h-4 w-4 shrink-0 text-gold-400" />
                Início em {curriculum.startLabel}
              </li>
              <li className="flex items-center gap-3">
                <CalendarIcon className="h-4 w-4 shrink-0 text-gold-400" />
                {curriculum.schedule} · 2 aulas por semana
              </li>
              <li className="flex items-center gap-3">
                <VideoIcon className="h-4 w-4 shrink-0 text-gold-400" />
                {curriculum.lessonCount} aulas ao vivo e gravadas
              </li>
            </ul>

            <Button variant="secondary" className="mt-8" onClick={() => scrollToId('lead-form')}>
              Quero garantir vaga
            </Button>
          </div>

          <ol className="relative border-l border-white/10 pl-8">
            {curriculum.lessons.map((lesson, index) => {
              const previous = curriculum.lessons[index - 1]
              const showModule = index === 0 || previous.module !== lesson.module

              return (
                <li key={lesson.id} className="relative pb-10 last:pb-0">
                  {showModule && (
                    <p className="mb-4 flex items-center gap-3 text-xs font-medium text-slate-500">
                      <span className="h-px w-6 bg-gold-400/40" />
                      {lesson.module}
                    </p>
                  )}

                  <div className="relative">
                    <span className="absolute -left-[3.25rem] top-0 flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/30 bg-navy-950 font-display text-sm font-semibold text-gold-300">
                      {lesson.number}
                    </span>

                    <time
                      dateTime={lesson.date}
                      className="text-xs font-medium text-gold-300"
                    >
                      <span aria-hidden="true">
                        {lesson.dateLabel} · {lesson.weekday}
                      </span>
                      <span className="sr-only">{lesson.longDate}</span>
                    </time>

                    <h3 className="mt-2 font-display text-lg font-semibold text-white">
                      {lesson.title}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-slate-400">
                      {lesson.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </Container>
    </Section>
  )
}
