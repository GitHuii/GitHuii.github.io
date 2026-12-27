import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { ui } from '../data/ui'
import { useLang } from '../lib/i18n'

const COLUMNS = 9
const ROWS = 3
const squares = Array.from({ length: COLUMNS * ROWS }, (_, i) =>
  Math.hypot((i % COLUMNS) - (COLUMNS - 1) / 2, Math.floor(i / COLUMNS) - (ROWS - 1) / 2),
)

/** Khi rê chuột, lưới ô vuông nở dần từ giữa nút ra hai bên. */
export function EmailButton() {
  const { t } = useLang()
  return (
    <a className="button solid" href={`mailto:${profile.email}`}>
      <span className="squares" aria-hidden>
        {squares.map((distance, i) => (
          <i key={i} style={{ transitionDelay: `${Math.round(distance * 38)}ms` }} />
        ))}
      </span>
      <Mail aria-hidden />
      <span>{t(ui.email)}</span>
    </a>
  )
}
