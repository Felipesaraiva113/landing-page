import { SectionHeading } from '@/components/ui/SectionHeading'
import { features } from '@/data/features'

export const Features = () => {
  return (
    <section id="beneficios" className="mx-3">
      <SectionHeading
        eyebrow="O que você vai dominar"
        title="Feito para quem parte do absoluto zero"
        subtitle="6 pilares essenciais para o seu crescimento"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-gold-400/60 p-1 group"
          >
            <div className="flex items-center gap-3 mb-3">
              <svg
                className="w-5 h-5 text-gold-400 group-hover:text-gold-300 transition-colors"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2l-1.41 1.41L16.17 11H8v3.83l1.56 1.56L12 21.27l-5.21 2.16L4.97 13 12 3.91l7.08 2.93 1.46-1.46L12 2z" />
              </svg>
            </div>
            <h3 className="text-gold-400 font-medium mb-2">{feature.title}</h3>
            <p className="text-slate-300 text-sm leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}