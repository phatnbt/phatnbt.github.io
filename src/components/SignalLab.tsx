import { useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import type { Locale } from '../data/profile'

const bits = [1, 0, 1, 0, 0, 1, 0, 1]
const lastEdge = bits.length * 2
const stepWidth = 25
const clockPath = `h${stepWidth}v-16h${stepWidth}v16`.repeat(bits.length)
const dataPath = bits
  .map((bit, index) => {
    const previous = index === 0 ? 0 : bits[index - 1]
    return `${bit === previous ? '' : `v${(previous - bit) * 16}`}h${stepWidth * 2}`
  })
  .join(' ')

export function SignalLab({ locale }: { locale: Locale }) {
  const [edge, setEdge] = useState(0)
  const en = locale === 'en'
  const sampledCount = Math.min(bits.length, Math.ceil(edge / 2))
  const received = bits.slice(0, sampledCount).reduce((word, bit) => (word << 1) | bit, 0)
  return (
    <article className="signal-lab" aria-labelledby="signal-title">
      <div className="signal-lead">
        <p className="eyebrow">SPI · MODE 0</p>
        <h3 id="signal-title">
          {en ? 'Follow a byte across the PCB' : 'Theo dõi một byte trên PCB'}
        </h3>
        <p>
          {en
            ? 'Step through the clock edges. The receiver samples MOSI on each rising edge and stores the byte most-significant bit first.'
            : 'Bước qua từng cạnh xung. Thiết bị nhận đọc MOSI ở cạnh lên và lưu bit có trọng số cao trước.'}
        </p>
        <div className="signal-controls">
          <button
            type="button"
            className="lab-button lab-button-solid"
            disabled={edge === lastEdge}
            onClick={() => setEdge((previous) => previous + 1)}
          >
            {en ? 'Step clock' : 'Bước xung nhịp'} <ArrowRight size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="lab-button lab-button-quiet"
            disabled={edge === 0}
            onClick={() => setEdge(0)}
          >
            <RotateCcw size={14} aria-hidden="true" /> {en ? 'Reset' : 'Đặt lại'}
          </button>
        </div>
      </div>
      <div className="signal-scope">
        <div className="signal-readout">
          <span>
            MOSI <strong>0xA5</strong>
          </span>
          <span role="status">
            {en ? 'Received' : 'Đã nhận'}{' '}
            <strong>{`0x${received.toString(16).padStart(2, '0').toUpperCase()}`}</strong>{' '}
            <span>({sampledCount}/8)</span>
          </span>
        </div>
        <svg
          viewBox="0 0 480 128"
          role="img"
          aria-label={
            en
              ? 'SPI timing diagram for chip select, clock and MOSI'
              : 'Sơ đồ thời gian SPI cho tín hiệu chọn chip, xung nhịp và MOSI'
          }
        >
          <text x="8" y="29">
            CS
          </text>
          <text x="8" y="65">
            SCK
          </text>
          <text x="8" y="103">
            MOSI
          </text>
          <path d="M57 21h8v10h400v-10h8" className="scope-select" />
          <path d={`M65 69${clockPath}`} className="scope-clock" />
          <path d={`M65 107${dataPath}`} className="scope-data" />
          {edge > 0 && <path d={`M${65 + edge * stepWidth} 9v112`} className="scope-marker" />}
        </svg>
      </div>
    </article>
  )
}
