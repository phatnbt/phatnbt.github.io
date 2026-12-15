import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, Mail, Moon, Sun } from 'lucide-react'
import { Education, FeaturedWork, ResearchMap, SkillMap } from './components/EngineeringSections'
import { Github } from './components/Github'
import { LogicLab } from './components/LogicLab'
import { ProjectDetails } from './components/ProjectDetails'
import { RobotHero } from './components/RobotHero'
import { SignalLab } from './components/SignalLab'
import { profile, projects, type Locale } from './data/profile'
import { externalProps, readPreference, savePreference } from './lib/ui'

const oldAnchors: Record<string, string> = {
  '#/project/phatnbt.github.io': 'lab',
  '#references': 'research-interests',
}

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
  const notFound =
    (hash.startsWith('#/') && !detail && !oldAnchors[hash]) ||
    !['/', '/index.html'].includes(window.location.pathname)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#05070D' : '#f0f4f7')
    savePreference('phatnbt:theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = locale
    savePreference('phatnbt:locale', locale)
    document.title = `${notFound ? '404' : (detail?.title ?? profile.name)} | PHAT Engineering Lab`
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
    const id = oldAnchors[hash] ?? hash.slice(1)
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [hash, detail, notFound])

  const homeHref = (anchor: string) => (notFound ? `/${anchor}` : anchor)

  return (
    <div className="lab-site">
      <button
        type="button"
        className="skip-link"
        onClick={() => {
          const main = document.getElementById('main')
          main?.focus({ preventScroll: true })
          main?.scrollIntoView()
        }}
      >
        {t('Skip to content', 'Đến nội dung chính')}
      </button>
      <header className="lab-topbar">
        <div className="lab-width lab-topbar-inner">
          <a
            className="lab-wordmark"
            href={homeHref('#home')}
            aria-label={t('PHAT Engineering Lab home', 'Trang chủ PHAT Engineering Lab')}
          >
            <strong>
              PHAT<span>.</span>
            </strong>
            <span className="lab-wordmark-caption">Engineering Lab</span>
          </a>
          <nav className="lab-nav" aria-label={t('Main navigation', 'Điều hướng chính')}>
            <a href={homeHref('#about')}>{t('About', 'Giới thiệu')}</a>
            <a href={homeHref('#work')}>{t('Work', 'Dự án')}</a>
            <a href={homeHref('#lab')}>Lab</a>
            <a href={homeHref('#contact')}>{t('Contact', 'Liên hệ')}</a>
          </nav>
          <div className="lab-settings">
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
          <section className="lab-width editorial-section">
            <h1>404</h1>
            <a className="text-action" href="/">
              {t('Back to home', 'Về trang chủ')}
            </a>
          </section>
        ) : detail ? (
          <ProjectDetails project={detail} locale={locale} />
        ) : (
          <>
            <section id="home" className="lab-width lab-hero">
              <div className="hero-text">
                <p className="eyebrow hero-university">
                  {t('Computer Engineering Student', 'Sinh viên Kỹ thuật máy tính')}
                </p>
                <h1 aria-label={profile.name}>
                  <span>{t('Nguyen Bao', 'Nguyễn Bảo')}</span>
                  <span>{t('Tien Phat', 'Tiến Phát')}</span>
                </h1>
                <p className="hero-description">
                  {t(
                    'Exploring the intersection of intelligent systems, robotics and embedded computing.',
                    'Khám phá cách hệ thống thông minh, robotics và điện toán nhúng kết nối với nhau.',
                  )}
                </p>
                <div className="hero-actions">
                  <a className="lab-button lab-button-solid" href="#work">
                    {t('Explore my work', 'Xem dự án')} <ArrowDown size={16} aria-hidden="true" />
                  </a>
                  <a
                    className="lab-button lab-button-outline"
                    href={profile.github}
                    {...externalProps}
                  >
                    <Github size={16} /> GitHub <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  {profile.cv && (
                    <a className="text-action" href={profile.cv} download>
                      {t('Download CV', 'Tải CV')} <Download size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="hero-school">
                  UIT <span>·</span> VNU-HCM
                </p>
              </div>
              <RobotHero locale={locale} />
            </section>

            <section id="about" className="lab-width editorial-section lab-about">
              <header className="section-lead">
                <p className="eyebrow">{t('About me', 'Giới thiệu')}</p>
                <h2>{t('Computer engineering at UIT', 'Kỹ thuật máy tính tại UIT')}</h2>
              </header>
              <div className="editorial-copy">
                <p>
                  {t(
                    'I study Computer Engineering at the University of Information Technology, VNU-HCM. I’m learning how a system moves from circuits and firmware to an application that can sense, reason and act.',
                    'Mình học Kỹ thuật máy tính tại Trường Đại học Công nghệ Thông tin, ĐHQG TP.HCM. Mình tìm hiểu cách kết nối mạch điện và firmware với phần mềm để hệ thống có thể cảm nhận, xử lý và phản hồi.',
                  )}
                </p>
                <p>
                  {t(
                    'My work so far includes software development and applied machine-learning research. I’m particularly interested in what changes when computation moves onto a small, power-limited device.',
                    'Mình đã tham gia phát triển phần mềm và nghiên cứu học máy ứng dụng. Mình đặc biệt quan tâm đến những giới hạn về tài nguyên khi đưa việc xử lý lên thiết bị nhỏ.',
                  )}
                </p>
              </div>
            </section>

            <ResearchMap locale={locale} />
            <FeaturedWork locale={locale} />

            <section id="lab" className="lab-width editorial-section lab-experiments">
              <header className="section-lead">
                <p className="eyebrow">{t('Interactive simulations', 'Mô phỏng tương tác')}</p>
                <h2>Engineering Lab</h2>
              </header>
              <SignalLab locale={locale} />
              <LogicLab locale={locale} />
            </section>
            <SkillMap locale={locale} />
            <Education locale={locale} />

            <section id="contact" className="lab-width editorial-section lab-contact">
              <p className="eyebrow">{t('Contact', 'Liên hệ')}</p>
              <h2>{t('Let’s connect', 'Kết nối với mình')}</h2>
              <p>
                {t(
                  'I’m interested in research collaboration and opportunities to learn through engineering projects.',
                  'Mình quan tâm đến cơ hội hợp tác nghiên cứu và học hỏi qua các dự án kỹ thuật.',
                )}
              </p>
              <div className="hero-actions">
                <a className="lab-button lab-button-solid" href={profile.github} {...externalProps}>
                  <Github size={16} /> GitHub <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                {profile.email && (
                  <a className="lab-button lab-button-outline" href={`mailto:${profile.email}`}>
                    <Mail size={16} aria-hidden="true" /> {t('Email me', 'Gửi email')}
                  </a>
                )}
                {profile.cv && (
                  <a className="lab-button lab-button-outline" href={profile.cv} download>
                    <Download size={16} aria-hidden="true" /> {t('Download CV', 'Tải CV')}
                  </a>
                )}
                {profile.linkedin && (
                  <a
                    className="lab-button lab-button-outline"
                    href={profile.linkedin}
                    {...externalProps}
                  >
                    LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </section>
          </>
        )}
      </main>
      <footer className="lab-width lab-footer">
        <span>{profile.name}</span>
        <a href={homeHref('#home')}>{t('Back to top', 'Về đầu trang')} ↑</a>
      </footer>
    </div>
  )
}

export default App
