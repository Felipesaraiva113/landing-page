import { cn } from '@/lib/utils'

const paddings = {
  none: '',
  sm: 'py-6 md:py-8',
  md: 'py-16 md:py-24',
  lg: 'py-20 md:py-28',
}

export const Section = ({ id, padding = 'md', className = '', children }) => {
  return (
    <section id={id} className={cn('scroll-mt-20', paddings[padding], className)}>
      {children}
    </section>
  )
}
