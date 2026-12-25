import { ArrowUpRight } from 'lucide-react'

import { useI18n } from '../i18n'
import { Lines, Reveal } from '../components/motion'
import { cx } from '../lib/cx'

export function About() {
  const { c } = useI18n()
  const { about, experience, site } = c
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Lines as="h1" className="font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={about.headline} />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <dl className="grid content-start gap-6 rounded-image border border-line bg-surface-2/50 p-8 sm:p-10">
            {about.facts.map(([label, value]) => (
              <div key={label} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                <dt className="text-[13px] text-muted">{label}</dt>
                <dd className="mt-1 text-[17px] leading-relaxed">
                  {/^\+[\d\s-]+$/.test(value) ? <span dir="ltr" className="inline-block tabular-nums">{value}</span> : value}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw inline-flex items-center gap-1 text-muted hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>{about.lead}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">{c.ui.about.skills}</h2>
            <div className="mt-4 grid gap-8 border-y border-line py-8 sm:grid-cols-2">
              {about.skills.map((group) => (
                <div key={group.title}>
                  <h3 className="text-[16px] font-medium">{group.title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-[10px] border border-line px-3 py-1.5 text-[13.5px] text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">{c.ui.about.experience}</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {experience.map((e) => (
                <li key={e.title} className={cx('grid gap-1 py-5', e.period && 'sm:grid-cols-[160px_1fr]')}>
                  {e.period && <span className="text-[14px] tabular-nums text-faint">{e.period}</span>}
                  <span>
                    <span className="block text-[16px] font-medium">{e.title}</span>
                    <span className="block text-[14.5px] text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2} className="mt-16">
            <h2 className="text-[14px] text-muted">{about.interests.title}</h2>
            <p className="mt-4 max-w-2xl text-pretty text-[16px] leading-relaxed text-muted">{about.interests.body}</p>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
