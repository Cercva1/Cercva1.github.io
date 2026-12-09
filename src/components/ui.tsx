import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export const ease = [0.2, 0.7, 0.2, 1] as const

export const Reveal = ({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.7, delay, ease }}
  >
    {children}
  </motion.div>
)

export const SectionHead = ({ index, label, title, children }: { index: string; label: string; title: ReactNode; children?: ReactNode }) => (
  <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
    <div className="font-mono text-xs uppercase tracking-[0.2em] text-mute md:col-span-3 md:pt-4">
      <span className="text-signal">{index}</span> / {label}
    </div>
    <div className="md:col-span-9">
      <h2 className="font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">{title}</h2>
      {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{children}</div>}
    </div>
  </Reveal>
)

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-ink-2">{children}</span>
)

export const Arrow = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
)

export const Section = ({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) => (
  <section id={id} className={`mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32 ${className}`}>
    {children}
  </section>
)
