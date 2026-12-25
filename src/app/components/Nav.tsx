import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { useI18n } from '../i18n'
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

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 120)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const iconButton = 'grid size-9 shrink-0 place-items-center rounded-[10px] border border-line-strong text-muted transition-colors hover:border-fg hover:text-fg'

  const link = (to: string, label: string) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => cx('link-draw whitespace-nowrap text-[13.5px] transition-colors sm:text-[14px]', isActive || (to !== '/' && location.pathname.startsWith(to)) ? 'text-fg' : 'text-muted hover:text-fg')}
    >
      {label}
    </NavLink>
  )

  return (
    <header className={cx('fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]', hidden && '-translate-y-full')}>
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link to="/" className="whitespace-nowrap text-[15px] font-medium">
          {c.site.name}
        </Link>
        <nav className="flex items-center gap-2.5 sm:gap-6">
          {link('/#work', c.ui.nav.work)}
          {link('/about', c.ui.nav.about)}
          <a href={`mailto:${c.site.email}`} className="link-draw hidden whitespace-nowrap text-[14px] text-muted transition-colors hover:text-fg sm:inline">
            {c.ui.nav.contact}
          </a>
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}
            aria-label={c.ui.nav.switchAria}
            className="whitespace-nowrap rounded-[10px] border border-line-strong px-2.5 py-1.5 text-[13px] text-muted transition-colors hover:border-fg hover:text-fg sm:px-3"
          >
            {c.ui.nav.switchLabel}
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? c.ui.nav.themeLight : c.ui.nav.themeDark}
            title={theme === 'dark' ? c.ui.nav.themeLight : c.ui.nav.themeDark}
            className={iconButton}
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <span className="hidden text-[13px] tabular-nums text-faint sm:inline">
            {c.site.location} {time}
          </span>
        </nav>
      </div>
    </header>
  )
}
