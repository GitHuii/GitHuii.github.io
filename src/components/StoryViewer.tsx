import { Pause, Play, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import type { Highlight } from '../data/types'
import { ui } from '../data/ui'
import { useReducedMotion } from '../lib/hooks'
import { useLang } from '../lib/i18n'
import { Picture, SampleNote } from './Picture'

const OPEN = 'circle(76% at 50% 50%)'
const SHUT = 'circle(0% at 50% 50%)'

export function StoryViewer({ story, onClose }: { story: Highlight; onClose: () => void }) {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  // Mục cần tới đổi ngay khi bấm, còn hiệu ứng đuổi theo mục mới nhất nên bấm nhanh không bị kẹt.
  const target = useRef(0)
  const busy = useRef(false)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])

  const run = async (from: string, to: string, duration: number) => {
    await stage.current?.animate([{ clipPath: from }, { clipPath: to }], { duration, fill: 'forwards', easing: 'cubic-bezier(.6,0,.2,1)' })
      .finished
  }

  const move = async (by: number) => {
    const next = Math.max(0, target.current + by)
    if (next >= story.slides.length) {
      dialog.current?.close()
      return
    }
    target.current = next
    if (reduced) {
      setIndex(next)
      return
    }
    if (busy.current) return
    busy.current = true
    try {
      let shown = index
      while (shown !== target.current) {
        await run(OPEN, SHUT, 260)
        shown = target.current
        flushSync(() => setIndex(shown))
        await run(SHUT, OPEN, 420)
      }
    } catch {
      // Đóng story giữa chừng thì hiệu ứng bị huỷ, không cần làm gì thêm.
    } finally {
      busy.current = false
    }
  }

  const slide = story.slides[index]

  return (
    <dialog
      ref={dialog}
      className="story"
      aria-label={t(story.label)}
      onClose={() => !dialog.current?.open && onClose()}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') void move(1)
        if (event.key === 'ArrowLeft') void move(-1)
      }}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div className="story-card">
        <div className="story-bars" aria-hidden>
          {story.slides.map((item, i) => (
            <i key={item.title.en} data-state={i < index ? 'done' : i === index ? 'now' : undefined}>
              {i === index && (
                <b
                  key={index}
                  style={{ animationPlayState: paused ? 'paused' : 'running' } as CSSProperties}
                  onAnimationEnd={() => void move(1)}
                />
              )}
            </i>
          ))}
        </div>
        <div className="story-top">
          <p>{t(story.label)}</p>
          {!reduced && (
            <button type="button" onClick={() => setPaused((value) => !value)} aria-label={t(paused ? ui.play : ui.pause)}>
              {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
            </button>
          )}
          <button type="button" onClick={() => dialog.current?.close()} aria-label={t(ui.close)}>
            <X aria-hidden />
          </button>
        </div>
        <div className="story-stage" ref={stage} aria-live="polite">
          {slide.photo && <Picture photo={slide.photo} sizes="(min-width: 700px) 480px, 100vw" />}
          {slide.big && <p className="story-big">{t(slide.big)}</p>}
          <div className="story-text">
            <h2>{t(slide.title)}</h2>
            <p>{t(slide.text)}</p>
            {slide.photo && <SampleNote photo={slide.photo} />}
          </div>
        </div>
        <button type="button" className="story-side" data-side="left" onClick={() => void move(-1)} aria-label={t(ui.previous)} />
        <button type="button" className="story-side" data-side="right" onClick={() => void move(1)} aria-label={t(ui.next)} />
      </div>
    </dialog>
  )
}
