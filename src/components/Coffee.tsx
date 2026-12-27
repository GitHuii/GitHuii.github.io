import { useRef, useState, type PointerEvent } from 'react'
import { flushSync } from 'react-dom'
import { coffee } from '../data/profile'
import type { Photo } from '../data/types'
import { ui } from '../data/ui'
import { useFrame, useReducedMotion } from '../lib/hooks'
import { useLang } from '../lib/i18n'
import { SampleNote } from './Picture'

const W = 700
const H = 640
const FULL = 1000
/** Bán kính các giọt nối đuôi nhau. Giọt đầu bám theo chuột, giọt sau đuổi giọt trước. */
const DROPS = [104, 82, 66, 50, 36, 24]
/** Có tay trên ảnh thì các giọt phồng lên bấy nhiêu lần, để xem được nhiều ảnh bên dưới. */
const GROW = 1.9

type Cup = 'hot' | 'iced'
const other = (cup: Cup): Cup => (cup === 'hot' ? 'iced' : 'hot')

/** Ảnh dọc đặt trong khung ngang: giữ phần có ly, tính từ `focus` của ảnh. */
function CupImage({ photo }: { photo: Photo }) {
  const height = (W * photo.height) / photo.width
  const at = parseFloat(photo.focus?.split(' ')[1] ?? '50') / 100
  return <image href={photo.src} width={W} height={height} y={(H - height) * at} preserveAspectRatio="none" />
}

/** Hai ly chồng lên nhau, vệt loang theo tay mở ra ly bên dưới. */
export function Coffee() {
  const { lang, t } = useLang()
  const reduced = useReducedMotion()
  const [choice, setChoice] = useState<Cup>('hot')
  const [base, setBase] = useState<Cup>('hot')
  const svg = useRef<SVGSVGElement>(null)
  const flood = useRef<SVGCircleElement>(null)
  const drops = useRef<SVGGElement>(null)
  const spread = useRef(0)
  const size = useRef(1)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const trail = useRef(DROPS.map(() => ({ x: W * 0.72, y: H * 0.4 })))
  const shown = reduced ? choice : base

  useFrame(
    svg,
    (dt, time) => {
      // Không có tay thì vệt loang tự trôi chậm, để người xem biết là chạm được.
      const goal = pointer.current ?? { x: W * (0.6 + 0.24 * Math.sin(time * 0.5)), y: H * (0.46 + 0.24 * Math.sin(time * 0.83)) }
      size.current += ((pointer.current ? GROW : 1) - size.current) * (1 - Math.exp(-dt * 7))
      trail.current.forEach((drop, i) => {
        const lead = i ? trail.current[i - 1] : goal
        const pull = 1 - Math.exp(-dt * (i ? 11 : pointer.current ? 14 : 2.4))
        drop.x += (lead.x - drop.x) * pull
        drop.y += (lead.y - drop.y) * pull
        const circle = drops.current?.children[i]
        circle?.setAttribute('r', (DROPS[i] * size.current).toFixed(1))
        circle?.setAttribute('cx', (drop.x + Math.sin(time * 1.7 + i * 2) * 9).toFixed(1))
        circle?.setAttribute('cy', (drop.y + Math.cos(time * 1.4 + i * 1.6) * 9).toFixed(1))
      })

      const want = choice === base ? 0 : FULL
      if (spread.current === want) return
      spread.current = want
        ? Math.min(FULL, spread.current + (260 + spread.current * 3.4) * dt)
        : Math.max(0, spread.current - (260 + spread.current * 3.4) * dt)
      flood.current?.setAttribute('r', spread.current.toFixed(1))
      if (spread.current < FULL) return
      // Đã phủ kín: ly mới thành ảnh nền và vệt phủ về 0 trong cùng một khung hình, mắt không thấy gì đổi.
      spread.current = 0
      flushSync(() => setBase(choice))
    },
    !reduced,
  )

  const point = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    pointer.current = { x: ((event.clientX - box.left) / box.width) * W, y: ((event.clientY - box.top) / box.height) * H }
  }

  const pick = (cup: Cup) => {
    if (cup === choice) return
    setChoice(cup)
    if (reduced) setBase(cup)
    else if (spread.current === 0) {
      flood.current?.setAttribute('cx', trail.current[0].x.toFixed(1))
      flood.current?.setAttribute('cy', trail.current[0].y.toFixed(1))
    }
  }

  return (
    <section className="wrap section coffee" id="ca-phe" aria-labelledby="h-ca-phe">
      <div className="coffee-text">
        <p className="chapter-kicker">01 · {t({ vi: 'Cà phê', en: 'Coffee' })}</p>
        <h3 id="h-ca-phe" className="coffee-heading">
          {t(coffee.title)}
        </h3>
        <p className="coffee-lead">{t(coffee.text)}</p>
        <ul className="coffee-notes" aria-label={t(coffee.title)}>
          {coffee.notes[lang].map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <div className="pick" role="group" aria-label={t(coffee.title)} data-at={choice}>
          {(['hot', 'iced'] as const).map((cup) => (
            <button key={cup} type="button" aria-pressed={choice === cup} onClick={() => pick(cup)}>
              {t(ui[cup])}
            </button>
          ))}
        </div>
        <div className="stack coffee-mode" aria-live="polite">
          {(['hot', 'iced'] as const).map((cup) => (
            <div key={cup} data-on={cup === choice || undefined} aria-hidden={cup !== choice}>
              <p className="coffee-mode-title">{t(coffee.modes[cup].title)}</p>
              <p>{t(coffee.modes[cup].text)}</p>
            </div>
          ))}
        </div>
        {!reduced && <p className="coffee-hint">{t(ui.coffeeHint)}</p>}
        <SampleNote photo={coffee[choice]} />
      </div>
      <div className="frame coffee-photo">
        <svg
          ref={svg}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={t(coffee[choice].alt)}
          onPointerMove={point}
          onPointerDown={point}
          onPointerLeave={() => (pointer.current = null)}
          onPointerCancel={() => (pointer.current = null)}
        >
          <defs>
            <filter id="goo" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="13" />
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" />
            </filter>
            <mask id="spill" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <g ref={drops} filter="url(#goo)" fill="#fff">
                {DROPS.map((radius) => (
                  <circle key={radius} r={radius} cx={W * 0.72} cy={H * 0.4} />
                ))}
              </g>
              <circle ref={flood} key={base} r="0" fill="#fff" />
            </mask>
          </defs>
          <CupImage photo={coffee[shown]} />
          {!reduced && (
            <g mask="url(#spill)">
              <CupImage photo={coffee[other(shown)]} />
            </g>
          )}
        </svg>
      </div>
    </section>
  )
}
