import { Mail } from 'lucide-react'
import { useEffect, useRef, type MouseEvent, type PointerEvent, type ReactNode } from 'react'
import { photos } from '../data/photos'
import { profile } from '../data/profile'
import { ui } from '../data/ui'
import { stepBalls, tossBalls, type Ball } from '../lib/balls'
import { useFrame, useReducedMotion } from '../lib/hooks'
import { useLang } from '../lib/i18n'
import { Picture } from './Picture'
import { shownSocials, SocialIcon } from './SocialLinks'

const LIMIT = 2600
const clamp = (value: number) => Math.max(-LIMIT, Math.min(LIMIT, value))

/** Bóng ảnh dẫn về phần tương ứng của trang. */
const shortcuts = [
  { photo: photos.plates, to: 'workout' },
  { photo: photos.coffeeIced, to: 'ca-phe' },
  { photo: photos.gameKeys, to: 'giai-tri' },
]

/** Hố bóng ghim mạng xã hội: rơi xuống, xếp chồng, kéo và ném được. Tắt chuyển động thì xếp thành hàng. */
export function SocialPit() {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const pit = useRef<HTMLUListElement>(null)
  const balls = useRef<Ball[]>([])
  const asleep = useRef(0)
  const grab = useRef({ ball: -1, pointer: -1, dx: 0, dy: 0, moved: 0, time: 0 })

  // Cỡ bóng do CSS quyết định, nên đo lại khi khung đổi cỡ.
  useEffect(() => {
    const node = pit.current
    if (!node || reduced) return
    const measure = () => {
      const items = [...node.children] as HTMLElement[]
      items.forEach((item, i) => {
        const r = item.offsetWidth / 2
        const known = balls.current[i]
        if (known) {
          known.r = r
          known.x = Math.min(known.x, node.clientWidth - r)
          return
        }
        const column = ((i * 0.382) % 1) * 0.8 + 0.1
        balls.current[i] = { x: column * node.clientWidth, y: -r - i * r * 1.1, vx: (i % 2 ? 1 : -1) * 60, vy: 0, r, turn: 0, held: false }
      })
      balls.current.length = items.length
      asleep.current = 0
    }
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduced])

  useFrame(
    pit,
    (dt) => {
      const node = pit.current
      if (!node || asleep.current > 40) return
      const moving = stepBalls(balls.current, node.clientWidth, node.clientHeight, dt)
      asleep.current = moving || grab.current.ball >= 0 ? 0 : asleep.current + 1
      balls.current.forEach((ball, i) => {
        const style = (node.children[i] as HTMLElement).style
        style.setProperty('--x', `${(ball.x - ball.r).toFixed(1)}px`)
        style.setProperty('--y', `${(ball.y - ball.r).toFixed(1)}px`)
        style.setProperty('--turn', `${ball.turn.toFixed(3)}rad`)
        style.setProperty('--lean', `${Math.max(-22, Math.min(22, ball.vx * 0.03)).toFixed(1)}deg`)
      })
    },
    !reduced,
  )

  const at = (event: PointerEvent) => {
    const box = pit.current!.getBoundingClientRect()
    return { x: event.clientX - box.left, y: event.clientY - box.top }
  }

  const drop = (event: PointerEvent) => {
    const hold = grab.current
    if (hold.pointer !== event.pointerId) return
    const ball = balls.current[hold.ball]
    if (ball) {
      ball.held = false
      if (event.timeStamp - hold.time > 90) ball.vx = ball.vy = 0
    }
    hold.ball = hold.pointer = -1
  }

  const toss = () => {
    asleep.current = 0
    tossBalls(balls.current)
  }

  const items: { key: string; kind: 'link' | 'wait' | 'photo'; content: ReactNode }[] = [
    ...shownSocials.map(({ name, url }) => ({
      key: name,
      kind: url ? ('link' as const) : ('wait' as const),
      content: url ? (
        <a href={url} target="_blank" rel="me noreferrer" draggable={false}>
          <SocialIcon name={name} />
          {name}
          <span className="sr"> ({t(ui.newTab)})</span>
        </a>
      ) : (
        <span>
          <SocialIcon name={name} />
          {name}
          <small>{t(ui.noLink)}</small>
        </span>
      ),
    })),
    {
      key: 'email',
      kind: 'link',
      content: (
        <a href={`mailto:${profile.email}`} draggable={false}>
          <Mail aria-hidden />
          Email
        </a>
      ),
    },
    ...shortcuts.map(({ photo, to }) => ({
      key: to,
      kind: 'photo' as const,
      content: (
        <a href={`#${to}`} draggable={false}>
          <Picture photo={photo} sizes="150px" />
        </a>
      ),
    })),
  ]

  return (
    <div className="pit-box">
      <ul
        className="pit"
        ref={pit}
        data-still={reduced || undefined}
        onPointerMove={(event: PointerEvent<HTMLElement>) => {
          const hold = grab.current
          const ball = balls.current[hold.ball]
          if (hold.pointer !== event.pointerId || !ball) return
          hold.moved += Math.abs(event.movementX) + Math.abs(event.movementY)
          if (hold.moved < 6) return
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId)
          const { x, y } = at(event)
          const dt = Math.max(1, event.timeStamp - hold.time) / 1000
          const nextX = Math.min(event.currentTarget.clientWidth - ball.r, Math.max(ball.r, x - hold.dx))
          const nextY = Math.min(event.currentTarget.clientHeight - ball.r, y - hold.dy)
          ball.held = true
          ball.vx = clamp(ball.vx * 0.5 + ((nextX - ball.x) / dt) * 0.5)
          ball.vy = clamp(ball.vy * 0.5 + ((nextY - ball.y) / dt) * 0.5)
          ball.x = nextX
          ball.y = nextY
          hold.time = event.timeStamp
          asleep.current = 0
        }}
        onPointerUp={drop}
        onPointerCancel={drop}
        onClickCapture={(event: MouseEvent) => {
          if (grab.current.moved < 6) return
          grab.current.moved = 0
          event.preventDefault()
          event.stopPropagation()
        }}
      >
        {items.map((item, i) => (
          <li
            key={item.key}
            data-kind={item.kind}
            onPointerDown={(event) => {
              const ball = balls.current[i]
              if (event.button !== 0 || reduced || !ball) return
              const { x, y } = at(event)
              grab.current = { ball: i, pointer: event.pointerId, dx: x - ball.x, dy: y - ball.y, moved: 0, time: event.timeStamp }
            }}
          >
            {item.content}
          </li>
        ))}
      </ul>
      {!reduced && (
        <p className="pit-hint">
          {t(ui.pitHint)}
          <button type="button" className="button quiet" onClick={toss}>
            {t(ui.toss)}
          </button>
        </p>
      )}
    </div>
  )
}
