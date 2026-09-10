import { highlights } from '@/data/highlights'

const icons = {
  monitor: (
    <svg className="w-6 h-6 text-gold-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  ),
  clock: (
    <svg className="w-6 h-6 text-gold-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  ),
  award: (
    <svg className="w-6 h-6 text-gold-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="9" r="6" />
      <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
    </svg>
  ),
}

export const Highlights = () => {
  return (
    <section className="mx-3">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
        {highlights.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            {icons[item.icon]}
            <span className="text-white font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}