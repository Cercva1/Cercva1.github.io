import { languages, profile } from '../data'
import { Reveal, Section, SectionHead } from './ui'

const facts: [string, string][] = [
  ['name', `'${profile.name}'`],
  ['goes_by', `'${profile.nickname}'`],
  ['from', `'Tbilisi, Georgia'`],
  ['based_in', `'${profile.location}'`],
  ['studies', `'BSc Software Engineering, VU'`],
  ['focus', `'data & database engineering'`],
  ['languages', `'${languages.map((l) => l.name).join(', ')}'`],
  ['open_to_work', 'true'],
]

export const About = () => (
  <Section id="about">
    <SectionHead index="01" label="about" title={<>Hi, I'm George.</>} />

    <div className="grid gap-12 md:grid-cols-12">
      <Reveal className="space-y-6 text-lg leading-relaxed text-ink-2 md:col-span-7 md:col-start-4">
        <p>
          I'm a Software Engineering student at <span className="text-ink">Vilnius University</span>, originally from Tbilisi and now living in
          Lithuania. I like data work because it's honest: a query either returns the right rows or it doesn't.
        </p>
        <p>
          My first real taste of it was at <span className="text-ink">Skytel</span>, a Georgian internet and TV provider, where I designed and
          maintained SQL databases for customer and service data and wrote queries to help the team track down service issues.
        </p>
        <p>
          Since 2024 I've also run a small freelance web business. I've built sites for more than ten cafés, restaurants and companies in Tbilisi,
          and I'm the one clients message when something breaks. That taught me to read logs, find the real cause and explain the fix in plain
          words.
        </p>
        <p>
          Right now I'm going deeper into the data side: PostgreSQL, data modeling and Python every week, and learning Airflow, dbt, Docker and
          Spark. I'm looking for a first full-time role in <span className="text-ink">data or database engineering</span>, or in technical support
          where I can grow toward it.
        </p>
      </Reveal>

      <Reveal delay={0.15} className="md:col-span-12 md:col-start-1">
        <div className="overflow-hidden rounded-2xl border border-ink/80 bg-paper-2 shadow-[6px_6px_0_var(--ink)]">
          <div className="flex items-center justify-between border-b border-ink/20 px-4 py-2.5 font-mono text-xs text-mute">
            <span>psql · george@portfolio</span>
            <span className="flex gap-1.5">
              <i className="h-2.5 w-2.5 rounded-full bg-signal" />
              <i className="h-2.5 w-2.5 rounded-full bg-line" />
              <i className="h-2.5 w-2.5 rounded-full bg-line" />
            </span>
          </div>
          <div className="overflow-x-auto p-5 font-mono text-[13px] leading-7 md:p-7">
            <div>
              <span className="text-signal">portfolio=#</span> SELECT * FROM me \gx
            </div>
            <div className="text-mute">-[ RECORD 1 ]----+-------------------------------</div>
            {facts.map(([k, v]) => (
              <div key={k} className="whitespace-pre">
                <span className="text-ink-2">{k.padEnd(16)}</span>
                <span className="text-mute">| </span>
                <span className={v === 'true' ? 'text-moss' : ''}>{v}</span>
              </div>
            ))}
            <div className="mt-2">
              <span className="text-signal">portfolio=#</span> <span className="caret" />
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </Section>
)
