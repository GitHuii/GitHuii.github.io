import { ArrowUpRight } from 'lucide-react'
import { Fragment, useRef, type CSSProperties } from 'react'
import { projects } from '../data/profile'
import type { Project } from '../data/types'
import { ui } from '../data/ui'
import { useScroll, useSeen } from '../lib/hooks'
import { useLang } from '../lib/i18n'
import { ProjectVisual, RollNumber } from './Metric'
import { SocialIcon } from './SocialLinks'

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const { t } = useLang()
  const [visual, seen] = useSeen<HTMLDivElement>()
  const num = String(index + 1).padStart(2, '0')
  const of = String(total).padStart(2, '0')

  return (
    <article className="project" data-tone={index}>
      <header className="project-head">
        <span className="project-index" aria-hidden>
          {num} / {of}
        </span>
        <span className="project-period">{project.period}</span>
      </header>
      <div className="project-body">
        <div className="project-figure" ref={visual} data-seen={seen || undefined}>
          <div className="visual" aria-hidden>
            <ProjectVisual id={project.id} />
          </div>
          <p className="metric">
            <RollNumber value={t(project.metric.value)} on={seen} />
            <span>{t(project.metric.label)}</span>
          </p>
        </div>
        <div className="project-text">
          <h3>{project.name}</h3>
          <p className="lead">{t(project.summary)}</p>
          <ul className="project-points">
            {project.points.map((point) => (
              <li key={point.en}>{t(point)}</li>
            ))}
          </ul>
          <ul className="tools" aria-label="Stack">
            {project.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          <p className="repo">
            <a className="button quiet" href={project.repo} target="_blank" rel="noreferrer">
              <SocialIcon name="GitHub" />
              {t(ui.source)}
              <ArrowUpRight className="repo-arrow" aria-hidden />
              <span className="sr">
                {' '}
                {project.name} ({t(ui.newTab)})
              </span>
            </a>
          </p>
        </div>
      </div>
    </article>
  )
}

/** Các thẻ dính lại ở đầu màn hình rồi bị thẻ sau trùm lên, thẻ dưới lùi dần ra sau. */
export function Projects() {
  const { t } = useLang()
  const list = useRef<HTMLDivElement>(null)

  useScroll(() => {
    const cards = [...(list.current?.querySelectorAll<HTMLElement>('.layer') ?? [])]
    const boxes = cards.map((card) => card.getBoundingClientRect())
    cards.forEach((card, i) => {
      // Thẻ cao hơn màn hình thì dính muộn hơn, để đọc hết phần cuối rồi mới bị trùm.
      card.style.setProperty('--room', `${innerHeight - card.offsetHeight - 16}px`)
      const next = boxes[i + 1]
      const covered = next ? 1 - (next.top - boxes[i].top) / boxes[i].height : 0
      card.style.setProperty('--covered', Math.min(1, Math.max(0, covered)).toFixed(3))
    })
  })

  return (
    <section className="wrap section" id="du-an" aria-labelledby="h-du-an">
      <h2 id="h-du-an">{t({ vi: 'Dự án', en: 'Projects' })}</h2>
      <div className="pile" ref={list}>
        {projects.map((project, i) => (
          <Fragment key={project.id}>
            {/* Thẻ dính không làm đích của đường dẫn được, nên đích là một mốc riêng ngay trước thẻ. */}
            <span id={`du-an-${project.id}`} />
            <div className="layer" style={{ '--i': i } as CSSProperties}>
              <ProjectCard project={project} index={i} total={projects.length} />
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  )
}
