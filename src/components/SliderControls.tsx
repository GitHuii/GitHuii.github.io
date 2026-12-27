import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ui } from '../data/ui'
import { useLang } from '../lib/i18n'

type Props = { labels: string[]; index: number; step: (by: number) => void; go: (to: number) => void }

export function SliderControls({ labels, index, step, go }: Props) {
  const { t } = useLang()
  return (
    <div className="controls">
      <button type="button" className="round" onClick={() => step(-1)} aria-label={t(ui.previous)}>
        <ChevronLeft aria-hidden />
      </button>
      <button type="button" className="round" onClick={() => step(1)} aria-label={t(ui.next)}>
        <ChevronRight aria-hidden />
      </button>
      <div className="marks">
        {labels.map((label, i) => (
          <button key={label} type="button" onClick={() => go(i)} aria-label={label} aria-current={i === index || undefined} />
        ))}
      </div>
    </div>
  )
}
