import { cn } from '@/lib/utils'

const markSizes = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
}

const textSizes = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-2xl',
}

export const Logo = ({ size = 'md', showWordmark = true, className = '' }) => {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <img
        src={`${import.meta.env.BASE_URL}Python-logo-notext.svg.webp`}
        alt="Símbolo do Python"
        width="40"
        height="40"
        className={cn('shrink-0 object-contain', markSizes[size])}
      />
      {showWordmark && (
        <span className={cn('font-display font-semibold tracking-tight text-white', textSizes[size])}>
          Python: Primeiros Passos
        </span>
      )}
    </span>
  )
}
