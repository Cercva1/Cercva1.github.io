import { motion } from 'motion/react'
import { profile, stats } from '../data'
import { Pipeline } from './Pipeline'
import { ease } from './ui'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
})

export const Hero = () => (
  <section id="top" className="relative mx-auto max-w-6xl px-5 pt-28 md:px-8 md:pt-36">
    <div className="grid items-end gap-10 md:grid-cols-12">
      <div className="md:col-span-8">
        <motion.div {...rise(0)} className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 font-mono text-xs text-ink-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-moss" />
          </span>
          Open to junior data, database and tech support roles · {profile.location}
        </motion.div>

        <h1 className="font-serif text-[clamp(3.4rem,9vw,7.5rem)] leading-[0.88] tracking-tight">
          <motion.span {...rise(0.1)} className="block">
            Giorgi
          </motion.span>
          <motion.span {...rise(0.2)} className="block">
            Tsertsvadze<span className="text-signal">.</span>
          </motion.span>
        </h1>

        <motion.p {...rise(0.35)} className="mt-8 max-w-xl text-xl leading-relaxed text-ink-2 md:text-2xl">
          Friends call me <em className="font-serif text-[1.15em] text-ink">George</em>. I study Software Engineering at Vilnius University and I'm
          working toward <span className="text-ink">data and database engineering</span>. SQL and PostgreSQL every week, and real client websites
          since 2024.
        </motion.p>

        <motion.div {...rise(0.5)} className="mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition hover:bg-signal">
            See my work
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-sm font-medium transition hover:bg-ink hover:text-paper">
            Get in touch
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm text-ink-2 hover:text-ink">
            LinkedIn ↗
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.1, delay: 0.25, ease }}
        className="relative mx-auto w-56 md:col-span-4 md:w-full md:max-w-[300px]"
      >
        <div className="absolute -inset-3 rounded-full border border-dashed border-line" />
        <div className="relative aspect-square overflow-hidden rounded-full bg-paper-2">
          <img
            src={profile.photo}
            alt="Portrait of Giorgi (George) Tsertsvadze"
            className="h-full w-full scale-[1.09] object-cover grayscale-[15%]"
            style={{ clipPath: 'circle(45.6% at 50% 49.4%)' }}
          />
        </div>
        <div className="absolute -bottom-2 -left-4 rotate-[-6deg] rounded-md border border-ink bg-paper px-2.5 py-1 font-mono text-[11px] shadow-[3px_3px_0_var(--ink)]">
          SELECT * FROM me;
        </div>
      </motion.div>
    </div>

    <motion.div {...rise(0.6)} className="mt-20 overflow-x-auto rounded-2xl border border-line bg-paper/70 p-4 backdrop-blur-sm md:p-8">
      <div className="min-w-[620px]">
        <Pipeline />
      </div>
    </motion.div>

    <div className="mt-6 grid grid-cols-2 border-y border-line md:grid-cols-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          {...rise(0.75 + i * 0.08)}
          className={`px-1 py-6 md:px-6 ${i % 2 ? 'border-l border-line pl-5' : ''} ${i === 2 ? 'md:border-l md:pl-6' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''}`}
        >
          <div className="font-serif text-5xl leading-none">{s.value}</div>
          <div className="mt-2 text-sm text-mute">{s.label}</div>
        </motion.div>
      ))}
    </div>
  </section>
)
