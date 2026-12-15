import { useEffect, useMemo, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import {
  Activity,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  Code2,
  Command,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  GitFork,
  Globe2,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  Moon,
  Search,
  Sparkles,
  Star,
  Sun,
  FlaskConical,
  House,
  X,
} from 'lucide-react'
import {
  healthinfoPresentation,
  localize,
  portfolioRepoNames,
  profile,
  projects,
  type Locale,
} from './data/profile'
import rawSnapshot from './data/github-snapshot.json'
import {
  languageBreakdown,
  loadRepositories,
  type GithubSnapshot,
  type Repository,
} from './lib/github'
import { Github } from './components/Github'

import { cn, normalize, readPreference, savePreference, externalProps } from './lib/ui'
import { Reveal } from './components/Reveal'
import { EngineeringHero, BootSequence } from './components/EngineeringHero'
import { EngineeringLab } from './components/EngineeringLab'
import { TechnologyUniverse } from './components/TechnologyUniverse'
import { ContributionCalendar } from './components/ContributionCalendar'
import { ProjectCard } from './components/ProjectCard'
import { ProjectDetails } from './components/ProjectDetails'
import { CommandPalette } from './components/CommandPalette'

const snapshot = rawSnapshot as GithubSnapshot

function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    readPreference('phatnbt:locale', 'en') === 'vi' ? 'vi' : 'en',
  )
  const [theme, setTheme] = useState(() =>
    readPreference('phatnbt:theme', 'dark') === 'light' ? 'light' : 'dark',
  )
  const [menu, setMenu] = useState(false)
  const [palette, setPalette] = useState(false)
  const [hash, setHash] = useState(window.location.hash)
  const [active, setActive] = useState('home')
  const [progress, setProgress] = useState(0)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('selected')
  const [technology, setTechnology] = useState('all')
  const [repoState, setRepoState] = useState<{
    repos: Repository[]
    fetchedAt: string
    source: string
  }>({ repos: snapshot.repos, fetchedAt: snapshot.fetchedAt, source: 'loading' })
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  const l = (value: { en: string; vi: string }) => localize(value, locale)
  const toggleTheme = () => setTheme((v) => (v === 'dark' ? 'light' : 'dark'))
  const toggleLocale = () => setLocale((v) => (v === 'en' ? 'vi' : 'en'))
  const detailId = hash.startsWith('#/project/') ? hash.slice('#/project/'.length) : null
  const detail = projects.find((p) => p.id === detailId)
  const invalidHash = hash.startsWith('#/') && !detail
  const invalidPath = !['/', '/index.html'].includes(window.location.pathname)
  const notFound = invalidHash || invalidPath
  const nav = [
    { id: 'work', label: t('Work', 'Dự án') },
    { id: 'about', label: t('About', 'Giới thiệu') },
    { id: 'toolkit', label: t('Toolkit', 'Kỹ năng') },
    { id: 'lab', label: t('Lab', 'Thí nghiệm') },
    { id: 'github', label: 'GitHub' },
  ]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#05070d' : '#f7f8fc')
    savePreference('phatnbt:theme', theme)
  }, [theme])
  useEffect(() => {
    document.documentElement.lang = locale
    savePreference('phatnbt:locale', locale)
  }, [locale])
  useEffect(() => {
    document.title = `${notFound ? '404' : detail ? detail.title : profile.name} — ${locale === 'en' ? 'Computer Engineering' : 'Kỹ thuật máy tính'}`
  }, [detail, locale, notFound])
  useEffect(() => {
    let cancelled = false
    let storage: Storage | undefined
    try {
      storage = window.localStorage
    } catch {
      /* Safe fallback */
    }
    loadRepositories(snapshot, storage).then((result) => {
      if (!cancelled) setRepoState(result)
    })
    return () => {
      cancelled = true
    }
  }, [])
  useEffect(() => {
    const change = () => {
      setHash(window.location.hash)
      setMenu(false)
      if (window.location.hash.startsWith('#/')) window.scrollTo({ top: 0, behavior: 'instant' })
    }
    const scroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0)
    }
    const keyboard = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPalette((open) => !open)
      }
      if (
        event.key === '/' &&
        !event.ctrlKey &&
        !event.metaKey &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement) &&
        !(event.target as HTMLElement)?.isContentEditable
      ) {
        const search = document.getElementById('project-query')
        if (search && !document.querySelector('dialog[open]')) {
          event.preventDefault()
          search.focus()
        }
      }
      if (event.key === 'Escape') setMenu(false)
    }
    window.addEventListener('hashchange', change)
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('keydown', keyboard)
    return () => {
      window.removeEventListener('hashchange', change)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('keydown', keyboard)
    }
  }, [])
  useEffect(() => {
    if (detail || notFound) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-15% 0px -60% 0px', threshold: 0 },
    )
    document.querySelectorAll('main section[id]').forEach((el) => observer.observe(el))
    if (hash && !hash.startsWith('#/'))
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
    return () => observer.disconnect()
  }, [detail, notFound])

  const visibleProjects = projects.filter((project) => {
    const matchesCategory =
      category === 'all' ||
      (category === 'selected'
        ? query || technology !== 'all'
          ? true
          : project.featured
        : project.category === category)
    const matchesTech = technology === 'all' || project.tags.includes(technology)
    const text = `${project.title} ${project.id} ${l(project.description)} ${project.tags.join(' ')}`
    return matchesCategory && matchesTech && normalize(text).includes(normalize(query))
  })
  const languages = useMemo(
    () =>
      languageBreakdown({
        ...snapshot,
        repos: snapshot.repos.filter((repo) => portfolioRepoNames.has(repo.name)),
      }),
    [],
  )
  const portfolioRepos = repoState.repos.filter((repo) => portfolioRepoNames.has(repo.name))
  const totalStars = portfolioRepos.reduce((total, repo) => total + repo.stargazers_count, 0)
  const totalForks = portfolioRepos.reduce((total, repo) => total + repo.forks_count, 0)
  const formatDate = (date: string, options?: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(
      locale === 'en' ? 'en-GB' : 'vi-VN',
      options ?? { day: 'numeric', month: 'short', year: 'numeric' },
    ).format(new Date(date))
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setCopyError(false)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopyError(true)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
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
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href={notFound ? '/' : '#home'}>
            <span className="brand-mark" aria-hidden="true">
              p<span>.</span>
            </span>
            <span>
              PHAT<span className="accent">.DEV</span>
            </span>
          </a>
          <nav className="desktop-nav" aria-label={t('Main navigation', 'Điều hướng chính')}>
            {nav.map((item) => (
              <a
                href={`#${item.id}`}
                className={cn(active === item.id && !detail && 'active')}
                key={item.id}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="icon-button palette-trigger"
              aria-label={t('Open command palette (Ctrl+K)', 'Mở bảng lệnh (Ctrl+K)')}
              onClick={() => setPalette(true)}
            >
              <Command size={17} />
            </button>
            <span className="header-divider" />
            <button
              className="locale-button"
              onClick={toggleLocale}
              aria-label={t('EN · Switch to Vietnamese', 'VI · Chuyển sang tiếng Anh')}
            >
              <Globe2 size={15} />
              {locale.toUpperCase()}
            </button>
            <button
              className="icon-button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? t('Switch to light mode', 'Chuyển giao diện sáng')
                  : t('Switch to dark mode', 'Chuyển giao diện tối')
              }
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a className="contact-nav" href="#contact">
              {t('Let’s connect', 'Kết nối')}
            </a>
            <button
              className="icon-button mobile-menu-toggle"
              aria-label={t('Toggle navigation', 'Bật tắt điều hướng')}
              aria-expanded={menu}
              aria-controls="mobile-nav"
              onClick={() => setMenu((v) => !v)}
            >
              {menu ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {menu && (
          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label={t('Mobile navigation', 'Điều hướng di động')}
          >
            {[...nav, { id: 'contact', label: t('Contact', 'Liên hệ') }].map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenu(false)}>
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                setPalette(true)
                setMenu(false)
              }}
            >
              <Command size={16} />
              {t('Command palette', 'Bảng lệnh')}
              <kbd>Ctrl K</kbd>
            </button>
          </nav>
        )}
      </header>

      <main id="main" tabIndex={-1}>
        {notFound ? (
          <section className="container not-found">
            <span className="eyebrow">SYSTEM / PAGE NOT FOUND</span>
            <h1>
              404<span>.</span>
            </h1>
            <h2>{t('An unexplored address.', 'Địa chỉ chưa được khám phá.')}</h2>
            <p>
              {t(
                'This page doesn’t exist. There’s plenty to explore back at home.',
                'Trang này không tồn tại. Hãy trở về trang chủ để tiếp tục khám phá.',
              )}
            </p>
            <a className="button button-primary" href="/">
              {t('Back to home', 'Về trang chủ')}
            </a>
          </section>
        ) : detail ? (
          <motion.div
            key={detail.id}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22 }}
          >
            <ProjectDetails
              project={detail}
              repo={repoState.repos.find((r) => r.name === detail.id)}
              locale={locale}
            />
          </motion.div>
        ) : (
          <>
            <BootSequence locale={locale} />
            <section id="home" className="hero container">
              <div className="hero-copy">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="hero-eyebrow"
                >
                  <span className="eyebrow-line" />
                  THE ENGINEERING UNIVERSE
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  Nguyễn Bảo
                  <br />
                  Tiến Phát<span className="accent">.</span>
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <p className="hero-statement">
                    {t(
                      'Building at the intersection of hardware, software and intelligence.',
                      'Xây dựng tại giao điểm của phần cứng, phần mềm và trí tuệ nhân tạo.',
                    )}
                  </p>
                  <p className="hero-description">
                    {t('Computer Engineering Student', 'Sinh viên Kỹ thuật máy tính')}{' '}
                    <span aria-hidden="true">/</span> UIT · VNU-HCM
                  </p>
                  <div
                    className="hero-buttons"
                    onPointerMove={(event) => {
                      if (
                        event.pointerType !== 'mouse' ||
                        window.matchMedia('(prefers-reduced-motion: reduce)').matches
                      )
                        return
                      const button = (event.target as Element).closest<HTMLElement>('.button')
                      if (!button) return
                      const rect = button.getBoundingClientRect()
                      button.style.setProperty(
                        '--pull-x',
                        `${(event.clientX - rect.left - rect.width / 2) * 0.07}px`,
                      )
                      button.style.setProperty(
                        '--pull-y',
                        `${(event.clientY - rect.top - rect.height / 2) * 0.13}px`,
                      )
                    }}
                  >
                    <a href="#work" className="button button-primary">
                      <Layers size={16} />
                      {t('Explore my work', 'Khám phá dự án')}
                    </a>
                    <a href={profile.github} className="button button-secondary" {...externalProps}>
                      <Github size={17} />
                      GitHub
                    </a>
                    {profile.cv && (
                      <a href={profile.cv} className="button button-secondary" download>
                        <Download size={16} />
                        {t('Download CV', 'Tải CV')}
                      </a>
                    )}
                  </div>
                </motion.div>
              </div>
              <div className="hero-visual">
                <EngineeringHero locale={locale} />
              </div>
            </section>

            <div className="interest-strip">
              <div className="container interest-inner">
                <span className="interest-label">{t('EXPLORING', 'ĐANG KHÁM PHÁ')}</span>
                {profile.interests.map((interest, i) => (
                  <span className="interest-item" key={interest}>
                    {i === 0 ? (
                      <Cpu size={16} />
                    ) : i === 1 ? (
                      <Globe2 size={16} />
                    ) : i === 2 ? (
                      <Sparkles size={16} />
                    ) : (
                      <Layers size={16} />
                    )}{' '}
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <section id="work" className="container section work-section">
              <Reveal>
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">
                      {t('IDEAS INTO IMPLEMENTATIONS', 'TỪ Ý TƯỞNG ĐẾN HIỆN THỰC')}
                    </span>
                    <h2>
                      {t('Selected work', 'Dự án chọn lọc')}
                      <span className="heading-dot">.</span>
                    </h2>
                    <p>
                      {t(
                        'A few things I’ve built, studied, and learned from.',
                        'Những dự án tôi xây dựng, tìm hiểu và học hỏi.',
                      )}
                    </p>
                  </div>
                </div>
              </Reveal>
              <div className="project-controls">
                <div
                  className="filter-tabs"
                  role="group"
                  aria-label={t('Project category', 'Lĩnh vực dự án')}
                >
                  {[
                    ['selected', t('Featured', 'Nổi bật')],
                    ['all', t('All work', 'Tất cả')],
                    ['graphics', t('3D graphics', 'Đồ họa 3D')],
                    ['algorithms', t('Algorithms', 'Thuật toán')],
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      className={cn('filter-tab', category === id && 'selected')}
                      aria-pressed={category === id}
                      onClick={() => setCategory(id)}
                    >
                      {label}
                      {id === 'selected' && (
                        <span>{projects.filter((project) => project.featured).length}</span>
                      )}
                    </button>
                  ))}
                </div>
                <label className="project-search">
                  <Search size={15} />
                  <span className="sr-only">{t('Search projects', 'Tìm dự án')}</span>
                  <input
                    id="project-query"
                    type="search"
                    placeholder={t('Find a project…', 'Tìm dự án…')}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  <kbd>/</kbd>
                </label>
              </div>
              <div className="filter-meta">
                <span aria-live="polite">
                  {visibleProjects.length} {t('projects', 'dự án')}
                </span>
                <label className="technology-filter">
                  <span className="sr-only">{t('Filter by technology', 'Lọc theo công nghệ')}</span>
                  <select
                    value={technology}
                    onChange={(event) => setTechnology(event.target.value)}
                  >
                    <option value="all">{t('All technologies', 'Mọi công nghệ')}</option>
                    {[...new Set(projects.flatMap((p) => p.tags))].sort().map((tag) => (
                      <option key={tag} value={tag}>
                        {tag}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={13} />
                </label>
              </div>
              {visibleProjects.length ? (
                <div className="projects-grid">
                  {visibleProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      locale={locale}
                      repo={repoState.repos.find((r) => r.name === project.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <Search size={28} />
                  <h3>{t('No projects found', 'Không tìm thấy dự án')}</h3>
                  <p>
                    {t(
                      'Try another keyword or technology.',
                      'Hãy thử từ khóa hoặc công nghệ khác.',
                    )}
                  </p>
                  <button
                    className="button button-secondary"
                    onClick={() => {
                      setCategory('all')
                      setTechnology('all')
                      setQuery('')
                    }}
                  >
                    {t('Reset filters', 'Đặt lại bộ lọc')}
                  </button>
                </div>
              )}
              <p className="work-footnote">
                <BookOpen size={14} />
                {t(
                  'Each project includes links to its public source and supporting material.',
                  'Mỗi dự án có liên kết đến mã nguồn công khai và tài liệu liên quan.',
                )}
              </p>
            </section>

            <section id="about" className="about-section section">
              <div className="container about-grid">
                <Reveal>
                  <span className="eyebrow">
                    {t('THE PERSON BEHIND THE CODE', 'NGƯỜI ĐỨNG SAU MÃ NGUỒN')}
                  </span>
                  <h2>
                    {t('Curious by nature.', 'Tò mò để khám phá.')}
                    <br />
                    <span className="text-muted">
                      {t('Engineer in the making.', 'Thực hành để trưởng thành.')}
                    </span>
                  </h2>
                  <div className="about-copy">
                    <p>
                      {t(
                        'Hi, I’m Phát — a Computer Engineering student at the University of Information Technology, VNU-HCM. I enjoy turning a question into something I can build, inspect, and understand.',
                        'Xin chào, tôi là Phát — sinh viên ngành Kỹ thuật máy tính tại Trường Đại học Công nghệ Thông tin, ĐHQG-HCM. Tôi thích biến một câu hỏi thành thứ mình có thể xây dựng, kiểm chứng và hiểu rõ.',
                      )}
                    </p>
                    <p>
                      {t(
                        'My portfolio focuses on C++ algorithm experiments, interactive computer engineering simulations, and explainable machine learning research. I’m interested in embedded systems, IoT, Edge AI, and semiconductor design.',
                        'Portfolio của tôi tập trung vào thực nghiệm thuật toán C++, mô phỏng kỹ thuật máy tính và nghiên cứu học máy có khả năng giải thích. Tôi quan tâm đến hệ thống nhúng, IoT, Edge AI và thiết kế vi mạch.',
                      )}
                    </p>
                  </div>
                  <a href="#research" className="subtle-link">
                    {t('See research and credentials', 'Xem nghiên cứu và chứng nhận')}
                    <Award size={16} />
                  </a>
                </Reveal>
                <Reveal className="education-card" holographic>
                  <div className="card-eyebrow">
                    <GraduationCap size={18} />
                    {t('EDUCATION & JOURNEY', 'HỌC TẬP & HÀNH TRÌNH')}
                  </div>
                  <div className="education-main">
                    <span className="uit-monogram">
                      uit<span>.</span>
                    </span>
                    <h3>
                      University of
                      <br />
                      Information Technology
                    </h3>
                    <p>Vietnam National University, HCMC</p>
                    <span className="education-major">{l(profile.major)}</span>
                  </div>
                  <div className="mini-timeline">
                    <div>
                      <span className="timeline-node" />
                      <div>
                        <strong>{t('Building the foundations', 'Xây dựng nền tảng')}</strong>
                        <p>
                          {t(
                            'Programming, algorithms and web projects',
                            'Lập trình, thuật toán và dự án web',
                          )}
                        </p>
                      </div>
                    </div>
                    <div>
                      <span className="timeline-node outlined" />
                      <div>
                        <strong>{t('Looking ahead', 'Hướng phát triển')}</strong>
                        <p>
                          {t(
                            'Embedded systems, intelligent devices & chips',
                            'Hệ thống nhúng, thiết bị thông minh & vi mạch',
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>

            <section id="research" className="container section research-section">
              <Reveal>
                <div className="section-heading">
                  <div>
                    <h2>
                      {t('Research', 'Nghiên cứu')}
                      <span className="heading-dot">.</span>
                    </h2>
                  </div>
                </div>
                <article className="research-card">
                  <div className="research-badge">
                    <Award size={25} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="eyebrow">
                      {healthinfoPresentation.conference} ·{' '}
                      {t('Certificate of presentation', 'Chứng nhận trình bày')}
                    </p>
                    <h3 lang="en">{healthinfoPresentation.title}</h3>
                    <p className="research-meta">
                      {t('October 2–3, 2026 · UIT, VNU-HCM', '2–3 tháng 10, 2026 · UIT, ĐHQG-HCM')}
                    </p>
                    <p>
                      {t(
                        'I am listed among the recipients of the presentation certificate at the 4th International Health Informatics Conference.',
                        'Tôi có tên trong nhóm được cấp chứng nhận trình bày tại Hội nghị Quốc tế về Tin học Y tế lần thứ 4.',
                      )}
                    </p>
                    <a
                      className="button button-secondary"
                      href={healthinfoPresentation.certificate}
                      {...externalProps}
                    >
                      <BookOpen size={15} /> {t('View certificate (PDF)', 'Xem chứng nhận (PDF)')}
                    </a>
                    <p className="research-note">
                      {t('Public excerpt of the certificate.', 'Trích đoạn chứng nhận công khai.')}
                    </p>
                  </div>
                </article>
              </Reveal>
            </section>

            <section id="toolkit" className="container section toolkit-section">
              <Reveal>
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">
                      {t(
                        'TOOLS FOR TURNING IDEAS INTO REALITY',
                        'CÔNG CỤ ĐỂ HIỆN THỰC HÓA Ý TƯỞNG',
                      )}
                    </span>
                    <h2>
                      {t('My engineering toolkit', 'Bộ công cụ kỹ thuật')}
                      <span className="heading-dot">.</span>
                    </h2>
                    <p>
                      {t(
                        'A growing foundation, one project at a time.',
                        'Tích lũy nền tảng qua từng dự án.',
                      )}
                    </p>
                  </div>
                  <span className="section-side-label">
                    <Code2 size={15} />
                    {t('Always learning', 'Luôn học hỏi')}
                  </span>
                </div>
              </Reveal>
              <TechnologyUniverse locale={locale} />
            </section>

            <EngineeringLab locale={locale} />

            <section id="github" className="github-section section">
              <div className="container">
                <Reveal>
                  <div className="section-heading">
                    <div>
                      <span className="eyebrow">
                        {t('LEARNING IN THE OPEN', 'HỌC HỎI QUA MÃ NGUỒN MỞ')}
                      </span>
                      <h2>
                        {t('A little more on GitHub', 'Tiếp tục trên GitHub')}
                        <span className="heading-dot">.</span>
                      </h2>
                      <p>
                        {t(
                          'Experiments, iterations, and the work between releases.',
                          'Thử nghiệm, cải tiến và những bước tiến giữa mỗi phiên bản.',
                        )}
                      </p>
                    </div>
                    <a
                      className="button button-secondary github-profile-button"
                      href={profile.github}
                      {...externalProps}
                    >
                      <Github size={17} />
                      @phatnbt
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </Reveal>
                <div className="github-overview">
                  <div className="contribution-card">
                    <div className="contribution-top">
                      <span>
                        <Activity size={17} />
                        {t('Contribution activity', 'Hoạt động đóng góp')}
                      </span>
                      <span className="calendar-period">
                        {snapshot.contributions.length
                          ? `${formatDate(snapshot.contributions[0].date, { month: 'short', year: 'numeric' })} — ${formatDate(snapshot.contributions.at(-1)!.date, { month: 'short', year: 'numeric' })}`
                          : 'GitHub'}
                      </span>
                    </div>
                    {snapshot.contributions.length ? (
                      <ContributionCalendar days={snapshot.contributions} locale={locale} />
                    ) : (
                      <p>
                        {t(
                          'Calendar unavailable. View activity on GitHub.',
                          'Lịch chưa tải được. Xem hoạt động trên GitHub.',
                        )}
                      </p>
                    )}
                    <div className="calendar-legend">
                      <span>{t('One day at a time.', 'Từng ngày một.')}</span>
                      <span>
                        {t('Less', 'Ít')}
                        {[0, 1, 2, 3, 4].map((level) => (
                          <i key={level} className={`contribution-day level-${level}`} />
                        ))}
                        {t('More', 'Nhiều')}
                      </span>
                    </div>
                  </div>
                  <div className="github-stats">
                    <div>
                      <BookOpen size={17} />
                      <strong>{portfolioRepos.length}</strong>
                      <span>{t('Selected public repos', 'Repo công khai được chọn')}</span>
                    </div>
                    <div>
                      <Code2 size={17} />
                      <strong>{languages.length}</strong>
                      <span>{t('Languages', 'Ngôn ngữ')}</span>
                    </div>
                    <div>
                      <Star size={17} />
                      <strong>{totalStars}</strong>
                      <span>Stars</span>
                    </div>
                    <div>
                      <GitFork size={17} />
                      <strong>{totalForks}</strong>
                      <span>Forks</span>
                    </div>
                  </div>
                </div>
                <div className="github-bottom">
                  <div className="language-card">
                    <h3>{t('Languages in the mix', 'Ngôn ngữ trong dự án')}</h3>
                    <div className="language-bar">
                      {languages.map((lang, i) => (
                        <span
                          style={{
                            width: `${lang.percent}%`,
                            background: ['#a8b8ff', '#7ac9b7', '#dcad74', '#c39ce6', '#8397b8'][
                              i % 5
                            ],
                          }}
                          key={lang.name}
                        />
                      ))}
                    </div>
                    <div className="language-list">
                      {languages.map((lang, i) => (
                        <span key={lang.name}>
                          <i
                            style={{
                              background: ['#a8b8ff', '#7ac9b7', '#dcad74', '#c39ce6', '#8397b8'][
                                i % 5
                              ],
                            }}
                          />
                          {lang.name}
                          <b>{lang.percent.toFixed(1)}%</b>
                        </span>
                      ))}
                    </div>
                    <p>
                      {t(
                        'By code bytes in the selected repositories.',
                        'Theo số byte mã nguồn trong các repo được chọn.',
                      )}
                    </p>
                  </div>
                  <div className="recent-card">
                    <h3>{t('Recently pushed', 'Cập nhật mã nguồn gần đây')}</h3>
                    {[...portfolioRepos]
                      .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
                      .slice(0, 3)
                      .map((repo) => (
                        <a href={repo.html_url} key={repo.name} {...externalProps}>
                          <span>
                            <BookOpen size={14} />
                            {repo.name}
                          </span>
                          <span>
                            {formatDate(repo.pushed_at, { day: 'numeric', month: 'short' })}
                            <ExternalLink size={13} />
                          </span>
                        </a>
                      ))}
                  </div>
                </div>
                <div className="github-sync" aria-live="polite">
                  <span>
                    <Database size={13} />
                    {repoState.source === 'live'
                      ? t('Repository stats synced', 'Đã đồng bộ thống kê repo')
                      : repoState.source === 'cache'
                        ? t('Cached repository stats', 'Thống kê repo từ bộ nhớ đệm')
                        : repoState.source === 'loading'
                          ? t('Refreshing repository stats…', 'Đang cập nhật thống kê repo…')
                          : t('Saved repository snapshot', 'Bản thống kê repo đã lưu')}{' '}
                    · {formatDate(repoState.fetchedAt)}
                  </span>
                  <span>
                    {t('Calendar & languages', 'Lịch & ngôn ngữ')} ·{' '}
                    {formatDate(snapshot.contributionsUpdatedAt ?? snapshot.fetchedAt)}
                  </span>
                </div>
              </div>
            </section>

            <section id="contact" className="contact-section">
              <div className="container">
                <Reveal>
                  <div className="contact-kicker">
                    <span className="eyebrow-line" />
                    {t(
                      'GOOD THINGS START WITH A CONVERSATION',
                      'MỌI KẾT NỐI BẮT ĐẦU TỪ MỘT CUỘC TRÒ CHUYỆN',
                    )}
                  </div>
                  <h2>
                    {t('Let’s build', 'Cùng xây dựng')}
                    <br />
                    <span>
                      {t('what’s next', 'những điều tiếp theo')}
                      <span className="accent">.</span>
                    </span>
                  </h2>
                  <p>
                    {t(
                      'Interested in a project, a research idea, or an internship conversation? I’d love to connect.',
                      'Bạn muốn trao đổi về dự án, ý tưởng nghiên cứu hoặc cơ hội thực tập? Tôi rất mong được kết nối.',
                    )}
                  </p>
                  <div className="contact-buttons">
                    <a className="button button-primary" href={profile.github} {...externalProps}>
                      <Github size={17} />
                      {t('Find me on GitHub', 'Kết nối qua GitHub')}
                      <ExternalLink size={14} />
                    </a>
                    {profile.email && (
                      <>
                        <a className="button button-secondary" href={`mailto:${profile.email}`}>
                          <Mail size={16} />
                          {profile.email}
                        </a>
                        <button
                          className="icon-button copy-email"
                          onClick={copyEmail}
                          aria-label={t('Copy email', 'Sao chép email')}
                        >
                          {copied ? <Check size={18} /> : <Copy size={18} />}
                        </button>
                      </>
                    )}
                    {profile.linkedin && (
                      <a
                        className="button button-secondary"
                        href={profile.linkedin}
                        {...externalProps}
                      >
                        LinkedIn
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  <span className="sr-only" role="status">
                    {copied
                      ? t('Email copied', 'Đã sao chép email')
                      : copyError
                        ? t(
                            'Copy failed. Use the email link.',
                            'Không thể sao chép. Hãy dùng liên kết email.',
                          )
                        : ''}
                  </span>
                </Reveal>
                <div className="contact-decoration" aria-hidden="true">
                  <span>let curiosity</span>
                  <span>
                    lead the way<span className="accent">_</span>
                  </span>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a href={notFound ? '/' : '#home'} className="footer-brand">
            p<span>.</span>
          </a>
          <p>
            © {new Date().getFullYear()} {profile.name}
            <span>
              {t('Made with curiosity, in Vietnam.', 'Được tạo nên từ sự tò mò, tại Việt Nam.')}
            </span>
          </p>
          <button className="footer-command" onClick={() => setPalette(true)}>
            <Command size={13} />
            {t('Quick navigation', 'Điều hướng nhanh')}
            <kbd>Ctrl K</kbd>
          </button>
          <a href={profile.github} {...externalProps} aria-label="GitHub">
            <Github size={18} />
          </a>
        </div>
      </footer>
      {!detail && !notFound && (
        <nav
          className="engineering-dock"
          data-at-home={active === 'home'}
          aria-label={t('Quick links', 'Liên kết nhanh')}
        >
          {[{ id: 'home', label: t('Home', 'Trang chủ') }, ...nav].map((item, index) => {
            const Icon = [House, Layers, GraduationCap, Cpu, FlaskConical, Github][index]
            return (
              <a
                key={item.id}
                href={'#' + item.id}
                aria-label={item.label}
                aria-current={active === item.id ? 'location' : undefined}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </a>
            )
          })}
          <button
            type="button"
            onClick={() => setPalette(true)}
            aria-label={t('Open quick navigation', 'Mở điều hướng nhanh')}
          >
            <Command size={19} />
            <span>Ctrl K</span>
          </button>
        </nav>
      )}
      <CommandPalette
        open={palette}
        onClose={() => setPalette(false)}
        locale={locale}
        onTheme={toggleTheme}
        onLocale={toggleLocale}
      />
    </MotionConfig>
  )
}

export default App
