import { motion } from 'framer-motion'
import { Code2, Sparkles, LayoutPanelTop, MousePointer2 } from 'lucide-react'
import heroImage from '../assets/me.jpeg'

const floatingCards = [
  {
    icon: Code2,
    title: 'Frontend Flow',
    text: 'Clean structure, polished motion, responsive systems.',
    className: '-left-10 top-12',
  },
  {
    icon: LayoutPanelTop,
    title: 'Interface Thinking',
    text: 'Beautiful UI that stays practical and user-focused.',
    className: '-right-8 top-[58%]',
  },
  {
    icon: MousePointer2,
    title: 'Smooth Experience',
    text: 'Purposeful interactions with elegant hover states and rhythm.',
    className: '-left-10 top-[42%]',
  },
]

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl xl:max-w-2xl">
      <div className="absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-blush-200/60 blur-3xl sm:h-96 sm:w-96" />
      <div className="absolute -right-8 top-8 h-32 w-32 rounded-full bg-white/70 blur-3xl sm:h-48 sm:w-48" />
      <div className="absolute -left-6 bottom-10 h-36 w-36 rounded-full bg-blush-300/40 blur-3xl sm:h-52 sm:w-52" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="gradient-ring relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/55 p-4 shadow-float backdrop-blur-2xl sm:p-5"
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.55),rgba(247,211,224,0.25),rgba(255,255,255,0.1))]" />
        <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-[linear-gradient(180deg,rgba(255,248,251,0.8),rgba(249,220,232,0.55))]">
          <img
            src={heroImage}
            alt="Blessing Oki Onome smiling in a pink tech-inspired workspace"
            className="h-full min-h-[500px] w-full object-cover object-[72%_center] sm:min-h-[600px] lg:min-h-[640px]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(79,27,47,0.05),rgba(79,27,47,0.02),rgba(79,27,47,0.16))]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(248,222,231,0.78),rgba(248,222,231,0.2)_18%,rgba(248,222,231,0)_42%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_38%,rgba(226,148,181,0.22),rgba(226,148,181,0)_24%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(84,33,57,0.34),rgba(84,33,57,0.08)_36%,rgba(84,33,57,0)_58%)]" />
          <div className="absolute inset-y-0 right-0 w-[46%] bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0))]" />
          <div className="absolute left-6 top-6 hidden rounded-full border border-white/55 bg-white/16 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/90 backdrop-blur-md sm:inline-flex">
            Frontend Developer
          </div>

          <div className="absolute inset-x-4 bottom-4 z-10 rounded-[1.5rem] border border-white/80 bg-white/84 p-4 shadow-glass backdrop-blur-2xl sm:inset-x-6 sm:bottom-6 sm:max-w-[75%]">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-blush-100 p-3 text-blush-700">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-cocoa">Premium frontend experiences</p>
                <p className="mt-1 text-xs font-medium leading-6 text-cocoa/75">
                  Modern UI, responsive layouts, and elegant details that make the whole brand feel elevated.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {floatingCards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 * (index + 1), ease: 'easeOut' }}
          className={`absolute z-20 hidden max-w-[210px] rounded-[1.5rem] border border-white/90 bg-white/92 p-4 shadow-glass backdrop-blur-2xl xl:block ${card.className} ${
            index !== 2 ? 'animate-float' : ''
          }`}
        >
          <div className="mb-3 inline-flex rounded-2xl bg-blush-100 p-3 text-blush-700">
            <card.icon className="h-4 w-4" />
          </div>
          <p className="text-sm font-bold text-cocoa">{card.title}</p>
          <p className="mt-2 text-xs font-medium leading-6 text-cocoa/75">{card.text}</p>
        </motion.div>
      ))}
    </div>
  )
}

export default HeroVisual
