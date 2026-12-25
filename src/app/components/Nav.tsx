import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { useI18n, type Lang } from '../i18n'
import { useTheme } from '../theme'
import { cx } from '../lib/cx'

export function useLocalTime() {
  const { c } = useI18n()
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: c.site.timezone }).format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [c.site.timezone])
  return time
}

export function Nav() {
  const { lang, setLang, c } = useI18n()
  const { theme, toggle } = useTheme()
  const time = useLocalTime()
  const location = useLocation()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const goingUp = y < last
      setHidden(y > last && y > 120)
      setScrolled(y > 40 && goingUp)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const langOptions: { code: Lang; label: string }[] = [
    { code: 'fa', label: 'فارسی' },
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
  ]

  const iconButton = 'grid size-8 shrink-0 place-items-center sm:size-9 rounded-[10px] border border-line-strong text-muted transition-colors hover:border-fg hover:text-fg'

  const link = (to: string, label: string) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => cx('link-draw whitespace-nowrap text-[12px] transition-colors sm:text-[14px]', isActive || (to !== '/' && location.pathname.startsWith(to)) ? 'text-fg' : 'text-muted hover:text-fg')}
    >
      {label}
    </NavLink>
  )

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hidden && '-translate-y-full',
        scrolled ? 'border-line bg-bg' : 'pointer-events-none border-transparent bg-transparent [&_a]:pointer-events-auto [&_button]:pointer-events-auto',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-2 px-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-6 sm:px-8">
        <nav className="flex items-center gap-2 sm:gap-6">
          {link('/#work', c.ui.nav.work)}
          {link('/about', c.ui.nav.about)}
        </nav>

        <Link to="/" className="justify-self-center whitespace-nowrap text-[12px] font-medium sm:text-[15px]">
          {c.site.name}
        </Link>

        <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-3">
          <a href={`mailto:${c.site.email}`} className="link-draw hidden whitespace-nowrap text-[14px] text-muted transition-colors hover:text-fg md:inline">
            {c.ui.nav.contact}
          </a>
          <div className="flex items-center gap-1 rounded-[10px] border border-line-strong p-0.5 sm:gap-2" role="group" aria-label={c.ui.nav.switchAria}>
            {langOptions.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={cx(
                  'whitespace-nowrap rounded-[8px] px-1 py-1 text-[10px] transition-colors sm:px-2.5 sm:text-[13px]',
                  lang === code ? 'bg-fg text-bg' : 'text-muted hover:text-fg',
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? c.ui.nav.themeLight : c.ui.nav.themeDark}
            title={theme === 'dark' ? c.ui.nav.themeLight : c.ui.nav.themeDark}
            className={iconButton}
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <span className={cx('whitespace-nowrap text-[13px] tabular-nums text-faint', scrolled ? 'hidden' : 'hidden xl:inline')}>
            {c.site.location} {time}
          </span>
        </div>
      </div>
    </header>
  )
}
