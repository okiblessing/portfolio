function StrengthCard({ strength }) {
  return (
    <div className="rounded-[1.75rem] border border-white/70 bg-gradient-to-br from-white/85 to-blush-50/75 p-6 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-float">
      <div className="mb-4 inline-flex rounded-2xl bg-cocoa p-3 text-white">
        <strength.icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-semibold text-cocoa">{strength.title}</h3>
      <p className="mt-3 text-sm leading-7 text-cocoa/68">{strength.description}</p>
    </div>
  )
}

export default StrengthCard
