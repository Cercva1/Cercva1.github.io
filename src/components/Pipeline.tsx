import { motion } from 'motion/react'

const nodes = [
  { x: 90, title: 'sources', sub: 'APIs · CSV · forms' },
  { x: 300, title: 'ingest', sub: 'Python · Bash' },
  { x: 510, title: 'transform', sub: 'SQL · dbt' },
  { x: 720, title: 'store', sub: 'PostgreSQL' },
  { x: 930, title: 'serve', sub: 'dashboards · web' },
]

const Y = 96
const W = 132
const H = 52

const links = nodes.slice(0, -1).map((n, i) => {
  const next = nodes[i + 1]
  const x1 = n.x + W / 2
  const x2 = next.x - W / 2
  const mid = (x1 + x2) / 2
  return `M${x1},${Y} C${mid},${Y} ${mid},${Y} ${x2},${Y}`
})

/** Animated data pipeline: the signature graphic of the hero. */
export const Pipeline = () => (
  <svg viewBox="10 20 1000 170" className="h-auto w-full text-ink" role="img" aria-label="A data pipeline: sources, ingest, transform, store, serve">
    <defs>
      <path id="flow" d={`M24,${Y} L996,${Y}`} />
    </defs>

    {links.map((d, i) => (
      <motion.path
        key={d}
        d={d}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.7 + i * 0.25, ease: 'easeOut' }}
      />
    ))}

    {[0, 1.1, 2.2, 3.3].map((begin, i) => (
      <circle key={begin} r={i % 2 ? 3 : 4} fill={i % 2 ? 'currentColor' : 'var(--signal)'}>
        <animateMotion dur="4.4s" begin={`${1.8 + begin}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
          <mpath href="#flow" />
        </animateMotion>
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.05;0.92;1" dur="4.4s" begin={`${1.8 + begin}s`} repeatCount="indefinite" />
      </circle>
    ))}

    {nodes.map((n, i) => (
      <motion.g
        key={n.title}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 + i * 0.25 }}
      >
        <rect
          x={n.x - W / 2}
          y={Y - H / 2}
          width={W}
          height={H}
          rx="10"
          fill="var(--paper)"
          stroke={i === 3 ? 'var(--signal)' : 'currentColor'}
          strokeWidth={i === 3 ? 1.8 : 1.2}
        />
        <text x={n.x} y={Y - 3} textAnchor="middle" className="fill-current font-mono" fontSize="15" fontWeight="500">
          {n.title}
        </text>
        <text x={n.x} y={Y + 15} textAnchor="middle" className="font-mono" fontSize="10.5" fill="var(--mute)">
          {n.sub}
        </text>
        <text x={n.x - W / 2} y={Y - H / 2 - 10} className="font-mono" fontSize="10" fill="var(--mute)">
          {String(i + 1).padStart(2, '0')}
        </text>
      </motion.g>
    ))}

    <text x="996" y="178" textAnchor="end" className="font-mono" fontSize="10" fill="var(--mute)">
      what I build toward, one stage at a time
    </text>
  </svg>
)
