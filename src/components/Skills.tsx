import { certificates, education, languages, skills } from '../data'
import { Reveal, Section, SectionHead } from './ui'

const groups = ['Data', 'Languages', 'Systems', 'Web']

export const Skills = () => (
  <Section id="skills">
    <SectionHead index="05" label="skills & education" title={<>What I <em>know</em>, and what I'm learning.</>}>
      No progress bars. Tools I use for real work are filled in, tools I'm learning right now are outlined.
    </SectionHead>

    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
      {groups.map((g, i) => (
        <Reveal key={g} delay={i * 0.06} className="bg-paper p-6">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-mute">{g}</div>
          <div className="flex flex-wrap gap-2">
            {skills
              .filter((s) => s.group === g)
              .map((s) => (
                <span
                  key={s.name}
                  className={`rounded-md px-2.5 py-1 text-sm ${
                    s.status === 'using' ? 'bg-ink text-paper' : 'border border-dashed border-mute text-ink-2'
                  }`}
                  title={s.status === 'learning' ? 'Learning now' : 'Using'}
                >
                  {s.name}
                  {s.status === 'learning' && <span className="ml-1 font-mono text-[10px] text-signal">learning</span>}
                </span>
              ))}
          </div>
        </Reveal>
      ))}
    </div>

    <div className="mt-16 grid gap-10 md:grid-cols-12">
      <Reveal className="md:col-span-5">
        <div className="rounded-2xl border border-ink p-7 shadow-[6px_6px_0_var(--ink)]">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-mute">Education</div>
          <h3 className="mt-4 font-serif text-4xl leading-tight">{education.school}</h3>
          <p className="mt-2 text-ink-2">{education.degree}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 font-mono text-xs">
            <div>
              <dt className="text-mute">period</dt>
              <dd className="mt-1">{education.period}</dd>
            </div>
            <div>
              <dt className="text-mute">grade</dt>
              <dd className="mt-1 text-signal">{education.grade}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-mute">languages</dt>
              <dd className="mt-1">{languages.map((l) => `${l.name} (${l.level})`).join(' · ')}</dd>
            </div>
          </dl>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="md:col-span-7">
        <div className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-mute">Certificates</div>
        <ul className="border-t border-line">
          {certificates.map((c) => (
            <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-4">
              <div>
                <div className="text-lg">{c.name}</div>
                <div className="text-sm text-mute">{c.issuer}</div>
              </div>
              <div className="font-mono text-xs text-mute">{c.date}</div>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </Section>
)
