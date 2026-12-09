import { experience } from '../data'
import { Reveal, Section, SectionHead, Tag } from './ui'

export const Experience = () => (
  <Section id="work">
    <SectionHead index="02" label="experience" title={<>Where I've <em>worked</em>.</>}>
      Real clients, real databases, and lately a lot of reviewing code written by AI.
    </SectionHead>

    <ol className="border-t border-line">
      {experience.map((job, i) => (
        <Reveal key={job.role + job.company} delay={i * 0.05}>
          <li className="group grid gap-4 border-b border-line py-8 transition-colors hover:bg-paper-2/60 md:grid-cols-12 md:gap-6 md:px-4">
            <div className="font-mono text-xs text-mute md:col-span-3 md:pt-2">
              {job.start} → {job.end}
              {job.current && (
                <span className="ml-2 rounded-full bg-moss/15 px-2 py-0.5 text-moss">now</span>
              )}
            </div>
            <div className="md:col-span-9">
              <h3 className="font-serif text-3xl leading-tight md:text-4xl">
                {job.role}
                <span className="text-mute"> · </span>
                <span className="italic text-ink-2">{job.company}</span>
              </h3>
              <div className="mt-1 font-mono text-xs uppercase tracking-wider text-mute">{job.place}</div>
              <ul className="mt-4 space-y-2 text-ink-2">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-3 shrink-0 bg-signal" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>
          </li>
        </Reveal>
      ))}
    </ol>
  </Section>
)
