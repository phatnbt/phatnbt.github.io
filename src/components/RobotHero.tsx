import { useEffect, useRef, useState } from 'react'
import { Box, Layers, RotateCcw } from 'lucide-react'
import type { Locale } from '../data/profile'

type SceneState = 'poster' | 'loading' | 'ready' | 'unavailable'

export function RobotHero({ locale }: { locale: Locale }) {
  const host = useRef<HTMLDivElement>(null)
  const explodedRef = useRef(false)
  const [requested, setRequested] = useState(false)
  const [state, setState] = useState<SceneState>('poster')
  const [exploded, setExploded] = useState(false)
  const en = locale === 'en'

  useEffect(() => {
    const element = host.current
    if (!element || !requested) return
    let active = true
    let dispose: (() => void) | undefined
    setState('loading')
    import('./robotScene')
      .then(({ mountRobot }) => {
        if (!active) return
        dispose = mountRobot(element, {
          exploded: () => explodedRef.current,
          ready: () => {
            if (active) setState('ready')
          },
          unavailable: () => {
            if (active) setState('unavailable')
          },
        })
      })
      .catch(() => {
        if (active) setState('unavailable')
      })
    return () => {
      active = false
      dispose?.()
    }
  }, [requested])

  useEffect(() => {
    const element = host.current
    if (
      !element ||
      matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 700px)')
        .matches ||
      (navigator.hardwareConcurrency || 4) < 4
    )
      return
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (connection?.saveData || typeof WebGL2RenderingContext === 'undefined') return
    let timer: number | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      timer = window.setTimeout(() => setRequested(true), 850)
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <figure className="robot-figure">
      <div className="robot-studio" data-state={state}>
        <img
          src="./images/robot-arm.svg"
          alt={
            en
              ? 'Technical illustration of a robotic arm on a circuit board'
              : 'Minh họa kỹ thuật cánh tay robot trên bo mạch'
          }
          width={720}
          height={620}
          className="robot-poster"
          fetchPriority="high"
        />
        <div ref={host} className="robot-canvas" />
        <div className="robot-annotation" aria-hidden="true">
          <span /> ARM / PCB
        </div>
      </div>
      <figcaption className="robot-caption">
        <span className="robot-model-name">
          {en ? 'Robotic arm · concept' : 'Cánh tay robot · mô hình'}
        </span>
        {state === 'poster' && (
          <button type="button" onClick={() => setRequested(true)}>
            <Box size={15} />
            {en ? 'Enable 3D' : 'Bật 3D'}
          </button>
        )}
        {state === 'loading' && <span role="status">{en ? 'Loading 3D…' : 'Đang tải 3D…'}</span>}
        {state === 'unavailable' && (
          <span role="status">{en ? 'Static view' : 'Hình minh họa'}</span>
        )}
        {state === 'ready' && (
          <button
            type="button"
            aria-pressed={exploded}
            onClick={() => {
              explodedRef.current = !exploded
              setExploded(!exploded)
            }}
          >
            {exploded ? <RotateCcw size={15} /> : <Layers size={15} />}
            {exploded ? (en ? 'Assemble' : 'Lắp lại') : en ? 'Exploded view' : 'Tách lớp'}
          </button>
        )}
      </figcaption>
    </figure>
  )
}
