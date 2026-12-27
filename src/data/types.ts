export type Lang = 'vi' | 'en'
export type Text = Record<Lang, string>

export type Credit = { author: string; license: string; url: string }

/** `sample: true` là ảnh minh hoạ, bắt buộc có `credit`. */
export type Photo = {
  src: string
  /** Bản nhỏ cho điện thoại, rộng khoảng 640px. Có thể bỏ trống. */
  small?: string
  smallWidth?: number
  alt: Text
  width: number
  height: number
  /** Điểm cần giữ trong khung khi ảnh bị cắt, theo cú pháp object-position. */
  focus?: string
} & ({ sample: true; credit: Credit } | { sample: false; credit?: Credit })

export type Social = { name: string; url: string }

export type Project = {
  id: 'policymate' | 'captcha' | 'vtc'
  name: string
  summary: Text
  period: string
  metric: { value: Text; label: Text }
  points: Text[]
  stack: string[]
  repo: string
}

export type Game = { name: string; note: Text; link?: { label: string; url: string }; art: Photo & { title: Text } }

export type Job = { role: Text; company: string; period: string; note?: Text; repo?: string }

export type SkillGroup = { name: Text; items: string[] }

/** Một màn hình trong slider hoặc story. Không có ảnh thì hiện `big` thật lớn. */
export type Slide = { tag?: Text; title: Text; text: Text; photo?: Photo; big?: Text }
export type PhotoSlide = Slide & { photo: Photo }

export type Highlight = { id: string; label: Text; slides: Slide[] }

export type Quote = { text: Text; author?: string; source?: Text }
