import { useEffect, useRef, useState } from 'react'
import { certificates, experience, projects, skills } from '../data'
import { Reveal, Section, SectionHead } from './ui'

type Row = Record<string, string | number>
type Query = { label: string; sql: string; run: () => Row[] }

const queries: Query[] = [
  {
    label: 'Current roles',
    sql: `SELECT role, company, since\nFROM experience\nWHERE current = TRUE;`,
    run: () => experience.filter((e) => e.current).map((e) => ({ role: e.role, company: e.company, since: e.start })),
  },
  {
    label: 'Data projects',
    sql: `SELECT name, year, stack\nFROM projects\nWHERE category = 'data'\nORDER BY year DESC;`,
    run: () =>
      projects
        .filter((p) => p.category === 'data')
        .sort((a, b) => b.year.localeCompare(a.year))
        .map((p) => ({ name: p.name, year: p.year, stack: p.stack.join(', ') })),
  },
  {
    label: 'Skills by status',
    sql: `SELECT status, COUNT(*) AS n,\n       STRING_AGG(name, ', ') AS skills\nFROM skills\nGROUP BY status;`,
    run: () =>
      (['using', 'learning'] as const).map((s) => {
        const list = skills.filter((k) => k.status === s)
        return { status: s, n: list.length, skills: list.map((k) => k.name).join(', ') }
      }),
  },
  {
    label: 'Work by category',
    sql: `SELECT category, COUNT(*) AS projects\nFROM projects\nGROUP BY category\nORDER BY projects DESC;`,
    run: () => {
      const counts = new Map<string, number>()
      projects.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1))
      return [...counts].sort((a, b) => b[1] - a[1]).map(([category, n]) => ({ category, projects: n }))
    },
  },
  {
    label: 'Latest certificates',
    sql: `SELECT name, issuer, issued\nFROM certificates\nORDER BY issued DESC\nLIMIT 3;`,
    run: () => certificates.slice(0, 3).map((c) => ({ name: c.name, issuer: c.issuer, issued: c.date })),
  },
]

const highlight = (sql: string) =>
  sql.split(/(\b(?:SELECT|FROM|WHERE|ORDER BY|GROUP BY|LIMIT|AS|DESC|COUNT|STRING_AGG|TRUE)\b|'[^']*')/g).map((part, i) =>
    /^'/.test(part) ? (
      <span key={i} className="text-moss">
        {part}
      </span>
    ) : /^[A-Z_ ]+$/.test(part) && part.trim() ? (
      <span key={i} className="text-signal">
        {part}
      </span>
    ) : (
      part
    ),
  )

export const QueryConsole = () => {
  const [active, setActive] = useState(0)
  const [typed, setTyped] = useState('')
  const [rows, setRows] = useState<Row[] | null>(null)
  const [ms, setMs] = useState(0)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const sql = queries[active].sql
    setTyped('')
    setRows(null)
    let i = 0
    const tick = () => {
      i += 2
      setTyped(sql.slice(0, i))
      if (i < sql.length) {
        timer.current = window.setTimeout(tick, 14)
        return
      }
      const t0 = performance.now()
      const result = queries[active].run()
      setMs(Math.max(0.2, performance.now() - t0 + Math.random() * 2))
      timer.current = window.setTimeout(() => setRows(result), 180)
    }
    tick()
    return () => window.clearTimeout(timer.current)
  }, [active])

  const cols = rows?.[0] ? Object.keys(rows[0]) : []

  return (
    <Section id="query">
      <SectionHead index="04" label="query me" title={<>Don't read it. <em>Query</em> it.</>}>
        This portfolio is backed by a tiny database about me. Pick a query and run it.
      </SectionHead>

      <Reveal>
        <div className="grid overflow-hidden rounded-2xl border border-ink bg-[#16150f] text-[#ece7dc] shadow-[8px_8px_0_var(--signal)] md:grid-cols-12">
          <aside className="border-b border-white/10 p-4 md:col-span-4 md:border-r md:border-b-0 md:p-5">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">saved queries</div>
            <div className="flex gap-2 overflow-x-auto md:flex-col">
              {queries.map((q, i) => (
                <button
                  key={q.label}
                  onClick={() => setActive(i)}
                  className={`shrink-0 rounded-lg px-3 py-2.5 text-left font-mono text-sm transition ${
                    i === active ? 'bg-[#ff6a3d] text-[#16150f]' : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="opacity-50">{String(i + 1).padStart(2, '0')}</span> {q.label}
                </button>
              ))}
            </div>
            <div className="mt-6 hidden font-mono text-[11px] leading-5 text-white/35 md:block">
              tables: experience, projects,
              <br />
              skills, certificates
            </div>
          </aside>

          <div className="min-w-0 md:col-span-8">
            <pre className="min-h-[150px] border-b border-white/10 p-5 font-mono text-[13px] leading-6 whitespace-pre-wrap md:p-6 [&_.text-moss]:text-[#9cbf7f] [&_.text-signal]:text-[#ff6a3d]">
              <span className="text-white/35">george=# </span>
              {highlight(typed)}
              {!rows && <span className="caret" />}
            </pre>
            <div className="min-h-[220px] overflow-x-auto p-5 md:p-6">
              {rows && (
                <>
                  <table className="w-full border-collapse font-mono text-[12.5px]">
                    <thead>
                      <tr>
                        {cols.map((c) => (
                          <th key={c} className="border-b border-white/20 px-3 py-2 text-left font-medium whitespace-nowrap text-white/50">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r, i) => (
                        <tr key={i} className="animate-[fadein_.35s_ease_both]" style={{ animationDelay: `${i * 60}ms` }}>
                          {cols.map((c) => (
                            <td key={c} className={`border-b border-white/5 px-3 py-2 align-top ${typeof r[c] === 'number' ? 'text-[#ff6a3d]' : ''}`}>
                              {r[c]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="mt-4 font-mono text-[11px] text-white/40">
                    ({rows.length} {rows.length === 1 ? 'row' : 'rows'}) · {ms.toFixed(1)} ms
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
