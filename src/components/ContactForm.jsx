function ContactForm() {
  return (
    <form className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-cocoa/80">Name</span>
          <input
            type="text"
            placeholder="Your full name"
            className="w-full rounded-[1.25rem] border border-blush-100 bg-white px-4 py-4 text-sm text-cocoa outline-none transition duration-300 placeholder:text-cocoa/35 focus:border-blush-300 focus:ring-4 focus:ring-blush-100/70"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-cocoa/80">Email</span>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-[1.25rem] border border-blush-100 bg-white px-4 py-4 text-sm text-cocoa outline-none transition duration-300 placeholder:text-cocoa/35 focus:border-blush-300 focus:ring-4 focus:ring-blush-100/70"
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-cocoa/80">Message</span>
        <textarea
          rows="6"
          placeholder="Tell me a little about your project, goals, and timeline."
          className="w-full resize-none rounded-[1.4rem] border border-blush-100 bg-white px-4 py-4 text-sm text-cocoa outline-none transition duration-300 placeholder:text-cocoa/35 focus:border-blush-300 focus:ring-4 focus:ring-blush-100/70"
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-cocoa px-7 py-4 text-sm font-semibold text-white shadow-soft transition duration-300 hover:-translate-y-1 hover:bg-blush-700"
      >
        Send Message
      </button>
    </form>
  )
}

export default ContactForm
