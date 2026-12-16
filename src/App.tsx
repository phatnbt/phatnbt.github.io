import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Download, FileText, Mail } from 'lucide-react'
import { Github } from './components/Github'
import { healthinfoPresentation, profile, type Locale } from './data/profile'
import { externalProps, readPreference, repositoryUrl, savePreference } from './lib/ui'

const LegacyPages = lazy(() => import('./components/LegacyPages'))
const benchmarkId = 'sorting-algorithm-benchmark'
const demoLinks = ['#lab', '#logic', '#/project/phatnbt.github.io']
const oldAnchors: Record<string, string> = {
  '#research-interests': 'about',
  '#skills': 'about',
  '#education': 'about',
  '#references': 'work',
  '#voxbridge': 'work',
}

function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    readPreference('phatnbt:locale', 'en') === 'vi' ? 'vi' : 'en',
  )
  const [hash, setHash] = useState(window.location.hash)
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  const benchmark = hash === `#/project/${benchmarkId}`
  const demo = demoLinks.includes(hash)
  const notFound =
    !['/', '/index.html'].includes(window.location.pathname) ||
    (hash.startsWith('#/') && !benchmark && !demo)

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = notFound
      ? `404 | ${profile.name}`
      : benchmark
        ? `C++ Sorting Benchmark | ${profile.name}`
        : demo
          ? `Engineering Demos | ${profile.name}`
          : `${profile.name} | ${locale === 'en' ? 'Computer Engineering' : 'Kỹ thuật máy tính'}`
    savePreference('phatnbt:locale', locale)
  }, [benchmark, demo, locale, notFound])

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  useEffect(() => {
    if (notFound || demo || benchmark) return
    const id = oldAnchors[hash] ?? hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [hash, demo, benchmark, notFound])

  const homeLink = (anchor: string) => (notFound ? `/${anchor}` : anchor)

  return (
    <div className="site">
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

      <header className="site-bar frame">
        <a
          className="wordmark"
          href={homeLink('#home')}
          aria-label={t('Phát · Home', 'Phát · Trang chủ')}
        >
          phat<span>.</span>
        </a>
        <nav aria-label={t('Main navigation', 'Điều hướng chính')}>
          <a href={homeLink('#about')}>{t('About', 'Giới thiệu')}</a>
          <a href={homeLink('#work')}>{t('Work', 'Dự án')}</a>
          <a href={homeLink('#contact')}>{t('Contact', 'Liên hệ')}</a>
        </nav>
        <button
          className="locale-switch"
          type="button"
          onClick={() => setLocale(locale === 'en' ? 'vi' : 'en')}
          aria-label={t('Switch to Vietnamese', 'Chuyển sang tiếng Anh')}
        >
          {t('VI', 'EN')}
        </button>
      </header>

      <main id="main" tabIndex={-1}>
        {notFound ? (
          <section className="frame missing">
            <h1>404</h1>
            <a className="pill" href="/">
              {t('Back to home', 'Về trang chủ')}
            </a>
          </section>
        ) : benchmark || demo ? (
          <Suspense
            fallback={
              <p className="frame route-loading" role="status">
                {t('Loading…', 'Đang tải…')}
              </p>
            }
          >
            <LegacyPages
              locale={locale}
              benchmarkId={benchmark ? benchmarkId : undefined}
              openAdder={hash === '#logic'}
            />
          </Suspense>
        ) : (
          <>
            <div className="hero-field">
              <section id="home" className="frame intro" aria-labelledby="intro-title">
                <div className="intro-copy">
                  <p className="intro-name">
                    {t('Hi, I’m', 'Xin chào, mình là')} <strong>{profile.name}</strong>
                  </p>
                  <h1 id="intro-title">
                    {t('Computer engineering', 'Kỹ thuật máy tính')}{' '}
                    <span>{t('from circuits to AI.', 'từ mạch số đến AI.')}</span>
                  </h1>
                  <p className="intro-description">
                    {t(
                      'I study at UIT, VNU-HCM and explore digital design, embedded robotics and AI on small devices.',
                      'Mình học tại UIT, ĐHQG TP.HCM, quan tâm đến thiết kế số, robot nhúng và AI trên thiết bị nhỏ.',
                    )}
                  </p>
                  <div className="button-row">
                    <a className="pill primary" href="#work">
                      {t('See my work', 'Xem dự án')} <ArrowRight size={16} aria-hidden="true" />
                    </a>
                    <a className="pill" href={profile.github} {...externalProps}>
                      <Github size={17} /> GitHub
                    </a>
                  </div>
                </div>
                <div className="rover-stage" aria-hidden="true">
                  <div className="rover-figure">
                    <img
                      className="rover-art"
                      src="./images/rover-v2.webp"
                      srcSet="./images/rover-v2-small.webp 400w, ./images/rover-v2.webp 760w"
                      sizes="(max-width: 565px) 285px, (max-width: 1100px) 36vw, 410px"
                      alt=""
                      width={760}
                      height={743}
                      fetchPriority="high"
                    />
                  </div>
                </div>
              </section>
            </div>

            <section id="about" className="frame page-section about-block">
              <h2>{t('About me', 'Giới thiệu')}</h2>
              <p>
                {t(
                  'I’m a Computer Engineering student at the University of Information Technology. My work so far spans C++ experiments, web development and explainable AI research. I’m interested in how software, sensors and hardware work together.',
                  'Mình là sinh viên Kỹ thuật máy tính tại Trường Đại học Công nghệ Thông tin. Mình đã làm các thử nghiệm C++, phát triển phần mềm web và tham gia nghiên cứu AI giải thích được. Mình muốn hiểu sâu hơn cách phần mềm, cảm biến và phần cứng phối hợp trong một hệ thống.',
                )}
              </p>
            </section>

            <section id="work" className="frame page-section work-block">
              <h2>{t('Selected work', 'Dự án chọn lọc')}</h2>
              <div className="work-grid">
                <article id="research" className="work-item featured-work">
                  <span className="work-label">{t('Research', 'Nghiên cứu')} · 2026</span>
                  <h3>HEALTHINFO IV</h3>
                  <p>
                    {t(
                      'Group research on cost-related barriers to medical care using explainable machine learning. My contributions included robustness checks and SHAP explanations.',
                      'Nghiên cứu nhóm về rào cản chi phí trong chăm sóc y tế bằng học máy giải thích được. Mình tham gia kiểm tra độ vững và giải thích kết quả bằng SHAP.',
                    )}
                  </p>
                  <p className="work-tools">Python · SHAP</p>
                  <a
                    className="work-link"
                    href={healthinfoPresentation.certificate}
                    {...externalProps}
                  >
                    <FileText size={15} aria-hidden="true" />{' '}
                    {t('Certificate (PDF)', 'Chứng nhận (PDF)')}{' '}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </article>
                <article id="cpp-benchmark" className="work-item">
                  <span className="work-label">{t('Coursework', 'Đồ án môn học')}</span>
                  <h3>C++ Sorting Benchmark</h3>
                  <p>
                    {t(
                      'Compared four sorting algorithms across ten datasets of one million values each.',
                      'So sánh bốn thuật toán sắp xếp trên mười bộ dữ liệu, mỗi bộ có một triệu giá trị.',
                    )}
                  </p>
                  <p className="work-tools">C++ · CSV</p>
                  <div className="work-links">
                    <a className="work-link" href={`#/project/${benchmarkId}`}>
                      {t('Results', 'Kết quả')} <ArrowRight size={15} aria-hidden="true" />
                    </a>
                    <a className="work-link" href={repositoryUrl(benchmarkId)} {...externalProps}>
                      {t('Source', 'Mã nguồn')} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </article>
                <article id="son-tien-bao" className="work-item">
                  <span className="work-label">{t('Applied software', 'Phần mềm ứng dụng')}</span>
                  <h3>Sơn Tiến Bảo</h3>
                  <p>
                    {t(
                      'Helped develop product comparison and chatbot replies for a paint catalog and customer support site.',
                      'Đóng góp tính năng so sánh sản phẩm và logic phản hồi chatbot cho website hỗ trợ khách hàng ngành sơn.',
                    )}
                  </p>
                  <p className="work-tools">JavaScript · Node.js</p>
                  <a
                    className="work-link"
                    href="https://sontienbao-v7.vercel.app/"
                    {...externalProps}
                  >
                    {t('Live website', 'Xem website')} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </article>
              </div>
            </section>

            <section id="contact" className="frame page-section contact-block">
              <h2>{t('Get in touch', 'Kết nối với mình')}</h2>
              <p>
                {t(
                  'I’m interested in research and hands-on engineering projects.',
                  'Mình quan tâm đến cơ hội nghiên cứu và các dự án kỹ thuật thực tế.',
                )}
              </p>
              <div className="button-row contact-actions">
                <a className="pill primary email-link" href={`mailto:${profile.email}`}>
                  <Mail size={17} aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
                <a className="pill" href={profile.facebook} {...externalProps}>
                  Facebook <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a className="pill" href={profile.github} {...externalProps}>
                  <Github size={17} /> GitHub <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a className="pill" href={profile.cv} download>
                  <Download size={17} aria-hidden="true" />
                  {t('Download CV', 'Tải CV')}
                </a>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="frame site-footer">
        <span>{profile.name}</span>
        <a href={homeLink('#home')}>{t('Back to top', 'Về đầu trang')} ↑</a>
      </footer>
    </div>
  )
}

export default App
