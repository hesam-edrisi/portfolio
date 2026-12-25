import { motion, useMotionValue, useSpring } from 'motion/react'
import { useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'

import type { Project } from '../../data/site'
import { useI18n } from '../i18n'
import { cx } from '../lib/cx'

export function WorkCard({ project, index = 0 }: { project: Project; index?: number }) {
  const { c } = useI18n()
  const ref = useRef<HTMLAnchorElement>(null)
  const [hover, setHover] = useState(false)
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={cx(project.size === 'large' ? 'md:col-span-2' : 'md:col-span-1')}
    >
      <Link
        ref={ref}
        to={`/work/${project.slug}`}
        className="group relative block"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onMouseMove={(e) => {
          const rect = ref.current?.getBoundingClientRect()
          if (!rect) return
          x.set(e.clientX - rect.left)
          y.set(e.clientY - rect.top)
        }}
      >
        <div className={cx('tint-panel relative overflow-hidden rounded-image', 'aspect-[16/10]')} style={{ '--tint': project.tint } as CSSProperties}>
          {project.cover ? (
            <div className="absolute inset-0 p-3 sm:p-5">
              <div className="flex size-full items-center justify-center overflow-hidden rounded-[14px] shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
                <img src={project.cover} alt={project.title} className="size-full object-contain" loading="lazy" />
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 flex items-end p-6 sm:p-8">
              <span className="text-[13px] uppercase tracking-[0.14em] text-fg/55">{project.category}</span>
            </div>
          )}
          <motion.span
            aria-hidden
            style={{ x, y }}
            className={cx(
              'pointer-events-none absolute left-0 top-0 hidden -translate-x-1/2 -translate-y-1/2 items-center rounded-[14px] bg-fg px-4 py-2.5 text-[13px] font-medium text-bg transition-[opacity,scale] duration-300 md:flex',
              hover ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
            )}
          >
            {c.ui.card.view}
          </motion.span>
        </div>
        <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="font-display text-[28px] sm:text-[32px]">{project.title}</h3>
          <p className="text-[13.5px] text-muted sm:shrink-0">
            {project.category}
            <span className="ms-3 tabular-nums text-faint">{project.status}</span>
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
