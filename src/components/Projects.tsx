import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { projects, type Category } from '../data'
import { Arrow, Section, SectionHead, Tag, ease } from './ui'

const filters: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'data', label: 'Data & SQL' },
  { id: 'client', label: 'Client work' },
  { id: 'software', label: 'Software' },
]

export const Projects = () => {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const list = projects.filter((p) => filter === 'all' || p.category === filter)

  return (
    <Section id="projects">
      <SectionHead index="03" label="projects" title={<>Things I've <em>built</em>.</>}>
        Data projects from my studies, and websites that real businesses use every day. Everything links to the code.
      </SectionHead>

      <div className="mb-8 flex flex-wrap gap-2" role="tablist">
        {filters.map((f) => {
          const count = f.id === 'all' ? projects.length : projects.filter((p) => p.category === f.id).length
          const active = filter === f.id
          return (
            <button
              key={f.id}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active ? 'text-paper' : 'text-ink-2 hover:text-ink'}`}
            >
              {active && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.4, ease }} />}
              <span className="relative">
                {f.label} <span className="font-mono text-xs opacity-60">{count}</span>
              </span>
            </button>
          )
        })}
      </div>

      <motion.div layout className="grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.article
              layout
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, delay: i * 0.03, ease }}
              className={`group relative flex flex-col rounded-2xl border border-line bg-paper p-6 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[6px_6px_0_var(--ink)] md:p-7 ${
                p.highlight && filter === 'all' ? 'md:first:col-span-2' : ''
              }`}
            >
              <div className="mb-5 flex items-center justify-between font-mono text-xs text-mute">
                <span>
                  <span className={p.category === 'data' ? 'text-signal' : p.category === 'client' ? 'text-moss' : ''}>●</span>{' '}
                  {filters.find((f) => f.id === p.category)?.label} · {p.year}
                </span>
                {p.highlight && <span className="rounded-full border border-signal/40 px-2 py-0.5 text-signal">featured</span>}
              </div>
              <h3 className="font-serif text-3xl leading-tight">{p.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-ink-2">{p.blurb}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
              <div className="mt-6 flex gap-5 border-t border-line pt-4 text-sm">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1.5">
                    Code <Arrow />
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1.5 text-signal">
                    Live site <Arrow />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  )
}
