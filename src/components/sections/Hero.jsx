import { LeadForm } from '@/components/forms/LeadForm'
import { content } from '@/data/content'

export const Hero = () => {
  return (
    <section id="hero" className="mx-3">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{content.hero.title}</h1>
          <p className="text-slate-300 text-lg mb-6">{content.hero.subtitle}</p>
          <p className="text-gold-400 uppercase tracking-widest text-sm">{content.hero.bullets}</p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] hover:border-gold-400/60 p-6">
          <img
            src={`${import.meta.env.BASE_URL}1358310.png`}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-gold-300/80 via-gold-400/80 to-gold-500/80" />
          <div className="relative">
            <LeadForm
              submitLabel="GARANTIR MINHA VAGA"
              nameLabel="Nome Completo"
              emailLabel="E-mail profissional"
            />
            <p className="mt-4 flex items-center justify-center gap-2 text-slate-400 text-sm">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              {content.hero.securityNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}