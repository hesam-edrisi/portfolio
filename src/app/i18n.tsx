import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { about as aboutEn, experience as experienceEn, projects as projectsEn, services as servicesEn, site as siteEn, type AboutInfo, type ExperienceInfo, type Project, type ServiceInfo, type SiteInfo } from '../data/site'
import { about as aboutFa, experience as experienceFa, projects as projectsFa, services as servicesFa, site as siteFa } from '../data/site.fa'
import { ui as uiEn, type Ui } from '../data/ui'
import { ui as uiFa } from '../data/ui.fa'

export type Lang = 'en' | 'fa'

export interface Content {
  site: SiteInfo
  about: AboutInfo
  projects: Project[]
  services: ServiceInfo[]
  experience: ExperienceInfo[]
  ui: Ui
}

const content: Record<Lang, Content> = {
  en: { site: siteEn, about: aboutEn, projects: projectsEn, services: servicesEn, experience: experienceEn, ui: uiEn },
  fa: { site: siteFa, about: aboutFa, projects: projectsFa, services: servicesFa, experience: experienceFa, ui: uiFa },
}

type LangValue = { lang: Lang; setLang: (lang: Lang) => void; c: Content }

const LangContext = createContext<LangValue>({ lang: 'en', setLang: () => {}, c: content.en })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en'
    return window.localStorage.getItem('lang') === 'fa' ? 'fa' : 'en'
  })
  const c = content[lang]

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'fa' ? 'rtl' : 'ltr'
    document.title = c.ui.title
    window.localStorage.setItem('lang', lang)
  }, [lang, c.ui.title])

  const value = useMemo(() => ({ lang, setLang, c }), [lang, c])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useI18n() {
  return useContext(LangContext)
}
