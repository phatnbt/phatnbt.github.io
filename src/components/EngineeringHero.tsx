import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useReducedMotion } from 'motion/react'
import { Cpu, Layers3, X, ZoomOut } from 'lucide-react'
import type { Locale } from '../data/profile'
import type { SceneControl } from './ChipScene'
import { CircuitIllustration } from './CircuitIllustration'

const ChipScene = lazy(() => import('./ChipScene'))

class SceneBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { error: boolean }
> {
  state = { error: false }
  static getDerivedStateFromError() {
    return { error: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.error ? null : this.props.children
  }
}

export const chipLayers = [
  {
    code: 'IHS',
    title: { en: 'Heat spreader', vi: 'Nắp tản nhiệt' },
    text: {
      en: 'Spreads heat from the die over a larger contact area for the cooler.',
      vi: 'Phân tán nhiệt từ die lên bề mặt tiếp xúc lớn hơn với bộ làm mát.',
    },
  },
  {
    code: 'DIE',
    title: { en: 'Silicon die', vi: 'Die silicon' },
    text: {
      en: 'The patterned silicon holds the circuits that compute, store and route signals.',
      vi: 'Silicon chứa các mạch xử lý, lưu trữ và định tuyến tín hiệu.',
    },
  },
  {
    code: 'PKG',
    title: { en: 'Package substrate', vi: 'Đế đóng gói' },
    text: {
      en: 'Routes the dense connections from the die to contacts on the package.',
      vi: 'Dẫn các kết nối mật độ cao từ die đến chân tiếp xúc của gói chip.',
    },
  },
  {
    code: 'PCB',
    title: { en: 'Printed circuit board', vi: 'Bo mạch in' },
    text: {
      en: 'Distributes power and carries signals between components on the board.',
      vi: 'Phân phối nguồn và truyền tín hiệu giữa các linh kiện trên bo mạch.',
    },
  },
]

export function ChipStack({
  separation,
  selected = -1,
}: {
  separation: number
  selected?: number
}) {
  return (
    <div className="chip-stack" aria-hidden="true">
      {chipLayers.map((layer, index) => (
        <div
          key={layer.code}
          className={`chip-plane chip-plane-${index}${selected === index ? ' chip-plane-selected' : ''}`}
          style={{
            transform: `translateY(${(index - 1.5) * (16 + separation * 41)}px) rotateX(54deg) rotateZ(-38deg)`,
          }}
        >
          <span>{layer.code}</span>
        </div>
      ))}
    </div>
  )
}

export function EngineeringHero({
  locale,
  requested = false,
}: {
  locale: Locale
  requested?: boolean
}) {
  const t = (en: string, vi: string) => (locale === 'en' ? en : vi)
  const reduced = useReducedMotion()
  const host = useRef<HTMLDivElement>(null)
  const control = useRef<SceneControl>({ x: 0, y: 0, separation: 0 })
  const override = useRef<boolean | null>(null)
  const lowQuality = useRef(false)
  const [available, setAvailable] = useState(false)
  const [active, setActive] = useState(true)
  const [high, setHigh] = useState(false)
  const [canBoost, setCanBoost] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [manual3D, setManual3D] = useState(false)
  const [requested3D, setRequested3D] = useState(requested)
  const [exploded, setExploded] = useState(false)
  const onError = useCallback(() => setFailed(true), [])
  const onReady = useCallback(() => setReady(true), [])
  const onSlow = useCallback(() => {
    lowQuality.current = true
    setHigh(false)
  }, [])
  const onFast = useCallback(() => {
    if (!lowQuality.current) setHigh(true)
  }, [])
  const onSoftware = useCallback(() => {
    setManual3D(true)
    setReady(false)
  }, [])

  useEffect(() => {
    if (reduced || typeof WebGL2RenderingContext === 'undefined' || !host.current) return
    // Wait until the hero is visible before importing any WebGL libraries.
    const element = host.current
    let frame = 0
    let visible = false
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      setActive(visible && !document.hidden)
      if (!visible) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const connection = (navigator as Navigator & { connection?: { saveData: boolean } })
          .connection
        if (connection?.saveData && !requested3D) return
        if (window.matchMedia('(pointer: coarse)').matches) setManual3D(true)
        setCanBoost(
          !lowQuality.current &&
            window.matchMedia('(min-width: 1000px) and (pointer: fine)').matches &&
            (navigator.hardwareConcurrency || 4) >= 6 &&
            ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) >= 6,
        )
        setAvailable(true)
      })
    })
    observer.observe(element)
    const sync = () => setActive(visible && !document.hidden)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [reduced, requested3D])

  const hasScene = available && !failed && !reduced && (!manual3D || requested3D)
  useEffect(() => {
    const hero = host.current?.closest('section')
    if (!hasScene || !hero) return
    let cancelled = false
    let dispose: (() => void) | undefined
    const update = (progress: number) => {
      if (override.current === null) control.current.separation = progress
    }
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)
        const trigger = ScrollTrigger.create({
          trigger: hero,
          start: 'top top',
          end: () => `+=${Math.min(440, hero.clientHeight * 0.52)}`,
          onUpdate: (event) => update(event.progress),
        })
        update(trigger.progress)
        dispose = () => trigger.kill()
      })
      .catch(() => {
        if (cancelled) return
        const scroll = () =>
          update(Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / 440)))
        window.addEventListener('scroll', scroll, { passive: true })
        dispose = () => window.removeEventListener('scroll', scroll)
      })
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [hasScene])
  return (
    <div
      className="engineering-visual"
      ref={host}
      onPointerMove={(event) => {
        if (event.pointerType === 'touch') return
        const bounds = event.currentTarget.getBoundingClientRect()
        control.current.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
        control.current.y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
      }}
      onPointerLeave={() => {
        control.current.x = 0
        control.current.y = 0
      }}
    >
      <div className="scene-caption">
        <Cpu size={15} /> <span>{t('Processor assembly', 'Cấu tạo vi xử lý')}</span>
      </div>
      <div className="scene-atmosphere" aria-hidden="true" />
      {(!hasScene || !ready) && (
        <div className="scene-fallback" aria-hidden="true">
          {exploded ? <ChipStack separation={1} /> : <CircuitIllustration />}
        </div>
      )}
      {hasScene && (
        <div className={`scene-canvas${ready ? ' scene-ready' : ''}`} aria-hidden="true">
          <SceneBoundary onError={onError}>
            <Suspense fallback={null}>
              <ChipScene
                control={control}
                high={high}
                canBoost={canBoost}
                active={active}
                onReady={onReady}
                onError={onError}
                onSlow={onSlow}
                onFast={onFast}
                onSoftware={requested3D ? undefined : onSoftware}
              />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
      <div className="scene-controls">
        {available && manual3D && !requested3D && !failed && !reduced ? (
          <button type="button" onClick={() => setRequested3D(true)}>
            <Cpu size={16} />
            {t('Enable 3D', 'Bật 3D')}
          </button>
        ) : (
          <span>{t('Concept model', 'Mô hình minh họa')}</span>
        )}
        <button
          type="button"
          aria-pressed={exploded}
          onClick={() => {
            const next = !exploded
            setExploded(next)
            override.current = next
            control.current.separation = Number(next)
          }}
        >
          {exploded ? <ZoomOut size={16} /> : <Layers3 size={16} />}
          {exploded ? t('Assemble', 'Lắp lại') : t('Exploded view', 'Tách lớp')}
        </button>
      </div>
    </div>
  )
}

export function BootSequence({ locale }: { locale: Locale }) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(-1)
  useEffect(() => {
    if (reduced || (window.location.hash && window.location.hash !== '#home')) return
    try {
      if (sessionStorage.getItem('engineering:intro')) return
    } catch {
      return
    }
    const timers = [0, 270, 540, 850, 1390].map((delay, index) =>
      window.setTimeout(() => {
        if (index === 0) {
          try {
            sessionStorage.setItem('engineering:intro', 'seen')
          } catch {
            /* Optional preference. */
          }
        }
        setStep(index === 4 ? -1 : index)
      }, delay),
    )
    return () => timers.forEach(window.clearTimeout)
  }, [reduced])
  const [dismissed, setDismissed] = useState(false)
  if (step < 0 || dismissed || reduced) return null
  const messages =
    locale === 'en'
      ? ['INITIALIZING PORTFOLIO...', 'LOADING ENGINEERING MODULES...', 'CONNECTING GITHUB...']
      : ['KHỞI ĐỘNG PORTFOLIO...', 'NẠP MÔ-ĐUN KỸ THUẬT...', 'KẾT NỐI GITHUB...']
  return (
    <aside className="boot-sequence">
      <div aria-hidden="true">
        {step === 3 ? <strong>PHAT.DEV</strong> : <span>{messages[step]}</span>}
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label={locale === 'en' ? 'Skip intro' : 'Bỏ qua mở đầu'}
      >
        <X size={15} />
      </button>
    </aside>
  )
}
