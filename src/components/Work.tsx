import { ChevronDown } from 'lucide-react'
import { useState, type CSSProperties, type PointerEvent } from 'react'
import { jobs, school } from '../data/profile'
import { ui } from '../data/ui'
import { useSeen } from '../lib/hooks'
import { useLang } from '../lib/i18n'

type Entry = { place: string; role: string; note?: string; period: string; repo?: string }

const FIRST = 2022
const LAST = 2027
const years = Array.from({ length: LAST - FIRST }, (_, i) => FIRST + i)
const share = (year: number) => ((year - FIRST) / (LAST - FIRST)) * 100

/** "09/2026 - 12/2026" hoặc "2022 - 2026" thành vị trí trên thước năm. Tháng và năm cuối tính trọn. */
function span(period: string) {
  const [from, to = from] = period.split(' - ').map((part) => part.split('/').map(Number))
  const start = from.length > 1 ? from[1] + (from[0] - 1) / 12 : from[0]
  const end = to.length > 1 ? to[1] + to[0] / 12 : to[0] + 1
  return { '--from': `${share(start)}%`, '--long': `${share(end) - share(start)}%` } as CSSProperties
}

/** Màu tràn vào từ mép chuột đi qua và rút ra theo mép chuột rời đi. */
const enterFrom = (event: PointerEvent<HTMLElement>) => {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.dataset.side = event.clientY < box.top + box.height / 2 ? 'top' : 'bottom'
}

/** Mỗi nơi một hàng: tên lớn, vai trò, thời gian và thước năm mỏng. Năm chỉ ghi một lần ở cuối, mô tả bấm mới mở. */
export function Work() {
  const { t } = useLang()
  const [list, seen] = useSeen<HTMLOListElement>()
  const [open, setOpen] = useState<string | null>(null)
  const entries: Entry[] = [
    ...jobs.map((job) => ({ place: job.company, role: t(job.role), note: job.note && t(job.note), period: job.period, repo: job.repo })),
    { place: school.short, role: t(school.field), note: t(school.name), period: school.period },
  ]

  return (
    <section className="wrap section" id="cong-viec" aria-labelledby="h-cong-viec">
      <h2 id="h-cong-viec">{t(ui.workTitle)}</h2>
      <ol className="work" ref={list} data-seen={seen || undefined}>
        {entries.map((entry, i) => {
          const more = Boolean(entry.note || entry.repo)
          const shown = open === entry.place
          return (
            <li key={entry.place} data-open={shown || undefined} style={{ '--i': i } as CSSProperties} onPointerEnter={enterFrom} onPointerLeave={enterFrom}>
              <h3>
                {more ? (
                  <button type="button" aria-expanded={shown} aria-controls={`viec-${i}`} onClick={() => setOpen(shown ? null : entry.place)}>
                    {entry.place}
                    <ChevronDown aria-hidden />
                  </button>
                ) : (
                  entry.place
                )}
              </h3>
              <p className="lead">{entry.role}</p>
              <p className="when">{entry.period}</p>
              {more && (
                <div className="work-more" id={`viec-${i}`} inert={!shown}>
                  <div>
                    {entry.note && <p>{entry.note}</p>}
                    {entry.repo && (
                      <p>
                        <a href={entry.repo} target="_blank" rel="noreferrer">
                          {t(ui.source)}
                          <span className="sr"> ({t(ui.newTab)})</span>
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              )}
              <div className="ruler" style={span(entry.period)} aria-hidden>
                <i />
              </div>
            </li>
          )
        })}
      </ol>
      <div className="years" aria-hidden>
        {years.map((year) => (
          <span key={year}>{year}</span>
        ))}
      </div>
    </section>
  )
}
