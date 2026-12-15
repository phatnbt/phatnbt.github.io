import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  FileText,
  FlaskConical,
  Moon,
  Sun,
  Terminal,
} from 'lucide-react'
import { Github } from './components/Github'
import { LogicLab } from './components/LogicLab'
import { ProjectDetails } from './components/ProjectDetails'
import {
  healthinfoPresentation,
  localize,
  profile,
  projects,
  references,
  type Locale,
} from './data/profile'
import { externalProps, readPreference, repositoryUrl, savePreference } from './lib/ui'

function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    readPreference('phatnbt:locale', 'en') === 'vi' ? 'vi' : 'en',
  )
  const [theme, setTheme] = useState(() =>
    readPreference('phatnbt:theme', 'dark') === 'light' ? 'light' : 'dark',
  )
  const [hash, setHash] = useState(window.location.hash)

  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  const detail = projects.find(({ id }) => hash === `#/project/${id}`)
  const legacyLab = hash === '#lab' || hash === '#/project/phatnbt.github.io'
  const notFound =
    (hash.startsWith('#/') && !detail && !legacyLab) ||
    !['/', '/index.html'].includes(window.location.pathname)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#111514' : '#f8f7f2')
    savePreference('phatnbt:theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = locale
    savePreference('phatnbt:locale', locale)
  }, [locale])

  useEffect(() => {
    const pageTitle = notFound ? '404' : (detail?.title ?? profile.name)
    document.title = `${pageTitle} — ${localize(profile.major, locale)}`
  }, [detail, locale, notFound])

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  useEffect(() => {
    if (detail) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    if (!hash || notFound) return
    const sectionId = legacyLab ? 'logic' : hash.slice(1)
    // The home sections may have just mounted after leaving a project.
    const frame = requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [hash, detail, legacyLab, notFound])

  const homeHref = (anchor: string) => (notFound ? `/${anchor}` : anchor)

  return (
    <div className="minimal-portfolio">
      <a
        href="#main"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault()
          const main = document.getElementById('main')
          main?.focus({ preventScroll: true })
          main?.scrollIntoView()
        }}
      >
        {t('Skip to content', 'Đến nội dung chính')}
      </a>
      <header className="minimal-header">
        <div className="minimal-wrap minimal-header-inner">
          <a
            className="minimal-brand"
            href={homeHref('#home')}
            aria-label={t('Phát · Home', 'Phát · Trang chủ')}
          >
            Phát<span>.</span>
          </a>
          <nav className="minimal-nav" aria-label={t('Main navigation', 'Điều hướng chính')}>
            <a href={homeHref('#work')}>{t('Projects', 'Dự án')}</a>
            <a href={homeHref('#logic')}>{t('Circuits', 'Mạch số')}</a>
            <a href={homeHref('#references')}>{t('References', 'Tham khảo')}</a>
          </nav>
          <div className="minimal-preferences">
            <button
              type="button"
              onClick={() => setLocale(locale === 'en' ? 'vi' : 'en')}
              aria-label={t('Switch to Vietnamese', 'Chuyển sang tiếng Anh')}
            >
              {t('VI', 'EN')}
            </button>
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={
                theme === 'dark'
                  ? t('Switch to light mode', 'Chuyển giao diện sáng')
                  : t('Switch to dark mode', 'Chuyển giao diện tối')
              }
            >
              {theme === 'dark' ? (
                <Sun size={17} aria-hidden="true" />
              ) : (
                <Moon size={17} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {notFound ? (
          <section className="minimal-wrap minimal-intro">
            <h1>404.</h1>
            <p>{t('This page could not be found.', 'Không tìm thấy trang này.')}</p>
            <a className="minimal-action" href="/">
              {t('Back to home', 'Về trang chủ')} <ArrowRight size={16} aria-hidden="true" />
            </a>
          </section>
        ) : detail ? (
          <ProjectDetails project={detail} locale={locale} />
        ) : (
          <>
            <section id="home" className="minimal-wrap minimal-intro">
              <p className="minimal-kicker">
                {localize(profile.major, locale)} <span>·</span> {profile.universityShort}
              </p>
              <h1>{profile.name}</h1>
              <p className="minimal-intro-copy">{localize(profile.introduction, locale)}</p>
              <div className="minimal-actions">
                <a href="#work" className="minimal-action minimal-action-primary">
                  {t('View projects', 'Xem dự án')} <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a href={profile.github} className="minimal-text-link" {...externalProps}>
                  <Github size={17} /> GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </section>

            <section
              id="work"
              className="minimal-wrap minimal-section"
              aria-labelledby="work-title"
            >
              <h2 id="work-title">{t('Projects & research', 'Dự án và nghiên cứu')}</h2>
              <div className="minimal-projects">
                {projects.map((project) => (
                  <article className="minimal-project" key={project.id}>
                    <div className="minimal-project-icon" aria-hidden="true">
                      <Terminal size={23} strokeWidth={1.6} />
                    </div>
                    <div className="minimal-project-copy">
                      <h3>
                        <a href={`#/project/${project.id}`}>{project.title}</a>
                      </h3>
                      <p>{localize(project.description, locale)}</p>
                      <div className="minimal-project-links">
                        <a
                          className="minimal-text-link"
                          href={repositoryUrl(project.id)}
                          {...externalProps}
                        >
                          {t('Source code', 'Mã nguồn')}{' '}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                        <a className="minimal-text-link" href={`#/project/${project.id}`}>
                          {t('Results & report', 'Kết quả và báo cáo')}{' '}
                          <ArrowRight size={14} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}

                <article id="research" className="minimal-project minimal-research">
                  <div className="minimal-project-icon" aria-hidden="true">
                    <FlaskConical size={23} strokeWidth={1.6} />
                  </div>
                  <div className="minimal-project-copy">
                    <p className="minimal-research-meta">
                      {healthinfoPresentation.conference} <span>·</span>{' '}
                      {t('Oct 2–3, 2026', '02–03/10/2026')}
                    </p>
                    <h3>
                      {t(
                        'Explainable AI in health informatics',
                        'AI giải thích được trong tin học y tế',
                      )}
                    </h3>
                    <p>
                      {t(
                        'Group presentation on using survey-aware machine learning to study cost-related barriers to medical care.',
                        'Báo cáo nhóm về ứng dụng học máy có xét thiết kế khảo sát để tìm hiểu rào cản chi phí khi tiếp cận chăm sóc y tế.',
                      )}
                    </p>
                    <details className="research-paper">
                      <summary>{t('Presentation title', 'Tên bài trình bày')}</summary>
                      <p lang="en">{healthinfoPresentation.title}</p>
                    </details>
                    <div className="minimal-project-links">
                      <a
                        className="minimal-text-link"
                        href={healthinfoPresentation.certificate}
                        {...externalProps}
                      >
                        <FileText size={15} aria-hidden="true" />
                        {t('View certificate (PDF)', 'Xem chứng nhận (PDF)')}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            </section>

            <LogicLab locale={locale} />

            <section
              id="references"
              className="minimal-wrap minimal-section"
              aria-labelledby="references-title"
            >
              <h2 id="references-title">
                {t('Open-source references', 'Repo mã nguồn mở tham khảo')}
              </h2>
              <div className="reference-list">
                {references.map(({ name, area, url, description, first }) => (
                  <a className="reference-link" key={url} href={url} {...externalProps}>
                    <span className="reference-area">
                      {localize(area, locale)}
                      {first && ` · ${t('Start here', 'Bắt đầu ở đây')}`}
                    </span>
                    <strong>{name}</strong>
                    <span>{localize(description, locale)}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
      <footer className="minimal-wrap minimal-footer">
        <span>{profile.name}</span>
        <a className="minimal-text-link" href={profile.github} {...externalProps}>
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </footer>
    </div>
  )
}

export default App
