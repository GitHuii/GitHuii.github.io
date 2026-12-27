import { useState } from 'react'
import { highlights } from '../data/profile'
import { ui } from '../data/ui'
import { useLang } from '../lib/i18n'
import { Picture } from './Picture'
import { StoryViewer } from './StoryViewer'

export function Highlights() {
  const { t } = useLang()
  const [open, setOpen] = useState<string | null>(null)
  const [viewed, setViewed] = useState<string[]>([])
  const story = highlights.find((item) => item.id === open)

  return (
    <>
      <ul className="highlights" aria-label={t(ui.highlights)}>
        {highlights.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-haspopup="dialog"
              data-viewed={viewed.includes(item.id) || undefined}
              onClick={() => {
                setOpen(item.id)
                setViewed((list) => [...new Set([...list, item.id])])
              }}
            >
              <span className="bubble">
                {item.slides[0].photo ? <Picture photo={item.slides[0].photo} sizes="90px" decorative /> : <b aria-hidden>AI</b>}
              </span>
              {t(item.label)}
            </button>
          </li>
        ))}
      </ul>
      {story && <StoryViewer story={story} onClose={() => setOpen(null)} />}
    </>
  )
}
