import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import type { Lang, Text } from '../data/types'
import { ui } from '../data/ui'

const KEY = 'huii-lang'

type Value = { lang: Lang; setLang: (lang: Lang) => void; t: (text: Text) => string }

const LangContext = createContext<Value | null>(null)

function savedLang(): Lang {
  try {
    return localStorage.getItem(KEY) === 'en' ? 'en' : 'vi'
  } catch {
    return 'vi'
  }
}

/** Phần đang nằm giữa màn hình, dùng làm mốc để không trôi vị trí khi chữ dài ngắn khác nhau. */
function sectionInView() {
  return [...document.querySelectorAll<HTMLElement>('main section')].find((section) => {
    const box = section.getBoundingClientRect()
    return box.top <= innerHeight / 2 && box.bottom >= innerHeight / 2
  })
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setState] = useState(savedLang)

  const setLang = useCallback((next: Lang) => {
    const anchor = sectionInView()
    const before = anchor?.getBoundingClientRect().top ?? 0
    flushSync(() => setState(next))
    if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: 'instant' })
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Trình duyệt chặn lưu trữ: lựa chọn chỉ giữ trong lần xem này.
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = ui.title[lang]
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: (text: Text) => text[lang] }), [lang, setLang])
  return <LangContext value={value}>{children}</LangContext>
}

export function useLang() {
  const value = useContext(LangContext)
  if (!value) throw new Error('useLang cần nằm trong LangProvider')
  return value
}
