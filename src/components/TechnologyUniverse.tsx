import { useState } from 'react'
import { Box, Code2, Cpu, Globe2, Radio, Sparkles, Terminal } from 'lucide-react'
import { projects, skillGroups, type Locale } from '../data/profile'

const groups = [
  { label: { en: 'Programming', vi: 'Lập trình' }, icon: Code2, skills: skillGroups[0].skills },
  {
    label: { en: 'Web development', vi: 'Phát triển web' },
    icon: Globe2,
    skills: skillGroups[1].skills,
  },
  {
    label: { en: 'Developer tools', vi: 'Công cụ lập trình' },
    icon: Terminal,
    skills: skillGroups[2].skills,
  },
  {
    label: { en: 'Artificial intelligence', vi: 'Trí tuệ nhân tạo' },
    icon: Sparkles,
    skills: ['Gemini*', 'Supabase*'],
  },
  { label: { en: 'Embedded systems', vi: 'Hệ thống nhúng' }, icon: Cpu, skills: [] },
  { label: { en: 'Internet of Things', vi: 'Internet vạn vật' }, icon: Radio, skills: [] },
  { label: { en: 'Computer architecture', vi: 'Kiến trúc máy tính' }, icon: Box, skills: [] },
]

const evidence: Record<string, string[]> = {
  'HTML & CSS': ['project_30-7', 'hoc-grib', 'v-d-flex_box'],
  'Git & GitHub': ['truc_nhat', 'sorting-algorithm-benchmark'],
  'GitHub Actions': ['truc_nhat'],
  SQLite: ['web-ck'],
}

export function TechnologyUniverse({ locale }: { locale: Locale }) {
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  const [selected, setSelected] = useState(0)
  const [technology, setTechnology] = useState(groups[0].skills[0])
  const group = groups[selected]
  const matches = projects.filter(
    (project) =>
      (evidence[technology]?.includes(project.id) ??
        project.tags.includes(technology.replace(/\*$/, ''))) &&
      (technology.endsWith('*') ? project.fork : !project.fork),
  )
  const choose = (index: number) => {
    setSelected(index)
    setTechnology(groups[index].skills[0] ?? '')
  }

  return (
    <div className="tech-universe">
      <div
        className="tech-orbit"
        role="group"
        aria-label={t('Technology categories', 'Nhóm công nghệ')}
      >
        <div className="orbit-ring ring-outer" aria-hidden="true" />
        <div className="orbit-ring ring-inner" aria-hidden="true" />
        <div className="orbit-core" aria-hidden="true">
          <Cpu size={44} />
        </div>
        {groups.map(({ label, icon: Icon }, index) => (
          <button
            type="button"
            key={label.en}
            className="orbit-node"
            data-node={index}
            aria-pressed={index === selected}
            onClick={() => choose(index)}
          >
            <Icon size={17} />
            <span>{label[locale]}</span>
          </button>
        ))}
      </div>
      <div className="tech-inspector">
        <h3>{group.label[locale]}</h3>
        {group.skills.length ? (
          <>
            <div className="tech-choices" role="group" aria-label={t('Technologies', 'Công nghệ')}>
              {group.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  aria-pressed={technology === skill}
                  onClick={() => setTechnology(skill)}
                  onFocus={() => setTechnology(skill)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') setTechnology(skill)
                  }}
                >
                  {skill}
                </button>
              ))}
            </div>
            <p>
              {technology.endsWith('*')
                ? t(
                    `${technology.slice(0, -1)} appears in the upstream fork. Personal contributions have not been established.`,
                    `${technology.slice(0, -1)} xuất hiện trong bản fork. Chưa xác minh đóng góp cá nhân.`,
                  )
                : t(
                    `Public project evidence for ${technology}.`,
                    `Dự án công khai có sử dụng ${technology}.`,
                  )}
            </p>
            <ul>
              {matches.map((project) => (
                <li key={project.id}>
                  <a href={`#/project/${project.id}`}>{project.title}</a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>{t('Current area of interest and study.', 'Lĩnh vực đang quan tâm và tìm hiểu.')}</p>
        )}
      </div>
    </div>
  )
}
