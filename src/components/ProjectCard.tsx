import { Cpu, Globe2, GitFork, Star, ExternalLink } from 'lucide-react'
import { localize, type Project, type Locale } from '../data/profile'
import type { Repository } from '../lib/github'
import { cn } from '../lib/ui'
import { Reveal } from './Reveal'
import { ProjectVisual } from './ProjectVisual'
import { Github } from './Github'
import { externalProps, repositoryUrl } from '../lib/ui'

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
    <Reveal className={`project-card project-${project.visual}`} holographic>
      <div className="project-visual-link">
        <ProjectVisual project={project} locale={locale} />
        <a
          href={`#/project/${project.id}`}
          className="project-art-target"
          aria-label={`${locale === 'en' ? 'View' : 'Xem'} ${project.title}`}
        >
          <span className="project-open" aria-hidden="true">
            <PlusIcon />
          </span>
        </a>
      </div>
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
        <div className="project-sources">
          <a href={repositoryUrl(project.id)} {...externalProps}>
            <Github size={15} /> GitHub
          </a>
          {project.demo && (
            <a href={project.demo} {...externalProps}>
              <ExternalLink size={14} />
              {locale === 'en' ? 'Live site' : 'Trang web'}
            </a>
          )}
          {repo && (
            <span className="project-counts">
              <span>
                <Star size={13} aria-hidden="true" />
                {repo.stargazers_count}
                <span className="sr-only"> stars</span>
              </span>
              <span>
                <GitFork size={13} aria-hidden="true" />
                {repo.forks_count}
                <span className="sr-only"> forks</span>
              </span>
            </span>
          )}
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
