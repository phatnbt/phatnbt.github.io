import { useEffect, useRef, useState } from 'react'
import { Search, FileCode2, Command } from 'lucide-react'
import { projects, type Locale } from '../data/profile'
import { normalize } from '../lib/ui'

export function CommandPalette({
  open,
  onClose,
  locale,
  onTheme,
  onLocale,
}: {
  open: boolean
  onClose: () => void
  locale: Locale
  onTheme: () => void
  onLocale: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  useEffect(() => {
    if (open) {
      setQuery('')
      dialog.current?.showModal()
      requestAnimationFrame(() => input.current?.focus())
    } else dialog.current?.close()
  }, [open])
  const commands = [
    ...[
      ['work', t('Explore projects', 'Khám phá dự án')],
      ['research', t('Research and certificates', 'Nghiên cứu và chứng nhận')],
      ['about', t('About Phát', 'Giới thiệu Phát')],
      ['toolkit', t('Engineering toolkit', 'Bộ công cụ kỹ thuật')],
      ['lab', t('Engineering Lab', 'Phòng thí nghiệm')],
      ['github', t('GitHub activity', 'Hoạt động GitHub')],
      ['contact', t('Get in touch', 'Kết nối')],
    ].map(([id, label]) => ({
      id,
      label,
      type: t('Navigate', 'Điều hướng'),
      action: () => {
        window.location.hash = id
      },
    })),
    {
      id: 'theme',
      label: t('Toggle light / dark theme', 'Đổi giao diện sáng / tối'),
      type: t('Appearance', 'Giao diện'),
      action: onTheme,
    },
    {
      id: 'locale',
      label: t('Switch to Vietnamese', 'Chuyển sang tiếng Anh'),
      type: t('Language', 'Ngôn ngữ'),
      action: onLocale,
    },
    ...projects.map((project) => ({
      id: project.id,
      label: project.title,
      type: t('Project', 'Dự án'),
      action: () => {
        window.location.hash = `/project/${project.id}`
      },
    })),
  ].filter((item) => normalize(`${item.label} ${item.type}`).includes(normalize(query)))
  return (
    <dialog
      ref={dialog}
      className="command-dialog"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      aria-labelledby="palette-heading"
      onKeyDown={(event) => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
        event.preventDefault()
        const options = Array.from(
          dialog.current?.querySelectorAll<HTMLButtonElement>('.command-result') ?? [],
        )
        if (!options.length) return
        const index = options.indexOf(document.activeElement as HTMLButtonElement)
        options[
          (index + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length
        ]?.focus()
      }}
    >
      <div className="command-content">
        <div className="command-input">
          <Search size={19} />
          <label className="sr-only" id="palette-heading" htmlFor="command-query">
            {t('Search commands and projects', 'Tìm lệnh và dự án')}
          </label>
          <input
            id="command-query"
            ref={input}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('Where would you like to go?', 'Bạn muốn khám phá điều gì?')}
          />
          <button aria-label={t('Close command palette', 'Đóng bảng lệnh')} onClick={onClose}>
            <kbd>esc</kbd>
          </button>
        </div>
        <div className="command-results">
          {commands.length ? (
            commands.map((command) => (
              <button
                className="command-result"
                key={command.id}
                onClick={() => {
                  command.action()
                  onClose()
                }}
              >
                <span>
                  {command.type === t('Project', 'Dự án') ? (
                    <FileCode2 size={16} />
                  ) : (
                    <Command size={16} />
                  )}{' '}
                  {command.label}
                </span>
                <span>{command.type}</span>
              </button>
            ))
          ) : (
            <p className="command-empty">
              {t('No matching commands.', 'Không tìm thấy lệnh phù hợp.')}
            </p>
          )}
        </div>
        <div className="command-help">
          <span>↑ ↓ {t('to navigate', 'để di chuyển')}</span>
          <span>↵ {t('to select', 'để chọn')}</span>
          <span>esc {t('to close', 'để đóng')}</span>
        </div>
      </div>
    </dialog>
  )
}
