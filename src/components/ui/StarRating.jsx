import { IoStarSharp } from 'react-icons/io5'
import { cn } from '@/lib/utils'

export const StarRating = ({ count = 5, filled = 0 }) => {
  return (
    <span className="flex items-center gap-1" aria-label={`${filled} de ${count} estrelas`}>
      {Array.from({ length: count }, (_, index) => (
        <IoStarSharp
          key={index}
          className={cn('h-4 w-4', index + 1 > filled ? 'text-gold-400/30' : 'text-gold-400')}
          aria-hidden="true"
        />
      ))}
    </span>
  )
}
