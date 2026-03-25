function SectionHeading({ eyebrow, title, description, align = 'center', compact = false }) {
  const alignment = align === 'left' ? 'text-left' : 'text-center'
  const width = compact ? 'max-w-2xl' : 'mx-auto max-w-3xl'

  return (
    <div className={`${width} ${alignment} mb-10 sm:mb-14`}>
      <p className="text-sm font-semibold uppercase tracking-[0.32em] text-blush-700">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-tight text-cocoa sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-cocoa/70 sm:text-lg">{description}</p>
    </div>
  )
}

export default SectionHeading
