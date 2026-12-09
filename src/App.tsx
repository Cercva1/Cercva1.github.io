import { motion, useScroll, useSpring } from 'motion/react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { QueryConsole } from './components/QueryConsole'
import { Skills } from './components/Skills'
import { profile } from './data'

const Marquee = () => {
  const words = ['SQL', 'PostgreSQL', 'Python', 'Data modeling', 'Bash', 'Linux', 'DuckDB', 'ETL', 'React', 'Supabase', 'Git']
  return (
    <div className="mt-24 overflow-hidden border-y border-line bg-ink py-4 text-paper" aria-hidden>
      <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-10 whitespace-nowrap font-serif text-3xl italic">
        {[...words, ...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w} <span className="text-signal not-italic">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export const App = () => {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-signal" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <QueryConsole />
        <Skills />
        <Contact />
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-8 font-mono text-xs text-mute md:px-8">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, TypeScript, Tailwind and Motion</span>
        <a href="#top" className="link-u hover:text-ink">
          Back to top ↑
        </a>
      </footer>
    </>
  )
}
