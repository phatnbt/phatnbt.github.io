import { Cpu } from 'lucide-react'
import type { Project, Locale } from '../data/profile'

export function ProjectVisual({ project, locale }: { project: Project; locale: Locale }) {
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  if (project.visual === 'sorting')
    return (
      <div
        className="project-art sorting-art"
        aria-label={t(
          'Recorded times for dataset 3: QuickSort 109.333 ms, std::sort 117.667 ms, HeapSort 312.333 ms, MergeSort 432.333 ms.',
          'Thời gian bộ dữ liệu 3: QuickSort 109.333 ms, std::sort 117.667 ms, HeapSort 312.333 ms, MergeSort 432.333 ms.',
        )}
      >
        <div className="chart-top">
          <span>
            <span className="file-dot" /> benchmark.cpp
          </span>
          <span>C++</span>
        </div>
        <div className="chart-label">
          <span>{t('Execution time', 'Thời gian thực thi')}</span>
          <span>ms</span>
        </div>
        <div className="benchmark-chart">
          {[
            ['QuickSort', 109.333],
            ['std::sort', 117.667],
            ['HeapSort', 312.333],
            ['MergeSort', 432.333],
          ].map(([name, value], i) => (
            <div className="chart-row" key={name}>
              <span>{name}</span>
              <div className="chart-track">
                <div
                  className={`chart-bar bar-${i}`}
                  style={{ width: `${(Number(value) / 450) * 100}%` }}
                />
              </div>
              <span>{Number(value).toFixed(1)}</span>
            </div>
          ))}
        </div>
        <div className="chart-foot">
          <span>n = 1,000,000</span>
          <span>{t('Dataset 3 · recorded results', 'Dữ liệu 3 · kết quả đã ghi')}</span>
        </div>
      </div>
    )
  return (
    <div className="project-art code-art" aria-hidden="true">
      <Cpu size={48} />
      <span>Three.js / WebGL</span>
    </div>
  )
}
