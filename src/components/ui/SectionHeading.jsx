export const SectionHeading = ({ eyebrow, title, subtitle }) => {
  return (
    <div className="mb-8">
      <p className="text-gold-400 uppercase tracking-widest text-sm mb-0"  style={{ marginBottom: '20px', marginTop: '30px' }}>{eyebrow}</p>
      <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
      {subtitle && <p className="text-slate-300">{subtitle}</p>}
    </div>
  )
}