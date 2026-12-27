import { useRef, type CSSProperties } from 'react'
import type { Quote } from '../data/types'
import { useScroll } from '../lib/hooks'
import { useLang } from '../lib/i18n'

/** Từng chữ sáng dần theo cuộn: --p chạy từ 0 đến 1 khi câu đi từ mép dưới lên giữa màn hình. */
export function QuoteBlock({ quote }: { quote: Quote }) {
  const { t } = useLang()
  const block = useRef<HTMLQuoteElement>(null)
  const words = t(quote.text).split(' ')

  useScroll(() => {
    const node = block.current
    if (!node) return
    const box = node.getBoundingClientRect()
    const progress = (innerHeight * 0.88 - box.top) / (innerHeight * 0.34 + box.height)
    node.style.setProperty('--p', Math.min(1, Math.max(0, progress)).toFixed(3))
  })

  return (
    <figure className="wrap quote">
      <blockquote ref={block} style={{ '--n': words.length } as CSSProperties}>
        <span className="q-mark q-open" aria-hidden>
          “
        </span>
        {words.map((word, i) => (
          <span key={i} className="q-word" style={{ '--i': i } as CSSProperties}>
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
        <span className="q-mark q-close" aria-hidden>
          ”
        </span>
      </blockquote>
      {(quote.author || quote.source) && (
        <figcaption>
          <span className="quote-rule" aria-hidden />
          {quote.author && <span>{quote.author}</span>}
          {quote.author && quote.source && ', '}
          {quote.source && <cite>{t(quote.source)}</cite>}
        </figcaption>
      )}
    </figure>
  )
}
