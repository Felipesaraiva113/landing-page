import { Logo } from '@/components/ui/Logo'
import { Container } from '@/components/ui/Container'
import { content } from '@/data/content'

const socials = [
  { name: 'YouTube', src: 'Youtube_logo.png' },
  { name: 'Instagram', src: 'Instagram_icon.png' },
  { name: 'LinkedIn', src: 'linkedin_logo.png' },
]

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size="sm" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Formação premium de Python para absolutos iniciantes.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-colors hover:border-gold-400/40 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${social.src}`}
                    alt={`Logo ${social.name}`}
                    width="18"
                    height="18"
                    className="h-[18px] w-[18px] object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-slate-300">Institucional</p>
            <p className="mt-4 text-xs text-slate-500">CNPJ</p>
            <p className="mt-1 text-sm text-slate-300">{content.support.cnpj}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-slate-300">Contato</p>
            <p className="mt-4 text-xs text-slate-500">E-mail</p>
            <a
              href={`mailto:${content.support.email}`}
              className="mt-1 inline-block text-sm text-slate-300 transition-colors hover:text-gold-300"
            >
              {content.support.email}
            </a>
          </div>

          <div>
            <p className="text-sm font-medium text-slate-300">Legal</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href="#"
                  aria-label="Termos de Uso"
                  className="text-sm text-slate-400 transition-colors hover:text-gold-300"
                >
                  Termos de Uso
                </a>
              </li>
              <li>
                <a
                  href="#"
                  aria-label="Política de Privacidade"
                  className="text-sm text-slate-400 transition-colors hover:text-gold-300"
                >
                  Política de Privacidade
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          © 2026 Python: Primeiros Passos. Todos os direitos reservados.
        </div>
      </Container>
    </footer>
  )
}
