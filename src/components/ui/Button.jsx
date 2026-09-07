import { cn } from '@/lib/utils'

export const Button = ({
  variant = "gold-primary",
  size = "md",
  children,
  className = "",
  ...props
}) => {
  const variants = {
    "gold-primary": "bg-gold-400 text-navy-950 hover:bg-gold-300",
    "outline-gold": "border border-gold-400 text-gold-400 hover:bg-gold-50/10",
    "navy-on-gold": "bg-navy-950 text-gold-400 hover:bg-navy-900",
    ghost: "bg-transparent hover:bg-navy-950/20 text-white",
  }

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  }

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md transition-colors focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2",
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