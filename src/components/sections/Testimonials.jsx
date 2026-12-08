import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { IoStarSharp } from 'react-icons/io5'
import { StarRating } from '@/components/ui/StarRating'
import { testimonials } from '@/data/testimonials'

export const Testimonials = () => {
  return (
    <Section id="depoimentos" className="border-t border-white/10">
      <Container>
        <SectionHeading
          eyebrow="+ de 500 alunos"
          eyebrowIcon={<IoStarSharp className="h-4 w-4" />}
          title="4.9/5 de satisfação"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.nome}
              className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-900/60 p-6 transition-colors duration-200 hover:border-gold-400/40"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-3 font-display text-6xl leading-none text-gold-400/15"
              >
                &ldquo;
              </span>

              <figcaption className="relative flex items-center gap-3">
                {testimonial.photo ? (
                  <img
                    src={testimonial.photo}
                    alt={`Foto de ${testimonial.nome}`}
                    width="36"
                    height="36"
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/20 bg-gold-400/10 text-xs font-semibold text-gold-300">
                    {testimonial.initials}
                  </span>
                )}
                <div>
                  <p className="text-sm font-medium text-white">{testimonial.nome}</p>
                  <p className="text-xs text-slate-400">{testimonial.cargo}</p>
                </div>
              </figcaption>

              <div className="mt-4">
                <StarRating count={5} filled={testimonial.estrelas} />
              </div>

              <blockquote className="relative mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                &ldquo;{testimonial.texto}&rdquo;
              </blockquote>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  )
}
