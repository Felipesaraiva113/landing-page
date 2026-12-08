import { useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PlusIcon } from '@/components/ui/icons'
import { faq } from '@/data/faq'
import { cn } from '@/lib/utils'

export const Faq = () => {
  const [openId, setOpenId] = useState(null)

  return (
    <Section id="faq" className="border-t border-white/10">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="Dúvidas frequentes"
          eyebrowIcon={<PlusIcon className="h-4 w-4" />}
          title="Perguntas frequentes"
          align="center"
        />

        <div className="space-y-3">
          {faq.map((item) => {
            const open = openId === item.id
            return (
              <div
                key={item.id}
                className={cn(
                  'overflow-hidden rounded-xl border bg-navy-900/60 transition-colors duration-200',
                  open ? 'border-gold-400/40' : 'border-white/10 hover:border-gold-400/30',
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : item.id)}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-400"
                >
                  <span className="font-medium text-white">{item.question}</span>
                  <span
                    className={cn(
                      'shrink-0 text-gold-400 transition-transform duration-200',
                      open && 'rotate-45',
                    )}
                  >
                    <PlusIcon className="h-5 w-5" />
                  </span>
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  className={cn(
                    'grid transition-all duration-300',
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-300">{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
