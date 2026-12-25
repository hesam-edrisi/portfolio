import { ArrowUpRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { useI18n } from '../i18n'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

export function Footer() {
  const { c } = useI18n()
  const { site, ui } = c
  const time = useLocalTime()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) })
      const body = await response.json() as { error?: string }
      if (!response.ok) throw new Error(body.error ?? ui.footer.sendError)
      setState('done')
    } catch (error) {
      setState('error')
      setError(error instanceof Error ? error.message : ui.footer.sendError)
    }
  }

  const field = 'h-14 w-full rounded-control border border-line-strong bg-transparent px-5 text-[15px] placeholder:text-faint transition-colors focus:border-fg focus:outline-none'
  const headingLines = ui.footer.heading.map((line) => {
    if (!line.includes('{accent}')) return <>{line}</>
    const [before, after = ''] = line.split('{accent}')
    return <>{before}<span className="text-accent">{ui.footer.accent}</span>{after}</>
  })

  return (
    <footer id="contact" className="mt-32 border-t border-line sm:mt-44">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <Lines as="h2" className="font-display text-[clamp(48px,8vw,120px)]" lines={headingLines} />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Magnetic>
                <a href={`mailto:${site.email}`} className="inline-flex h-14 items-center gap-2 rounded-[16px] bg-fg px-7 text-[16px] font-medium text-bg transition-colors hover:bg-fg/85">
                  {site.email}
                  <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                </a>
              </Magnetic>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} dir="ltr" className="link-draw text-[17px] font-medium tabular-nums">
                {site.phone}
              </a>
              <p className="text-[14px] text-muted">
                {site.available ? ui.footer.available : ui.footer.unavailable}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            {state === 'done' ? (
              <div className="flex h-full min-h-[320px] flex-col justify-center rounded-card bg-surface-2/60 p-8">
                <p className="font-display text-[36px]">{ui.footer.thankYou}</p>
                <p className="mt-2 text-[15px] text-muted">{ui.footer.demoDone}</p>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3">
                <p className="text-[13px] text-muted">{ui.footer.demoForm}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input required placeholder={ui.footer.name} className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input required type="email" placeholder={ui.footer.email} className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <textarea
                  required
                  placeholder={ui.footer.message}
                  className={`${field} h-auto min-h-[140px] resize-none py-4`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button type="submit" disabled={state === 'sending'} className="h-14 rounded-control border border-fg text-[15px] font-medium transition-colors hover:bg-fg hover:text-bg disabled:opacity-50">
                  {ui.footer.send}
                </button>
                {state === 'error' && <p className="text-[13px] text-accent">{error}</p>}
              </form>
            )}
          </Reveal>
        </div>

        <div className="mt-24 grid gap-8 border-t border-line pt-8 text-[14px] sm:grid-cols-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw text-muted transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-faint sm:text-center">
            {site.location}, {time}
          </p>
          <p className="text-faint sm:text-end">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
