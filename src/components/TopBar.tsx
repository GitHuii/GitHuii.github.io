import { useEffect, useRef } from 'react'
import { sections, ui } from '../data/ui'
import type { Lang } from '../data/types'
import { followPointer, useActiveSection } from '../lib/hooks'
import { useLang } from '../lib/i18n'
import { Glass } from './Glass'

const observed = ['cong-viec', 'du-an', 'ky-nang', 'ca-phe', 'workout', 'giai-tri', 'so-thich', 'lien-he']
const interestIds = new Set(['ca-phe', 'workout', 'giai-tri'])

const languages: { code: Lang; name: string }[] = [
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'en', name: 'English' },
]

/** Đưa giọt kính tới một mục. Mép đi trước chạy nhanh, mép đi sau chạy chậm nên giọt bị kéo dài khi di chuyển. */
function pour(box: HTMLElement, item?: HTMLElement | null) {
  box.dataset.drop = item ? 'on' : 'off'
  if (!item) return
  const left = item.offsetLeft
  box.dataset.way = left >= parseFloat(box.style.getPropertyValue('--drop-a') || '0') ? 'right' : 'left'
  box.style.setProperty('--drop-a', `${left}px`)
  box.style.setProperty('--drop-b', `${left + item.offsetWidth}px`)
}

/** Không rê chuột thì giọt kính về lại mục đang xem. */
const settle = (box: HTMLElement) => pour(box, box.querySelector<HTMLElement>('[aria-current]')?.parentElement)

export function TopBar() {
  const { lang, setLang, t } = useLang()
  const active = useActiveSection(observed)
  const navActive = active && interestIds.has(active) ? 'so-thich' : active
  const list = useRef<HTMLUListElement>(null)

  // Nền phấn đổi sắc theo phần đang xem, màu của từng phần nằm trong base.css.
  useEffect(() => {
    document.body.dataset.section = active ?? 'top'
  }, [active])

  // Trên điện thoại mục lục cuộn ngang, nên kéo mục đang xem vào tầm nhìn.
  useEffect(() => {
    const box = list.current
    const item = box?.querySelector<HTMLElement>('[aria-current]')
    if (!box || box.scrollWidth <= box.clientWidth) return
    box.scrollTo({ left: item ? item.offsetLeft - (box.clientWidth - item.offsetWidth) / 2 : 0, behavior: 'smooth' })
  }, [navActive, lang])

  useEffect(() => {
    const box = list.current
    if (!box) return
    settle(box)
    // Phông chữ tải xong hoặc đổi cỡ màn hình thì bề rộng các mục đổi theo.
    const observer = new ResizeObserver(() => settle(box))
    for (const item of box.children) observer.observe(item)
    return () => observer.disconnect()
  }, [navActive, lang])

  return (
    <header className="topbar" {...followPointer}>
      <Glass />
      <a className="skip" href="#main">
        {t(ui.skip)}
      </a>
      <a className="brand" href="#top" aria-label={`huii, ${t(ui.top)}`}>
        huii
      </a>
      <nav aria-label={t(ui.nav)}>
        <ul ref={list} onPointerLeave={(event) => settle(event.currentTarget)}>
          {sections.map((section) => (
            <li key={section.id} onPointerEnter={(event) => event.pointerType === 'mouse' && pour(list.current!, event.currentTarget)}>
              <a href={`#${section.id}`} aria-current={navActive === section.id ? 'location' : undefined}>
                {t(section.label)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="lang" role="group" aria-label={t(ui.language)}>
        {languages.map(({ code, name }) => (
          <button key={code} type="button" lang={code} aria-label={name} aria-pressed={lang === code} onClick={() => setLang(code)}>
            {code.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  )
}
