import { SectionHeading } from '@/components/ui/SectionHeading'
import { howItWorks } from '@/data/how-it-works'

export const HowItWorks = () => {
  return (
    <section id="como-funciona" className="mx-3">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SectionHeading
          eyebrow="Como funciona"
          title="Como funciona a plataforma online"
        />
        <ul className="max-w-3xl mx-auto space-y-4">
          {howItWorks.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-gold-400/60 p-4"
            >
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold-400" />
              <div>
                <h3 className="text-white font-medium">{item.title}</h3>
                <p className="text-slate-300 text-sm">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}