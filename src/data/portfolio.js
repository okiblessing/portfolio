import {
  Globe,
  LayoutTemplate,
  BriefcaseBusiness,
  Figma,
  RefreshCcw,
  Paintbrush2,
  ScanSearch,
  MessagesSquare,
  BadgeCheck,
  PanelsTopLeft,
  WandSparkles,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react'
import fellowshipPreview from '../assets/fellowship-preview.jpeg'

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/okiblessing', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/okiblessing/', icon: Linkedin },
  { label: 'Email', href: 'mailto:blessingoki94@gmail.com', icon: Mail },
]

export const skills = [
  {
    name: 'React',
    level: 92,
    description: 'Component-driven frontend builds with scalable structure and modern UI patterns.',
  },
  {
    name: 'JavaScript',
    level: 90,
    description: 'Interactive, dynamic client-side experiences with clean application logic.',
  },
  {
    name: 'Tailwind CSS',
    level: 95,
    description: 'Fast, polished styling systems with consistency, flexibility, and strong visual control.',
  },
  {
    name: 'HTML5',
    level: 96,
    description: 'Semantic markup built with structure, accessibility, and maintainability in mind.',
  },
  {
    name: 'CSS3',
    level: 94,
    description: 'Advanced layout, animations, spacing, and refined visual detail across responsive breakpoints.',
  },
  {
    name: 'Responsive Design',
    level: 95,
    description: 'Layouts that adapt beautifully across mobile, tablet, desktop, and large screens.',
  },
  {
    name: 'UI Implementation',
    level: 91,
    description: 'Accurate translation of modern UI concepts and mockups into production-ready interfaces.',
  },
  {
    name: 'Git/GitHub',
    level: 84,
    description: 'Version control workflows for clean collaboration, iteration, and project organization.',
  },
  {
    name: 'API Integration',
    level: 82,
    description: 'Connecting frontend interfaces to data and external services with smooth user flows.',
  },
  {
    name: 'Modern Web Design',
    level: 93,
    description: 'Contemporary visual direction rooted in clarity, elegance, and user-centered decisions.',
  },
]

export const projects = [
  {
    title: 'Lustre Studio',
    category: 'Brand Portfolio',
    description:
      'A refined portfolio website for a creative brand, featuring editorial-inspired layouts, elegant motion, and a visually immersive hero section.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/okiblessing',
  },
  {
    title: 'Bloom Commerce',
    category: 'Landing Page',
    description:
      'A conversion-focused product landing page designed to feel premium, trustworthy, and effortless across all screen sizes.',
    stack: ['JavaScript', 'Responsive Design', 'API Integration'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/okiblessing',
  },
  {
    title: 'All for the Gospel Sake Family',
    category: 'Ministry Website',
    description:
      'A warm, community-centered website created to present the Fellowship clearly online, with thoughtful structure, responsive layouts, and a welcoming experience for visitors.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    liveUrl: 'https://okiblessing.github.io/All-for-the-gospel-sake-family/',
    githubUrl: 'https://github.com/okiblessing/All-for-the-gospel-sake-family',
    image: fellowshipPreview,
  },
]

export const services = [
  {
    title: 'Frontend Website Development',
    description: 'Custom frontend builds that feel modern, responsive, and aligned with your brand identity.',
    icon: Globe,
  },
  {
    title: 'Responsive Landing Pages',
    description: 'High-converting landing pages designed to look polished and perform beautifully on every device.',
    icon: LayoutTemplate,
  },
  {
    title: 'Portfolio Websites',
    description: 'Stylish personal or creative portfolio websites that present your work with confidence and clarity.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Business Websites',
    description: 'Professional websites for brands and service businesses that need trust, structure, and strong UX.',
    icon: PanelsTopLeft,
  },
  {
    title: 'UI to Code Conversion',
    description: 'Accurate implementation of Figma or design mockups into responsive, production-ready frontend code.',
    icon: Figma,
  },
  {
    title: 'Website Redesign',
    description: 'Refreshing outdated websites with cleaner visuals, better usability, and a more modern presence.',
    icon: RefreshCcw,
  },
]

export const strengths = [
  {
    title: 'Clean and modern design',
    description: 'Interfaces that feel intentional, polished, and relevant rather than generic or overdesigned.',
    icon: Paintbrush2,
  },
  {
    title: 'Responsive layouts',
    description: 'Thoughtful breakpoints and spacing that make the experience feel natural across devices.',
    icon: WandSparkles,
  },
  {
    title: 'User-friendly interfaces',
    description: 'Layouts and interactions that prioritize clarity, ease, and confidence for the end user.',
    icon: ScanSearch,
  },
  {
    title: 'Attention to detail',
    description: 'Careful alignment, motion, hierarchy, and visual rhythm that lift the final product.',
    icon: BadgeCheck,
  },
  {
    title: 'Professional communication',
    description: 'A calm, reliable collaboration style that keeps projects moving clearly and smoothly.',
    icon: MessagesSquare,
  },
]
