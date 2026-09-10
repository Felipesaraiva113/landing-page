import { useState } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { faq } from '@/data/faq'

export const Faq = () => {
  const [openId, setOpenId] = useState(null)

  return (
    <section id="faq" className="mx-3">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SectionHeading
          eyebrow="Dúvidas frequentes"
          title="Perguntas frequentes"
        />
        <div className="space-y-3">
          {faq.map((item) => {
            const open = openId === item.id
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-gold-400/60"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : item.id)}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-white font-medium"
                >
                  {item.question}
                  <span className={`shrink-0 text-gold-400 transition-transform ${open ? "rotate-90" : ""}`}>
                    ►
                  </span>
                </button>
                {open && (
                  <p
                    id={`faq-panel-${item.id}`}
                    className="px-5 pb-5 text-slate-300 text-sm leading-relaxed"
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}