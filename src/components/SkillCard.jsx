function SkillCard({ skill }) {
  return (
    <div className="group rounded-[1.75rem] border border-white/70 bg-white/72 p-6 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-float">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-cocoa">{skill.name}</h3>
        <span className="text-sm font-semibold text-blush-700">{skill.level}%</span>
      </div>
      <p className="mt-3 text-sm leading-7 text-cocoa/68">{skill.description}</p>
      <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-blush-100">
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#df6d99,#a43a64)] transition-all duration-700"
          style={{ width: `${skill.level}%` }}
        />
      </div>
    </div>
  )
}

export default SkillCard
