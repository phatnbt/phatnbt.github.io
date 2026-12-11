import { useRef, useState } from 'react'
import type { Locale } from '../data/profile'

export function ContributionCalendar({
  days,
  locale,
}: {
  days: { date: string; level: number }[]
  locale: Locale
}) {
  const [selected, setSelected] = useState(days.length - 1)
  const [hovered, setHovered] = useState<number>()
  const elements = useRef<(HTMLButtonElement | null)[]>([])
  const day = days[hovered ?? selected]
  const date = new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'vi-VN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
  const label = (entry: typeof day) =>
    `${date.format(new Date(entry.date))} · ${locale === 'en' ? 'Activity level' : 'Mức hoạt động'} ${entry.level}/4`
  const months = days
    .map((entry, index) => ({ ...entry, index }))
    .filter(
      (entry, index) => index === 0 || entry.date.slice(0, 7) !== days[index - 1].date.slice(0, 7),
    )
    .filter((_, index) => index % 2 === 0)
  return (
    <div className="contribution-inspector">
      <div className="calendar-scroll">
        <div className="calendar-months" aria-hidden="true">
          {months.map((month) => (
            <span
              key={month.date}
              style={{ left: `${Math.min((month.index / days.length) * 100, 94)}%` }}
            >
              {new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'vi-VN', {
                month: 'short',
                timeZone: 'UTC',
              }).format(new Date(month.date))}
            </span>
          ))}
        </div>
        <div
          className="calendar-grid interactive-calendar"
          role="group"
          aria-label={
            locale === 'en'
              ? 'Contribution calendar. Use arrow keys to move between dates.'
              : 'Lịch đóng góp. Dùng phím mũi tên để đổi ngày.'
          }
          onPointerLeave={() => setHovered(undefined)}
          onKeyDown={(event) => {
            const shifts: Record<string, number> = {
              ArrowUp: -1,
              ArrowDown: 1,
              ArrowLeft: -7,
              ArrowRight: 7,
            }
            const shift = shifts[event.key]
            if (shift === undefined) return
            event.preventDefault()
            const next = Math.max(0, Math.min(days.length - 1, selected + shift))
            elements.current[next]?.focus()
          }}
        >
          {days.map((entry, index) => (
            <button
              key={entry.date}
              ref={(element) => {
                elements.current[index] = element
              }}
              type="button"
              aria-label={label(entry)}
              aria-pressed={index === selected}
              tabIndex={index === selected ? 0 : -1}
              className={`contribution-day level-${entry.level}`}
              style={{ '--level': entry.level } as React.CSSProperties}
              onClick={() => setSelected(index)}
              onFocus={() => {
                setSelected(index)
                setHovered(undefined)
              }}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHovered(index)
              }}
            />
          ))}
        </div>
      </div>
      <p className="calendar-readout">{label(day)}</p>
    </div>
  )
}
