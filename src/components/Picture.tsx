import { useState } from 'react'
import type { Photo } from '../data/types'
import { useLang } from '../lib/i18n'
import { ui } from '../data/ui'

type Props = { photo: Photo; sizes: string; className?: string; eager?: boolean; decorative?: boolean }

export function Picture({ photo, sizes, className = '', eager = false, decorative = false }: Props) {
  const { t } = useLang()
  const [failed, setFailed] = useState<string>()

  return (
    <img
      className={`photo ${className}`}
      src={photo.src}
      srcSet={photo.small ? `${photo.small} ${photo.smallWidth ?? 640}w, ${photo.src} ${photo.width}w` : undefined}
      sizes={photo.small ? sizes : undefined}
      alt={decorative ? '' : t(photo.alt)}
      width={photo.width}
      height={photo.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      style={{ objectPosition: photo.focus }}
      data-failed={failed === photo.src || undefined}
      onError={() => setFailed(photo.src)}
    />
  )
}

/** Nhãn bắt buộc cho ảnh minh hoạ. Ảnh thật của chủ trang thì không hiện gì. */
export function SampleNote({ photo, className = '' }: { photo: Photo; className?: string }) {
  const { t } = useLang()
  if (!photo.sample) return null
  return (
    <small className={`sample ${className}`}>
      {t(ui.sample)} {t(ui.by)} {photo.credit.author}
    </small>
  )
}
