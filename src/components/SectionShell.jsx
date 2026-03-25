function SectionShell({ id, className = '', children }) {
  return (
    <section id={id} className={`section-divider px-4 py-16 sm:px-6 sm:py-20 lg:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  )
}

export default SectionShell
