import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ui } from '../data/ui'
import { useLang } from '../lib/i18n'

/** Bấm thì sao chép `text`. `spoken` là câu đầy đủ cho trình đọc màn hình khi nhãn nhìn thấy quá ngắn. */
export function CopyButton({ text, label, spoken }: { text: string; label: string; spoken?: string }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2400)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      // Trình duyệt chặn sao chép: nội dung vẫn hiện trên trang để chọn bằng tay.
    }
  }

  return (
    <button type="button" className="button quiet" onClick={() => void copy()}>
      {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
      <span aria-live="polite">
        {copied ? t(ui.copied) : label}
        {!copied && spoken && <span className="sr"> ({spoken})</span>}
      </span>
    </button>
  )
}
