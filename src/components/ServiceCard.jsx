function ServiceCard({ service }) {
  return (
    <div className="rounded-[1.9rem] border border-white/70 bg-white/72 p-7 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-float">
      <div className="mb-5 inline-flex rounded-2xl bg-blush-100 p-3 text-blush-700">
        <service.icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-semibold text-cocoa">{service.title}</h3>
      <p className="mt-3 text-sm leading-7 text-cocoa/70">{service.description}</p>
    </div>
  )
}

export default ServiceCard
