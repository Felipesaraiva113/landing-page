import { useEffect, useState } from 'react'
import { content } from '@/data/content'
import { Logo } from '@/components/ui/Logo'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { MenuIcon, CloseIcon } from '@/components/ui/icons'
import { scrollToId } from '@/lib/scroll'

export const Header = () => {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const handleNavClick = (event, href) => {
    event.preventDefault()
    setOpen(false)
    scrollToId(href.replace('#', ''))
  }

  const goToForm = () => {
    setOpen(false)
    scrollToId('lead-form')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#hero" onClick={(event) => handleNavClick(event, '#hero')} aria-label="Ir para o início">
          <Logo size="sm" />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
          {content.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => handleNavClick(event, item.href)}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button size="sm" className="hidden sm:inline-flex" onClick={goToForm}>
            Quero começar
          </Button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-200 transition-colors hover:border-gold-400/40 hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-nav" className="border-t border-white/10 bg-navy-950 lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {content.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <Button className="mt-3 w-full" onClick={goToForm}>
              Quero começar
            </Button>
          </Container>
        </div>
      )}
    </header>
  )
}
