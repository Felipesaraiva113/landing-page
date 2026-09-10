import { StarRating } from '@/components/ui/StarRating'
import { testimonials } from '@/data/testimonials'
import { SectionHeading } from '@/components/ui/SectionHeading'

export const Testimonials = () => {
  return (
    <section id="depoimentos" className="mx-3" style={{ marginBottom: '10px' }}>
      <SectionHeading
        eyebrow="+ de 500 alunos"
        title="4.9/5 emblemas de satisfação"
        subtitle=""
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 " style={{ marginTop: '10px' }}>
        {testimonials.map((t) => (
          <div
            key={t.nome}
            className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-gold-400/60"
          >
            <StarRating count={5} filled={t.estrelas} />
            <p className="mt-3 text-slate-300 text-sm">{t.texto}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-slate-300">{t.nome} {t.cargo}</span>
              {t.photo ? (
                <img
                  src={t.photo}
                  alt={`Foto de ${t.nome}`}
                  width="32"
                  height="32"
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <span className="text-slate-400 text-xs">{t.initials}</span>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 text-slate-400 text-sm">
        
      </div>
    </section>
  )
}