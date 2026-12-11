import { Activity, Layers, Database, Sparkles, FileCode2, Code2 } from 'lucide-react'
import type { Project, Locale } from '../data/profile'

export function ProjectVisual({ project, locale }: { project: Project; locale: Locale }) {
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  if (project.visual === 'room')
    return (
      <div className="project-art room-art" aria-hidden="true">
        <div className="art-grid" />
        <div className="architecture-window">
          <div className="window-bar">
            <span className="window-dots">
              <i />
              <i />
              <i />
            </span>
            <span>p708 / system overview</span>
            <Layers size={12} />
          </div>
          <div className="room-window-content">
            <div className="room-brand">
              <div className="room-icon">
                <Layers size={24} />
              </div>
              <div>
                <strong>P708</strong>
                <span>Room management, connected.</span>
              </div>
              <span className="pwa-tag">PWA</span>
            </div>
            <div className="room-modules">
              <div>
                <Layers size={17} />
                <span>Cleaning</span>
              </div>
              <div>
                <Activity size={17} />
                <span>Attendance</span>
              </div>
              <div>
                <Database size={17} />
                <span>Utilities</span>
              </div>
            </div>
            <div className="connection-lines">
              <i />
              <i />
              <i />
            </div>
            <div className="firebase-node">
              <span className="firebase-symbol">◈</span> Firebase <span>Auth + Firestore</span>
            </div>
          </div>
        </div>
        <span className="art-caption">{t('Architecture illustration', 'Minh họa kiến trúc')}</span>
      </div>
    )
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
  if (project.visual === 'flowers')
    return (
      <div className="project-art flower-art" aria-hidden="true">
        <div className="code-sheet">
          <div className="code-sheet-title">
            <FileCode2 size={14} /> myhome/models.py <span>PYTHON</span>
          </div>
          <div className="code-lines">
            <p>
              <b>class</b> <em>flowers</em>(models.Model):
            </p>
            <p> name = models.TextField()</p>
            <p> price = models.FloatField()</p>
            <p> image = models.ImageField()</p>
            <p> description = models.TextField()</p>
          </div>
          <span className="code-foot">
            Django ORM <span>→</span> SQLite
          </span>
        </div>
        <span className="art-caption">
          {t('From the repository source', 'Từ mã nguồn repository')}
        </span>
      </div>
    )
  if (project.visual === 'chat')
    return (
      <div className="project-art chat-art" aria-hidden="true">
        <div className="rag-browser">
          <div className="mock-browser-bar">
            <i />
            <i />
            <i />
            <span>Sơn Tiến Bảo · RAG</span>
          </div>
          <div className="rag-visual">
            <div className="rag-input">
              <Sparkles size={15} />
              {t('A question, grounded in knowledge.', 'Câu hỏi kết nối với tri thức.')}
            </div>
            <div className="rag-connector" />
            <div className="rag-sources">
              <span>
                <FileCode2 size={16} />
                Keyword
              </span>
              <i>+</i>
              <span>
                <Database size={16} />
                Vector
              </span>
            </div>
            <div className="rag-connector" />
            <div className="rag-result">
              <span>Hybrid RAG</span>
              <span>Gemini × pgvector</span>
            </div>
          </div>
        </div>
        <span className="art-caption">
          {t('Architecture illustration · fork', 'Minh họa kiến trúc · bản fork')}
        </span>
      </div>
    )
  return (
    <div className="project-art code-art" aria-hidden="true">
      <Code2 size={40} />
      <span>{project.tags.join(' / ')}</span>
    </div>
  )
}
