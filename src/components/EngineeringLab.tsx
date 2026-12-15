import { useState, type FormEvent } from 'react'
import { ArrowDownUp, Cpu, Database, GitBranch, RotateCcw, Waves } from 'lucide-react'
import { projects, type Locale } from '../data/profile'
import { ChipStack, chipLayers } from './EngineeringHero'
import { Reveal } from './Reveal'

const samples = [7, 3, 9, 2, 6, 4, 8, 1]

function sortingFrames() {
  const values = [...samples]
  const frames = [{ values: [...values], pair: [-1, -1], sorted: 0 }]
  for (let end = values.length - 1; end >= 1; end--) {
    for (let index = 0; index < end; index++) {
      if (values[index] > values[index + 1]) {
        ;[values[index], values[index + 1]] = [values[index + 1], values[index]]
      }
      frames.push({
        values: [...values],
        pair: [index, index + 1],
        sorted: values.length - 1 - end,
      })
    }
  }
  frames.push({ values: [...values], pair: [-1, -1], sorted: values.length })
  return frames
}

const frames = sortingFrames()
const hashIndex = (key: number) => ((key % 7) + 7) % 7
const demos = ['chip', 'sorting', 'hash', 'wave'] as const

export function EngineeringLab({ locale }: { locale: Locale }) {
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  const [demo, setDemo] = useState<(typeof demos)[number]>('chip')
  const [separation, setSeparation] = useState(100)
  const [layer, setLayer] = useState(1)
  const [sortStep, setSortStep] = useState(0)
  const [keys, setKeys] = useState([10, 24, 18])
  const [key, setKey] = useState('')
  const [hashNote, setHashNote] = useState<{ kind: 'insert' | 'duplicate'; key: number }>()
  const [frequency, setFrequency] = useState(3)
  const frame = frames[sortStep]
  const labels = [
    t('CPU layers', 'Các lớp CPU'),
    t('Sorting', 'Sắp xếp'),
    t('Hash table', 'Bảng băm'),
    t('Waveform', 'Dạng sóng'),
  ]
  const icons = [Cpu, ArrowDownUp, Database, Waves]
  const insertKey = (event: FormEvent) => {
    event.preventDefault()
    const value = Number(key)
    if (
      key.trim() === '' ||
      !Number.isSafeInteger(value) ||
      Math.abs(value) > 999 ||
      keys.length >= 21
    )
      return
    if (keys.includes(value)) {
      setHashNote({ kind: 'duplicate', key: value })
      return
    }
    setKeys([...keys, value])
    setHashNote({ kind: 'insert', key: value })
    setKey('')
  }

  return (
    <section id="simulations" className="container section engineering-lab">
      <Reveal>
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t('Interactive learning', 'Học qua tương tác')}</span>
            <h2>
              Engineering Lab<span className="heading-dot">.</span>
            </h2>
            <p>
              {t(
                'Four educational demos for exploring hardware, data structures and signals.',
                'Bốn demo minh họa về phần cứng, cấu trúc dữ liệu và tín hiệu.',
              )}
            </p>
          </div>
        </div>
        <div className="lab-console">
          <div
            className="lab-tabs"
            role="group"
            aria-label={t('Choose an experiment', 'Chọn thí nghiệm')}
          >
            {demos.map((id, index) => {
              const Icon = icons[index]
              return (
                <button
                  type="button"
                  key={id}
                  aria-pressed={demo === id}
                  onClick={() => setDemo(id)}
                >
                  <Icon size={17} />
                  {labels[index]}
                </button>
              )
            })}
          </div>
          {demo === 'chip' && (
            <div className="lab-workbench">
              <div className="lab-display">
                <ChipStack separation={separation / 100} selected={layer} />
              </div>
              <div className="lab-instrument">
                <label htmlFor="separation">
                  {t('Layer separation', 'Khoảng cách giữa các lớp')} <output>{separation}%</output>
                </label>
                <input
                  id="separation"
                  type="range"
                  min="0"
                  max="100"
                  value={separation}
                  onChange={(event) => setSeparation(event.currentTarget.valueAsNumber)}
                />
                <div
                  className="layer-select"
                  role="group"
                  aria-label={t('Select a layer', 'Chọn lớp')}
                >
                  {chipLayers.map((item, index) => (
                    <button
                      type="button"
                      key={item.code}
                      aria-label={`${item.code} · ${item.title[locale]}`}
                      aria-pressed={layer === index}
                      onClick={() => setLayer(index)}
                    >
                      {item.code}
                    </button>
                  ))}
                </div>
                <h3>{chipLayers[layer].title[locale]}</h3>
                <p aria-live="polite">{chipLayers[layer].text[locale]}</p>
              </div>
            </div>
          )}
          {demo === 'sorting' && (
            <div className="lab-workbench">
              <div className="lab-display">
                <div
                  className="sort-bars"
                  role="img"
                  aria-label={`${t('Array', 'Mảng')}: ${frame.values.join(', ')}`}
                >
                  {frame.values.map((value, index) => (
                    <div
                      key={index}
                      className={
                        frame.pair.includes(index)
                          ? 'bar-comparing'
                          : index >= frame.values.length - frame.sorted
                            ? 'bar-complete'
                            : ''
                      }
                      style={{ height: `${value * 10 + 10}%` }}
                    >
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lab-instrument">
                <h3>Bubble sort</h3>
                <p>
                  {t(
                    'Compare adjacent values and swap when they are out of order. Each pass places one value in its final position.',
                    'So sánh hai giá trị liền kề và đổi chỗ nếu sai thứ tự. Sau mỗi lượt, một giá trị về đúng vị trí.',
                  )}
                </p>
                <label htmlFor="sort-step">
                  {t('Comparison step', 'Bước so sánh')}{' '}
                  <output>
                    {sortStep}/{frames.length - 1}
                  </output>
                </label>
                <input
                  id="sort-step"
                  type="range"
                  min="0"
                  max={frames.length - 1}
                  value={sortStep}
                  onChange={(event) => setSortStep(event.currentTarget.valueAsNumber)}
                />
                <div className="lab-actions">
                  <button
                    type="button"
                    className="button button-secondary"
                    onClick={() => setSortStep(0)}
                  >
                    <RotateCcw size={15} />
                    {t('Reset', 'Đặt lại')}
                  </button>
                  <button
                    type="button"
                    className="button button-primary"
                    disabled={sortStep === frames.length - 1}
                    onClick={() => setSortStep(Math.min(frames.length - 1, sortStep + 1))}
                  >
                    {t('Next step', 'Bước tiếp')}
                  </button>
                </div>
                <a
                  href={`#/project/${projects.find((project) => project.category === 'algorithms')?.id}`}
                  className="lab-project-link"
                >
                  {t(
                    'Related work: C++ sorting benchmark',
                    'Dự án liên quan: benchmark sắp xếp C++',
                  )}
                </a>
              </div>
            </div>
          )}
          {demo === 'hash' && (
            <div className="lab-workbench">
              <div className="lab-display">
                <ol className="hash-buckets">
                  {Array.from({ length: 7 }, (_, index) => (
                    <li key={index}>
                      <span>{index}</span>
                      <div>
                        {keys
                          .filter((value) => hashIndex(value) === index)
                          .map((value) => (
                            <code key={value}>{value}</code>
                          ))}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="lab-instrument">
                <h3>{t('Hashing with chaining', 'Băm với chuỗi liên kết')}</h3>
                <p>
                  {t(
                    'Map an integer to one of seven buckets. Keys that share an index stay in the same bucket.',
                    'Ánh xạ số nguyên vào một trong bảy ngăn. Các khóa trùng chỉ số được giữ trong cùng ngăn.',
                  )}
                </p>
                <form onSubmit={insertKey} className="hash-form">
                  <label htmlFor="hash-key">{t('Integer key', 'Khóa số nguyên')}</label>
                  <div>
                    <input
                      id="hash-key"
                      type="number"
                      min="-999"
                      max="999"
                      step="1"
                      required
                      value={key}
                      onChange={(event) => setKey(event.currentTarget.value)}
                    />
                    <button
                      type="submit"
                      className="button button-primary"
                      disabled={keys.length >= 21}
                    >
                      {t('Insert', 'Thêm')}
                    </button>
                  </div>
                </form>
                <p role="status">
                  {keys.length >= 21
                    ? t(
                        'Demo limit: 21 keys. Reset to continue.',
                        'Demo tối đa 21 khóa. Đặt lại để tiếp tục.',
                      )
                    : hashNote?.kind === 'duplicate'
                      ? t(`Key ${hashNote.key} already exists.`, `Khóa ${hashNote.key} đã tồn tại.`)
                      : hashNote
                        ? t(
                            `Key ${hashNote.key} → bucket ${hashIndex(hashNote.key)}`,
                            `Khóa ${hashNote.key} → ngăn ${hashIndex(hashNote.key)}`,
                          )
                        : 'h(k) = k mod 7'}
                </p>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => {
                    setKeys([10, 24, 18])
                    setKey('')
                    setHashNote(undefined)
                  }}
                >
                  <RotateCcw size={15} />
                  {t('Reset', 'Đặt lại')}
                </button>
              </div>
            </div>
          )}
          {demo === 'wave' && (
            <div className="lab-workbench">
              <div
                className="lab-display wave-display"
                role="img"
                aria-label={t(
                  `Sine wave with ${frequency} cycles`,
                  `Sóng sin có ${frequency} chu kỳ`,
                )}
              >
                <div className="wave-axis" />
                <svg viewBox="0 0 400 170" aria-hidden="true">
                  <polyline
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    points={Array.from(
                      { length: 161 },
                      (_, i) =>
                        `${i * 2.5},${85 + Math.sin((i / 160) * Math.PI * 2 * frequency) * 50}`,
                    ).join(' ')}
                  />
                </svg>
              </div>
              <div className="lab-instrument">
                <h3>{t('Frequency and wave cycles', 'Tần số và số chu kỳ')}</h3>
                <p>
                  {t(
                    'Increase the frequency to fit more wave cycles into the same one-second window.',
                    'Tăng tần số để có nhiều chu kỳ hơn trong cùng khoảng thời gian một giây.',
                  )}
                </p>
                <label htmlFor="wave-frequency">
                  {t('Frequency', 'Tần số')} <output>{frequency} Hz</output>
                </label>
                <input
                  id="wave-frequency"
                  type="range"
                  min="1"
                  max="12"
                  value={frequency}
                  onChange={(event) => setFrequency(event.currentTarget.valueAsNumber)}
                />
              </div>
            </div>
          )}
        </div>
        <p className="lab-note">
          <GitBranch size={14} />
          {t(
            'Educational simulations with simplified models and sample data.',
            'Mô phỏng kiến thức bằng mô hình đơn giản hóa và dữ liệu mẫu.',
          )}
        </p>
      </Reveal>
    </section>
  )
}
