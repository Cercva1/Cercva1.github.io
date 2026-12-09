import { useEffect, useState } from 'react'
import { profile } from '../data'

const links = [
  ['about', 'About'],
  ['work', 'Work'],
  ['projects', 'Projects'],
  ['query', 'Query me'],
  ['contact', 'Contact'],
] as const

export const Nav = () => {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#11110e' : '#f3efe6')
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-line bg-paper/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="group flex items-center gap-2">
          <span className="font-serif text-2xl italic leading-none">George</span>
          <span className="h-2 w-2 rounded-full bg-signal transition-transform group-hover:scale-150" />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="link-u text-sm text-ink-2 hover:text-ink">
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-line px-3 py-1.5 font-mono text-xs hover:border-ink sm:block"
          >
            GitHub ↗
          </a>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle dark mode"
            className="grid h-8 w-8 place-items-center rounded-full border border-line hover:border-ink"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
              </svg>
            )}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="grid h-8 w-8 place-items-center rounded-full border border-line md:hidden">
            <span className="font-mono text-xs">{open ? '×' : '≡'}</span>
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-line bg-paper px-5 py-4 md:hidden">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 font-serif text-2xl">
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
