import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'
import { workout } from '../data/profile'
import { ui } from '../data/ui'
import { useFrame, useReducedMotion } from '../lib/hooks'
import { useLang } from '../lib/i18n'
import { Picture, SampleNote } from './Picture'
import { SliderControls } from './SliderControls'

const count = workout.length
const STEP = (Math.PI * 2) / count
const wrap = (value: number) => ((value % count) + count) % count
/** Khoảng cách có dấu theo đường ngắn nhất, từ -count/2 đến count/2. */
const nearest = (value: number) => wrap(value + count / 2) - count / 2

type Speck = { x: number; y: number; vx: number; vy: number; r: number; life: number }

/** Vòng ảnh xoay như bánh tạ: kéo theo vòng tròn, thả ra thì quay theo đà rồi dừng ở mục gần nhất. */
export function Workout() {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const wheel = useRef<HTMLDivElement>(null)
  const hub = useRef<HTMLDivElement>(null)
  const dust = useRef<HTMLCanvasElement>(null)
  const specks = useRef<Speck[]>([])
  // turn: đã quay bao nhiêu mục. goal: mục sẽ dừng, null khi còn đang trôi theo đà.
  const spin = useRef({ turn: 0, speed: 0, goal: 0 as number | null, angle: 0, time: 0, pointer: -1, moved: 0, drawn: NaN })

  const place = () => {
    const { turn } = spin.current
    if (spin.current.drawn === turn) return
    spin.current.drawn = turn
    ;[...(hub.current?.children ?? [])].forEach((spoke, i) => {
      const offset = nearest(i - turn)
      const style = (spoke as HTMLElement).style
      style.setProperty('--o', offset.toFixed(4))
      style.setProperty('--near', Math.max(0, 1 - Math.abs(offset)).toFixed(4))
    })
    setIndex(wrap(Math.round(turn)))
  }

  useEffect(place)

  /** Bụi phấn bay ra tại một điểm trong khung. */
  const puff = (x: number, y: number, amount: number, force: number) => {
    if (reduced) return
    for (let i = 0; i < amount && specks.current.length < 260; i++) {
      const way = Math.random() * Math.PI * 2
      const push = Math.random() * force
      specks.current.push({ x, y, vx: Math.cos(way) * push, vy: Math.sin(way) * push - 30, r: 1 + Math.random() * 3.4, life: 1 })
    }
  }

  const drawDust = (dt: number) => {
    const canvas = dust.current
    const pen = canvas?.getContext('2d')
    if (!canvas || !pen || (!specks.current.length && !canvas.dataset.dirty)) return
    if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }
    pen.clearRect(0, 0, canvas.width, canvas.height)
    for (const speck of specks.current) {
      speck.life -= dt * 1.1
      speck.vx *= 1 - dt * 2.6
      speck.vy = speck.vy * (1 - dt * 2.6) + 60 * dt
      speck.x += speck.vx * dt
      speck.y += speck.vy * dt
      pen.fillStyle = `rgb(214 203 209 / ${Math.max(0, speck.life) * 0.85})`
      pen.beginPath()
      pen.arc(speck.x, speck.y, speck.r * (1.6 - speck.life * 0.6), 0, 7)
      pen.fill()
    }
    specks.current = specks.current.filter((speck) => speck.life > 0)
    if (specks.current.length) canvas.dataset.dirty = 'yes'
    else delete canvas.dataset.dirty
  }

  useFrame(wheel, (dt) => {
    const now = spin.current
    if (now.pointer < 0) {
      if (now.goal === null) {
        now.turn += now.speed * dt
        now.speed *= Math.exp(-2.2 * dt)
        if (Math.abs(now.speed) < 1.1) now.goal = Math.round(now.turn + now.speed * 0.25)
      } else if (now.turn !== now.goal) {
        now.turn += (now.goal - now.turn) * (reduced ? 1 : 1 - Math.exp(-7.5 * dt))
        if (Math.abs(now.goal - now.turn) < 0.002) now.turn = now.goal
      }
    }
    place()
    drawDust(dt)
  })

  const aim = (to: number) => {
    spin.current.goal = to
    spin.current.speed = 0
  }
  const step = (by: number) => aim((spin.current.goal ?? Math.round(spin.current.turn)) + by)
  const go = (to: number) => aim(Math.round(spin.current.turn + nearest(to - spin.current.turn)))

  const angleOf = (event: PointerEvent) => {
    const centre = hub.current!.getBoundingClientRect()
    return Math.atan2(event.clientY - centre.top, event.clientX - centre.left)
  }
  const local = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    return [event.clientX - box.left, event.clientY - box.top] as const
  }

  const release = (event: PointerEvent<HTMLElement>) => {
    const now = spin.current
    if (now.pointer !== event.pointerId) return
    now.pointer = -1
    delete event.currentTarget.dataset.dragging
    // Giữ yên tay trước khi thả thì không còn đà.
    if (event.timeStamp - now.time > 90) now.speed = 0
    now.speed = Math.max(-16, Math.min(16, now.speed))
    now.goal = Math.abs(now.speed) < 1.1 ? Math.round(now.turn) : null
    if (reduced) now.goal = Math.round(now.turn)
  }

  return (
    <section className="section workout" id="workout" aria-labelledby="h-workout">
      <div className="wrap workout-row">
        <div className="workout-side">
          <div className="workout-head">
            <h3 id="h-workout" className="chapter-kicker">
              02 · Workout
            </h3>
            <span className="workout-count" aria-hidden>
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>
          <div className="stack" aria-live="polite">
            {workout.map((slide, i) => (
              <div key={slide.title.en} data-on={i === index || undefined} aria-hidden={i !== index}>
                {slide.tag && <p className="workout-tag">{t(slide.tag)}</p>}
                <h4>{t(slide.title)}</h4>
                <p className="workout-copy">{t(slide.text)}</p>
                <SampleNote photo={slide.photo} />
              </div>
            ))}
          </div>
          <SliderControls labels={workout.map((slide) => t(slide.title))} index={index} step={step} go={go} />
        </div>
        <div
          ref={wheel}
          className="wheel"
          style={{ '--count': count } as CSSProperties}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={t(ui.workoutSlider)}
          onKeyDown={(event: KeyboardEvent) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
            event.preventDefault()
            step(event.key === 'ArrowRight' ? 1 : -1)
          }}
          onPointerDown={(event: PointerEvent<HTMLElement>) => {
            if (event.button !== 0) return
            Object.assign(spin.current, { pointer: event.pointerId, angle: angleOf(event), time: event.timeStamp, speed: 0, moved: 0 })
            puff(...local(event), 26, 170)
          }}
          onPointerMove={(event: PointerEvent<HTMLElement>) => {
            const now = spin.current
            if (now.pointer !== event.pointerId) return
            const angle = angleOf(event)
            const by = -Math.atan2(Math.sin(angle - now.angle), Math.cos(angle - now.angle)) / STEP
            const dt = Math.max(1, event.timeStamp - now.time) / 1000
            now.angle = angle
            now.time = event.timeStamp
            now.moved += Math.abs(event.movementX) + Math.abs(event.movementY)
            if (now.moved < 6) return
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId)
            event.currentTarget.dataset.dragging = ''
            now.turn += by
            now.speed = now.speed * 0.6 + (by / dt) * 0.4
            puff(...local(event), 1, 60)
          }}
          onPointerUp={release}
          onPointerCancel={release}
          // Thả tay sau khi kéo không được tính là bấm vào ảnh.
          onClickCapture={(event: MouseEvent) => spin.current.moved >= 6 && event.stopPropagation()}
        >
          <div className="hub" ref={hub}>
            {workout.map((slide, i) => (
              <div key={slide.title.en} className="spoke" data-on={i === index || undefined}>
                <div className="plate" onClick={() => go(i)} aria-hidden={i !== index}>
                  <Picture photo={slide.photo} sizes="(min-width: 900px) 400px, 260px" />
                </div>
              </div>
            ))}
          </div>
          <canvas ref={dust} aria-hidden />
        </div>
      </div>
    </section>
  )
}
