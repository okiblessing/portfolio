import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Dribbble, Smartphone, Layers3, Palette, Sparkles } from 'lucide-react'
import Navbar from './components/Navbar'
import SectionHeading from './components/SectionHeading'
import ProjectCard from './components/ProjectCard'
import ServiceCard from './components/ServiceCard'
import SkillCard from './components/SkillCard'
import StrengthCard from './components/StrengthCard'
import ContactForm from './components/ContactForm'
import HeroVisual from './components/HeroVisual'
import SectionShell from './components/SectionShell'
import {
  navLinks,
  projects,
  services,
  skills,
  strengths,
  socialLinks,
} from './data/portfolio'

const aboutHighlights = [
  {
    title: 'Thoughtful UI',
    text: 'I care about interfaces that feel refined, intuitive, and effortless from the very first interaction.',
    icon: Palette,
  },
  {
    title: 'Responsive by default',
    text: 'Every layout is built to feel polished across mobile, tablet, and desktop, not just stretched to fit.',
    icon: Smartphone,
  },
  {
    title: 'Clean implementation',
    text: 'I translate ideas into maintainable, scalable frontend systems with modern tooling and careful structure.',
    icon: Layers3,
  },
]

const contactMethods = [
  {
    label: 'Email',
    value: 'blessingoki94@gmail.com',
    href: 'mailto:blessingoki94@gmail.com',
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/okiblessing',
    href: 'https://www.linkedin.com/in/okiblessing/',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'github.com/okiblessing',
    href: 'https://github.com/okiblessing',
    icon: Github,
  },
]

function App() {
  return (
    <div className="min-h-screen bg-sand text-ink">
      <div className="fixed inset-0 -z-20 bg-[linear-gradient(180deg,#fff8fb_0%,#fdf2f5_32%,#f7f1ee_100%)]" />
      <div className="fixed inset-0 -z-10 bg-mesh opacity-90" />

      <Navbar links={navLinks} />

      <main className="overflow-hidden">
        <SectionShell id="home" className="relative pt-28 sm:pt-32">
          <div className="grid items-center gap-14 xl:grid-cols-[1.02fr_0.98fr] xl:gap-10">
            <div className="mx-auto max-w-2xl text-center xl:mx-0 xl:text-left">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-blush-700 shadow-soft backdrop-blur-xl"
              >
                <Sparkles className="h-4 w-4" />
                Front-End Developer with an eye for elegant digital experiences
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: 'easeOut' }}
                className="max-w-xl font-display text-5xl leading-tight text-cocoa sm:text-6xl lg:text-7xl"
              >
                Blessing Oki Onome
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
                className="mt-4 text-xl font-semibold text-blush-700 sm:text-2xl"
              >
                Front-End Developer
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease: 'easeOut' }}
                className="mt-3 text-lg text-cocoa/80"
              >
                Building beautiful, user-friendly websites
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: 'easeOut' }}
                className="mt-8 max-w-xl text-base leading-8 text-cocoa/70 sm:text-lg"
              >
                I design and build polished frontend experiences that feel modern, responsive, and easy to trust. My
                focus is creating interfaces that look premium, work smoothly, and help brands show up with confidence
                online.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: 'easeOut' }}
                className="mt-10 flex flex-col gap-4 sm:flex-row"
              >
                <motion.a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-full bg-cocoa px-7 py-4 text-sm font-semibold text-white shadow-float transition duration-300 hover:-translate-y-1 hover:bg-blush-700"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View My Work
                </motion.a>
                <motion.a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-blush-200 bg-white/70 px-7 py-4 text-sm font-semibold text-cocoa shadow-glass backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blush-300 hover:bg-white"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Hire Me
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.36, ease: 'easeOut' }}
                className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-cocoa/65 xl:justify-start"
              >
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blush-200 hover:text-blush-700"
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </a>
                ))}
              </motion.div>
            </div>

            <HeroVisual />
          </div>
        </SectionShell>

        <SectionShell id="about">
          <SectionHeading
            eyebrow="About Me"
            title="Design-conscious frontend development with a calm, professional edge."
            description="I build interfaces that balance beauty and usability, combining clean visual systems with responsive implementation and thoughtful UX details."
          />

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[2rem] border border-white/70 bg-white/65 p-8 shadow-glass backdrop-blur-xl sm:p-10">
              <p className="text-base leading-8 text-cocoa/75 sm:text-lg">
                I am a frontend developer who enjoys turning ideas into elegant digital experiences that feel clear,
                modern, and easy to use. My work is grounded in responsive design, careful UI implementation, and a
                strong respect for the user journey from first impression to final interaction.
              </p>
              <p className="mt-5 text-base leading-8 text-cocoa/75 sm:text-lg">
                Whether I am building a landing page, portfolio, or product interface, I pay attention to the details
                that make a website feel polished, trustworthy, and genuinely enjoyable to use.
              </p>
            </div>

            <div className="grid gap-5">
              {aboutHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.75rem] border border-white/70 bg-gradient-to-br from-white/80 to-blush-50/70 p-6 shadow-soft backdrop-blur-xl"
                >
                  <div className="mb-4 inline-flex rounded-2xl bg-blush-100 p-3 text-blush-700">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-cocoa">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-cocoa/70">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionShell>

        <SectionShell id="skills">
          <SectionHeading
            eyebrow="Skills"
            title="A practical, modern frontend toolkit."
            description="The technologies and implementation strengths I use to create responsive, polished interfaces with confidence."
          />

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {skills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </div>
        </SectionShell>

        <SectionShell id="projects">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work designed to convert attention into trust."
            description="Project cards are set up with editable dummy content so you can quickly swap in your real screenshots, links, and case studies later."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </SectionShell>

        <SectionShell id="services">
          <SectionHeading
            eyebrow="Services"
            title="Frontend services tailored for modern brands and professionals."
            description="From polished landing pages to full portfolio builds, I help turn ideas and designs into responsive, high-quality websites."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </SectionShell>

        <SectionShell id="why-work-with-me">
          <SectionHeading
            eyebrow="Why Work With Me"
            title="Reliable design sense, responsive execution, and detail-led delivery."
            description="I bring together visual sensitivity and frontend precision so the final product feels both beautiful and dependable."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {strengths.map((strength) => (
              <StrengthCard key={strength.title} strength={strength} />
            ))}
          </div>
        </SectionShell>

        <SectionShell id="contact" className="pb-16">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-white/70 bg-gradient-to-br from-cocoa to-blush-900 p-8 text-white shadow-float sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-blush-200">Contact</p>
              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Let&apos;s build something polished and memorable.
              </h2>
              <p className="mt-6 max-w-md text-base leading-8 text-white/80">
                If you need a frontend developer for a portfolio, business website, landing page, or UI build, I would
                love to hear about your vision.
              </p>

              <div className="mt-8 space-y-4">
                {contactMethods.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 rounded-[1.35rem] border border-white/15 bg-white/10 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/15"
                  >
                    <span className="rounded-2xl bg-white/15 p-3">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm text-white/60">{item.label}</span>
                      <span className="text-sm font-medium text-white">{item.value}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-glass backdrop-blur-xl sm:p-8">
              <SectionHeading
                eyebrow="Send a Message"
                title="Tell me about your project."
                description="This form is styled and ready for integration with EmailJS, Formspree, your API, or any contact workflow you prefer."
                align="left"
                compact
              />
              <ContactForm />
            </div>
          </div>
        </SectionShell>
      </main>

      <footer className="border-t border-blush-100/80 bg-white/50 backdrop-blur-xl">
        <SectionShell className="py-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-2xl text-cocoa">Blessing Oki Onome</p>
              <p className="mt-1 text-sm text-cocoa/65">Frontend developer crafting beautiful, user-friendly websites.</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                { label: 'GitHub', icon: Github, href: 'https://github.com/okiblessing' },
                { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/okiblessing/' },
                { label: 'Dribbble', icon: Dribbble, href: 'https://dribbble.com' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-4 py-2 text-sm text-cocoa/75 shadow-soft transition duration-300 hover:-translate-y-1 hover:text-blush-700"
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </a>
              ))}
            </div>

            <p className="text-sm text-cocoa/55">© 2026 Blessing Oki Onome. All rights reserved.</p>
          </div>
        </SectionShell>
      </footer>
    </div>
  )
}

export default App
