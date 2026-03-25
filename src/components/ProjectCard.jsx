import { useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'

function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = project.image && !imageFailed

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/70 bg-white/74 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-float">
      <div className="relative overflow-hidden p-5">
        <div className="rounded-[1.6rem] bg-[linear-gradient(135deg,rgba(255,245,248,1),rgba(242,205,221,0.85),rgba(255,255,255,0.95))] p-6">
          {showImage ? (
            <div className="overflow-hidden rounded-[1.4rem] border border-white/80 bg-white shadow-glass">
              <div className="flex items-center gap-2 border-b border-blush-100/80 bg-white/90 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-blush-300" />
                <span className="h-3 w-3 rounded-full bg-blush-200" />
                <span className="h-3 w-3 rounded-full bg-white ring-1 ring-blush-100" />
              </div>
              <img
                src={project.image}
                alt={`${project.title} landing page preview`}
                className="h-56 w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                onError={() => setImageFailed(true)}
              />
            </div>
          ) : (
            <div className="rounded-[1.4rem] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(252,233,241,0.72))] p-4 shadow-glass">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-blush-300" />
                <span className="h-3 w-3 rounded-full bg-blush-200" />
                <span className="h-3 w-3 rounded-full bg-white" />
              </div>
              <div className="space-y-3">
                <div className="flex h-28 items-end rounded-[1.2rem] bg-[linear-gradient(135deg,rgba(223,109,153,0.16),rgba(255,255,255,0.9))] p-4">
                  <div>
                    <p className="text-sm font-bold text-cocoa">{project.title}</p>
                    <p className="mt-1 text-xs font-medium text-cocoa/70">{project.category}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-4 rounded-full bg-white/80" />
                  <div className="h-4 rounded-full bg-blush-100" />
                </div>
                <div className="h-4 w-3/4 rounded-full bg-white/80" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-cocoa">{project.title}</h3>
          <span className="rounded-full bg-blush-100 px-3 py-1 text-xs font-semibold text-blush-700">{project.category}</span>
        </div>

        <p className="mt-4 text-sm leading-7 text-cocoa/70">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-blush-100 bg-blush-50/80 px-3 py-2 text-xs font-medium text-cocoa/75"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={project.liveUrl}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-cocoa px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-blush-700"
          >
            Live Preview
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={project.githubUrl}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-blush-100 bg-white px-5 py-3 text-sm font-semibold text-cocoa transition duration-300 hover:border-blush-300 hover:text-blush-700"
          >
            GitHub
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
