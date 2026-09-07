import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { Logo } from '@/components/ui/Logo'
import { Button } from '@/components/ui/Button'

export const Header = () => {
  useSmoothScroll('checkout')
  return (
    <header
      className="sticky top-0 z-50 bg-navy-950/90 backdrop-blur border-b border-gold-500/15"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-center md:justify-between">
        <Logo className="mr-auto" />
        <div className="hidden md:flex items-center gap-2">
          <Button variant="outline-gold" size="sm" className="hover:border-gold-300 hover:text-gold-300 active:border-cyan-500 active:text-cyan-500 cursor-pointer">
            Quero começar
          </Button>
        </div>
      </div>
    </header>
  )
}