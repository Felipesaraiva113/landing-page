import { cn } from '@/lib/utils'

export const Button = ({
  variant = 'primary',
  size = 'md',
  type = 'button',
  children,
  className = '',
  ...props
}) => {
  const variants = {
    primary: 'bg-gold-400 text-navy-950 hover:bg-gold-300',
    secondary: 'border border-white/20 text-white hover:border-gold-400/60 hover:text-gold-300',
    outline: 'border border-gold-400/40 text-gold-300 hover:border-gold-300 hover:bg-gold-400/10',
    ghost: 'text-slate-300 hover:text-white',
    'gold-primary': 'bg-gold-400 text-navy-950 hover:bg-gold-300',
    'outline-gold': 'border border-gold-400/40 text-gold-300 hover:border-gold-300 hover:bg-gold-400/10',
    'navy-on-gold': 'bg-navy-950 text-gold-300 hover:bg-navy-900',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  }

  return (
    <button
      type={type}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950',
        'disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
