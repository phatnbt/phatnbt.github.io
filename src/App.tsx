import { lazy, Suspense, useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Box,
  Cpu,
  FileText,
  Moon,
  Sun,
  Terminal,
} from 'lucide-react'
import { MotionConfig } from 'motion/react'
import { Github } from './components/Github'
import { ProjectDetails } from './components/ProjectDetails'
import { healthinfoPresentation, localize, profile, projects, type Locale } from './data/profile'
import { externalProps, readPreference, repositoryUrl, savePreference } from './lib/ui'

const EngineeringHero = lazy(async () => ({
  default: (await import('./components/EngineeringHero')).EngineeringHero,
}))
const EngineeringLab = lazy(async () => ({
  default: (await import('./components/EngineeringLab')).EngineeringLab,
}))

function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    readPreference('phatnbt:locale', 'en') === 'vi' ? 'vi' : 'en',
  )
  const [theme, setTheme] = useState(() =>
    readPreference('phatnbt:theme', 'dark') === 'light' ? 'light' : 'dark',
  )
  const [hash, setHash] = useState(window.location.hash)
  const [showModel, setShowModel] = useState(false)

  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  const detail = projects.find(({ id }) => hash === `#/project/${id}`)
  const notFound =
    (hash.startsWith('#/') && !detail) || !['/', '/index.html'].includes(window.location.pathname)
  const lab = hash === '#lab'
  const onHome = !detail && !lab && !notFound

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
    const pageTitle = notFound
      ? '404'
      : lab
        ? locale === 'en'
          ? '3D Portfolio'
          : 'Portfolio 3D'
        : (detail?.title ?? profile.name)
    document.title = `${pageTitle} — ${localize(profile.major, locale)}`
  }, [detail, lab, locale, notFound])

  useEffect(() => {
    const updateHash = () => {
      setShowModel(false)
      setHash(window.location.hash)
    }
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  useEffect(() => {
    if (detail || lab) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    if (!hash || notFound) return
    // The home sections may have just mounted after leaving a project.
    const frame = requestAnimationFrame(() =>
      document.getElementById(hash.slice(1))?.scrollIntoView(),
    )
    return () => cancelAnimationFrame(frame)
  }, [hash, detail, lab, notFound])

  useEffect(() => {
    if (lab) document.getElementById('lab-title')?.focus({ preventScroll: true })
  }, [lab])

  const homeHref = (anchor: string) => (notFound ? `/${anchor}` : anchor)

  return (
    <MotionConfig reducedMotion="user">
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
              <a href={homeHref('#research')}>{t('Research', 'Nghiên cứu')}</a>
              <a className="minimal-nav-github" href={profile.github} {...externalProps}>
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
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
          {notFound && (
            <section className="minimal-wrap minimal-intro">
              <h1>404.</h1>
              <p>{t('This page could not be found.', 'Không tìm thấy trang này.')}</p>
              <a className="minimal-action" href="/">
                {t('Back to home', 'Về trang chủ')} <ArrowRight size={16} aria-hidden="true" />
              </a>
            </section>
          )}
          {!notFound && detail && <ProjectDetails project={detail} locale={locale} />}
          {!notFound && lab && (
            <>
              <section id="lab" className="minimal-wrap minimal-lab">
                <a className="minimal-text-link" href="#work">
                  {t('All projects', 'Tất cả dự án')}
                </a>
                <h1 id="lab-title" tabIndex={-1}>
                  {t('3D Portfolio', 'Portfolio 3D')}
                </h1>
                <p>
                  {t(
                    'Explore the layers of a processor, then try the engineering simulations below.',
                    'Khám phá các lớp của bộ xử lý, sau đó thử các mô phỏng bên dưới.',
                  )}
                </p>
                <button
                  type="button"
                  className="minimal-action"
                  onClick={() => setShowModel((shown) => !shown)}
                  aria-expanded={showModel}
                  aria-controls="cpu-model"
                >
                  <Cpu size={17} aria-hidden="true" />
                  {showModel
                    ? t('Hide CPU model', 'Ẩn mô hình CPU')
                    : t('Open 3D CPU model', 'Mở mô hình CPU 3D')}
                </button>
                <div id="cpu-model" hidden={!showModel}>
                  {showModel && (
                    <Suspense
                      fallback={<p role="status">{t('Loading model…', 'Đang tải mô hình…')}</p>}
                    >
                      <EngineeringHero locale={locale} requested />
                    </Suspense>
                  )}
                </div>
              </section>
              <Suspense
                fallback={
                  <p className="minimal-wrap" role="status">
                    {t('Loading simulations…', 'Đang tải mô phỏng…')}
                  </p>
                }
              >
                <EngineeringLab locale={locale} />
              </Suspense>
            </>
          )}
          {onHome && (
            <>
              <section id="home" className="minimal-wrap minimal-intro">
                <p className="minimal-kicker">
                  {localize(profile.major, locale)} <span>·</span> {profile.universityShort}
                </p>
                <h1>{profile.name}</h1>
                <p className="minimal-intro-copy">
                  {t(
                    'I’m a Computer Engineering student interested in how software runs and how hardware works.',
                    'Mình là sinh viên Kỹ thuật máy tính, quan tâm đến cách phần mềm vận hành và cách phần cứng hoạt động.',
                  )}
                </p>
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
                <h2 id="work-title">{t('Selected projects', 'Dự án chọn lọc')}</h2>
                <div className="minimal-projects">
                  {projects.map((project) => {
                    const isBenchmark = project.category === 'algorithms'
                    const Icon = isBenchmark ? Terminal : Box
                    return (
                      <article className="minimal-project" key={project.id}>
                        <div className="minimal-project-icon" aria-hidden="true">
                          <Icon size={23} strokeWidth={1.6} />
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
                            {project.demo ? (
                              <a className="minimal-text-link" href={project.demo}>
                                {t('Open 3D demo', 'Xem demo 3D')}{' '}
                                <ArrowRight size={14} aria-hidden="true" />
                              </a>
                            ) : (
                              <a className="minimal-text-link" href={`#/project/${project.id}`}>
                                {t('Results & report', 'Kết quả và báo cáo')}{' '}
                                <ArrowRight size={14} aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>

              <section
                id="research"
                className="minimal-wrap minimal-section minimal-research"
                aria-labelledby="research-title"
              >
                <h2 id="research-title">{t('Research', 'Nghiên cứu')}</h2>
                <p className="minimal-research-meta">
                  {healthinfoPresentation.conference} <span>·</span>{' '}
                  {t('Oct 2–3, 2026', '02–03/10/2026')}
                </p>
                <h3 lang="en">{healthinfoPresentation.title}</h3>
                <p>
                  {t(
                    'Group presentation at the 4th International Health Informatics Conference.',
                    'Báo cáo nhóm tại Hội nghị Quốc tế về Tin học Y tế lần thứ 4.',
                  )}
                </p>
                <a
                  className="minimal-text-link"
                  href={healthinfoPresentation.certificate}
                  {...externalProps}
                >
                  <FileText size={16} aria-hidden="true" />
                  {t('View certificate (PDF)', 'Xem chứng nhận (PDF)')}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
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
    </MotionConfig>
  )
}

export default App
