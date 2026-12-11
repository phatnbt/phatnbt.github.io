import { Cpu, Globe2, GitFork } from 'lucide-react'
import { localize, type Project, type Locale } from '../data/profile'
import type { Repository } from '../lib/github'
import { cn } from '../lib/ui'
import { Reveal } from './Reveal'
import { ProjectVisual } from './ProjectVisual'

export function ProjectCard({
  project,
  locale,
  repo,
}: {
  project: Project
  locale: Locale
  repo?: Repository
}) {
  const l = (text: { en: string; vi: string }) => localize(text, locale)
  return (
    <Reveal className={`project-card project-${project.visual}`}>
      <a
        href={`#/project/${project.id}`}
        className="project-visual-link"
        aria-label={`${locale === 'en' ? 'View' : 'Xem'} ${project.title}`}
      >
        <ProjectVisual project={project} locale={locale} />
        <span className="project-open">
          <PlusIcon />
        </span>
      </a>
      <div className="project-card-body">
        <div className="project-category">
          {project.fork ? (
            <>
              <GitFork size={13} />
              {locale === 'en' ? 'FORK EXPLORATION' : 'TÌM HIỂU BẢN FORK'}
            </>
          ) : project.category === 'algorithms' ? (
            <>
              <Cpu size={13} />
              {locale === 'en' ? 'ALGORITHMS & PERFORMANCE' : 'THUẬT TOÁN & HIỆU NĂNG'}
            </>
          ) : (
            <>
              <Globe2 size={13} />
              {locale === 'en' ? 'WEB APPLICATION' : 'ỨNG DỤNG WEB'}
            </>
          )}
          <span>{project.id === 'truc_nhat' ? '2026' : repo?.pushed_at?.slice(0, 4)}</span>
        </div>
        <h3>
          <a href={`#/project/${project.id}`}>{project.title}</a>
        </h3>
        <p>{l(project.description)}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-card-footer">
          <span className={cn('project-status', project.id === 'truc_nhat' && 'is-active')}>
            {project.id === 'truc_nhat' && <i />}
            {l(project.status)}
          </span>
          <a href={`#/project/${project.id}`} className="project-detail-link">
            {locale === 'en' ? 'View project' : 'Xem dự án'}
            <span className="plus-sign">+</span>
          </a>
        </div>
      </div>
    </Reveal>
  )
}

export function PlusIcon() {
  return <span className="plus-sign">+</span>
}
