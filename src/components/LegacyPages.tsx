import { useEffect } from 'react'
import '@fontsource-variable/jetbrains-mono'
import { LogicLab } from './LogicLab'
import { ProjectDetails } from './ProjectDetails'
import { SignalLab } from './SignalLab'
import { projects, type Locale } from '../data/profile'
import '../legacy.css'

export default function LegacyPages({
  locale,
  benchmarkId,
  openAdder,
}: {
  locale: Locale
  benchmarkId?: string
  openAdder: boolean
}) {
  const benchmark = projects.find(({ id }) => id === benchmarkId)
  const en = locale === 'en'

  useEffect(() => {
    if (benchmark) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const id = openAdder ? 'logic' : 'lab'
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [benchmark, openAdder])

  return benchmark ? (
    <ProjectDetails project={benchmark} locale={locale} />
  ) : (
    <section id="lab" className="frame lab-experiments archived-demos">
      <a className="work-link" href="#work">
        {en ? 'Back to work' : 'Về danh sách dự án'}
      </a>
      <h1>{en ? 'Engineering demos' : 'Mô phỏng kỹ thuật'}</h1>
      <SignalLab locale={locale} />
      <LogicLab locale={locale} />
    </section>
  )
}
