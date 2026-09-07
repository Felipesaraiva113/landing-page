import { Logo } from '@/components/ui/Logo'

export const Footer = () => {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10 mb-1">
      <div className="max-w-6xl mx-auto px-6 py-8 md:grid md:grid-cols-3 gap-8">
        <div>
          <Logo className="mb-4" />
          <p className="text-slate-400 text-sm " style={{ marginTop: '16px' }}>
            Formação premium de Python para absolutos iniciantes.
          </p>
        </div>
        <div>
          <p>
            <p className="text-slate-400 text-sm font-medium mb-2">CNPJ</p>
            <p className="text-slate-300 text-sm">00.000.000/0001-00</p>
          </p>
          <p style={{marginTop: '16px'}}>
            <p className="text-slate-400 text-sm font-medium mb-2">E-mail</p>
            <p className="text-slate-300 text-sm">suporte@pythonprimeirospassos.com.br</p>
          </p>
          <div className="mt-4 space-y-4">
            <div>
              <a href="#" className="text-slate-400 hover:text-gold-400 transition-colors active:text-cyan-500"
                aria-label="Termos de Uso"
              >Termos de Uso</a>
            </div>
            <div>
              <a href="#" className="text-slate-400 hover:text-gold-400 transition-colors active:text-cyan-500"
                aria-label="Política de Privacidade"
              >Política de Privacidade</a>
            </div>
          </div>
        </div>
        <div>
          <p className="text-slate-400 text-sm font-medium mb-2">Redes Sociais</p>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="inline-block transition hover:scale-110 hover:opacity-80 active:scale-95 active:opacity-60"
              aria-label="YouTube"
            >
              <img src={`${import.meta.env.BASE_URL}Youtube_logo.png`} alt="YouTube" width="20" height="20" />
            </a>
            <a
              href="#"
              className="inline-block transition hover:scale-110 hover:opacity-80 active:scale-95 active:opacity-60"
              aria-label="Instagram"
            >
              <img src={`${import.meta.env.BASE_URL}Instagram_icon.png`} alt="Instagram" width="20" height="20" />
            </a>
            <a
              href="#"
              className="inline-block transition hover:scale-110 hover:opacity-80 active:scale-95 active:opacity-60"
              aria-label="LinkedIn"
            >
              <span
                aria-hidden="true"
                className="block h-5 w-5 bg-[#0073AF] [mask-size:contain] [mask-repeat:no-repeat] [mask-position:center]"
                style={{
                  maskImage: `url(${import.meta.env.BASE_URL}linkedin_logo.png)`,
                  WebkitMaskImage: `url(${import.meta.env.BASE_URL}linkedin_logo.png)`,
                }}
              />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 text-center text-slate-400 text-sm">
        © 2026 Python: Primeiros Passos. Todos os direitos reservados.
      </div>
    </footer>
  )
}