import { cn } from '@/lib/utils'

export const SectionHeading = ({
  eyebrow,
  eyebrowIcon,
  title,
  subtitle,
  align = 'left',
  className = '',
}) => {
  const centered = align === 'center'

  return (
    <div className={cn('mb-10 md:mb-12', centered && 'text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'flex items-center gap-2 text-sm font-medium text-gold-300',
            centered && 'justify-center',
          )}
        >
          {eyebrowIcon}
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className={cn('mt-4 max-w-2xl text-base leading-relaxed text-slate-400', centered && 'mx-auto')}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
