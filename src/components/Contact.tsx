import emailjs from '@emailjs/browser'
import { useState, type FormEvent } from 'react'
import { profile } from '../data'
import { Arrow, Reveal, Section } from './ui'

const EMAILJS = {
  publicKey: '58Vx3dkhYAbbwQD_a',
  service: 'service_o8y1b2e',
  toMe: 'template_88i6old',
  autoReply: 'template_o1nvn2b',
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: 'george-tsertsvadze', href: profile.linkedin },
  { label: 'GitHub', value: 'Cercva1', href: profile.github },
]

export const Contact = () => {
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const params = {
      from_name: String(data.get('name') ?? '').trim(),
      from_email: String(data.get('email') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    }
    setStatus('sending')
    try {
      await emailjs.send(EMAILJS.service, EMAILJS.toMe, params, { publicKey: EMAILJS.publicKey })
      await emailjs.send(EMAILJS.service, EMAILJS.autoReply, params, { publicKey: EMAILJS.publicKey }).catch(() => undefined)
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-mute/70 focus:border-signal'

  return (
    <Section id="contact" className="pb-16">
      <Reveal>
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-mute">
          <span className="text-signal">06</span> / contact
        </div>
        <h2 className="mt-6 font-serif text-[clamp(3.2rem,9vw,8rem)] leading-[0.9] tracking-tight">
          Let's <em>talk</em>
          <span className="text-signal">.</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg text-ink-2">
          Hiring for a junior data, database or support role? Need a website? Or just want to talk about SQL? Write to me, I reply within a day.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <ul className="border-t border-line">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-line py-5 transition-colors hover:text-signal"
                >
                  <span>
                    <span className="block font-mono text-xs uppercase tracking-wider text-mute">{c.label}</span>
                    <span className="mt-1 block text-lg break-all">{c.value}</span>
                  </span>
                  <Arrow className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-xs text-mute">{profile.location} · UTC+2</p>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-7">
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-xs uppercase tracking-wider text-mute">Name</span>
                <input name="name" required className={field} placeholder="Your name" autoComplete="name" />
              </label>
              <label className="block">
                <span className="font-mono text-xs uppercase tracking-wider text-mute">Email</span>
                <input name="email" type="email" required className={field} placeholder="you@company.com" autoComplete="email" />
              </label>
            </div>
            <label className="block">
              <span className="font-mono text-xs uppercase tracking-wider text-mute">Message</span>
              <textarea name="message" required rows={4} className={`${field} resize-none`} placeholder="Tell me about the role or project" />
            </label>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition hover:bg-signal disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
              <p aria-live="polite" className="text-sm">
                {status === 'sent' && <span className="text-moss">Thanks, your message is in my inbox. I'll reply soon.</span>}
                {status === 'error' && (
                  <span className="text-signal">
                    That didn't go through. Please email me at{' '}
                    <a className="underline" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                    .
                  </span>
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
