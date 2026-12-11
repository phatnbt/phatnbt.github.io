import { useEffect, useRef } from 'react'
import { BookOpen, Check, ExternalLink, FileCode2, Globe2, Layers } from 'lucide-react'
import { localize, projects, type Project, type Locale } from '../data/profile'
import type { Repository } from '../lib/github'
import { externalProps, repositoryUrl } from '../lib/ui'
import { Github } from './Github'
import { ProjectVisual } from './ProjectVisual'
import { PlusIcon } from './ProjectCard'

export function ProjectDetails({
  project,
  repo,
  locale,
}: {
  project: Project
  repo?: Repository
  locale: Locale
}) {
  const l = (text: { en: string; vi: string }) => localize(text, locale)
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [project.id])
  return (
    <article className="container project-detail">
      <a href="#work" className="subtle-link back-link">
        <Layers size={15} />
        {t('Back to all work', 'Về danh sách dự án')}
      </a>
      <span className="eyebrow">{l(project.kind)}</span>
      <h1 ref={heading} tabIndex={-1}>
        {project.title.replace(/\.$/, '')}
        <span className="accent">.</span>
      </h1>
      <p className="detail-subtitle">{l(project.subtitle)}</p>
      <div className="detail-actions">
        <a href={repositoryUrl(project.id)} className="button button-primary" {...externalProps}>
          <Github size={16} />
          {t('View source', 'Xem mã nguồn')}
          <ExternalLink size={14} />
        </a>
        {project.demo && (
          <a href={project.demo} className="button button-secondary" {...externalProps}>
            <Globe2 size={16} />
            {t('Open live site', 'Mở website')}
            <ExternalLink size={14} />
          </a>
        )}
        <span className="detail-status">{l(project.status)}</span>
      </div>
      <div className="detail-visual">
        <ProjectVisual project={project} locale={locale} />
      </div>
      <div className="detail-content-grid">
        <div>
          <section>
            <span className="eyebrow">{t('THE CONTEXT', 'BỐI CẢNH')}</span>
            <h2>{t('What this project explores', 'Dự án giải quyết điều gì')}</h2>
            <p>{l(project.problem)}</p>
          </section>
          <section>
            <h2>{t('Implemented in the source', 'Được triển khai trong mã nguồn')}</h2>
            <ul className="feature-list">
              {project.features.map((feature, i) => (
                <li key={i}>
                  <Check size={17} />
                  <span>{l(feature)}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>{t('System at a glance', 'Kiến trúc tổng quan')}</h2>
            <div className="architecture-flow">
              {project.architecture.map((node, i) => (
                <div key={node}>
                  <span className="architecture-node">
                    <Layers size={16} />
                    {node}
                  </span>
                  {i < project.architecture.length - 1 && <span className="architecture-line" />}
                </div>
              ))}
            </div>
          </section>
          {project.resultImage && (
            <section>
              <h2>{t('Recorded results', 'Kết quả đã ghi nhận')}</h2>
              <figure className="project-evidence-image">
                <a href={project.resultImage.source} {...externalProps}>
                  <img
                    src={project.resultImage.src}
                    alt={l(project.resultImage.alt)}
                    width="1784"
                    height="817"
                    loading="lazy"
                  />
                </a>
                <figcaption>
                  {t(
                    'Original chart from the repository. Measurements depend on the recorded test environment.',
                    'Biểu đồ gốc từ repository. Số đo phụ thuộc môi trường thử nghiệm được ghi trong báo cáo.',
                  )}
                </figcaption>
              </figure>
            </section>
          )}
          <section className="verification-note">
            <BookOpen size={19} />
            <div>
              <h3>{t('Evidence & scope', 'Căn cứ & phạm vi xác minh')}</h3>
              <p>{l(project.limitation)}</p>
            </div>
          </section>
        </div>
        <aside className="detail-aside">
          <div className="aside-block">
            <span className="eyebrow">TECH STACK</span>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="aside-block">
            <span className="eyebrow">{t('REPOSITORY', 'REPOSITORY')}</span>
            <dl>
              <div>
                <dt>Stars</dt>
                <dd>{repo?.stargazers_count ?? '—'}</dd>
              </div>
              <div>
                <dt>Forks</dt>
                <dd>{repo?.forks_count ?? '—'}</dd>
              </div>
              <div>
                <dt>{t('Origin', 'Nguồn gốc')}</dt>
                <dd>{project.fork ? 'Fork' : t('Owned', 'Sở hữu')}</dd>
              </div>
            </dl>
          </div>
          <div className="aside-block">
            <span className="eyebrow">{t('SOURCE MATERIAL', 'TÀI LIỆU NGUỒN')}</span>
            {project.sources.map((source) => (
              <a
                className="source-link"
                href={
                  source.path
                    ? `${repositoryUrl(project.id)}/blob/main/${source.path}`
                    : repositoryUrl(project.id)
                }
                key={source.label}
                {...externalProps}
              >
                <FileCode2 size={15} />
                {source.label}
                <ExternalLink size={13} />
              </a>
            ))}
          </div>
          <div className="aside-block">
            <span className="eyebrow">{t('CHECKED', 'ĐÃ KIỂM TRA')}</span>
            <p>
              {new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'vi-VN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              }).format(new Date('2026-12-11T12:00:00+07:00'))}
            </p>
          </div>
        </aside>
      </div>
      <div className="detail-next">
        <span>{t('Keep exploring', 'Tiếp tục khám phá')}</span>
        <a
          href={`#/project/${projects[(projects.findIndex((p) => p.id === project.id) + 1) % projects.length].id}`}
          className="subtle-link"
        >
          {projects[(projects.findIndex((p) => p.id === project.id) + 1) % projects.length].title}
          <PlusIcon />
        </a>
      </div>
    </article>
  )
}
