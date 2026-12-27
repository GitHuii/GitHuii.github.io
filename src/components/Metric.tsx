import type { Project } from '../data/types'

/** Con số cuộn từ 0 lên khi `on`. Trình đọc màn hình đọc nguyên giá trị. */
export function RollNumber({ value, on }: { value: string; on: boolean }) {
  return (
    <span className="roll" data-on={on || undefined}>
      <span className="sr">{value}</span>
      <span aria-hidden>
        {[...value].map((char, i) =>
          /\d/.test(char) ? (
            <span key={i} className="digit" style={{ '--n': char, '--i': i } as React.CSSProperties}>
              <span>
                {Array.from({ length: 10 }, (_, n) => (
                  <b key={n}>{n}</b>
                ))}
              </span>
            </span>
          ) : (
            <span key={i}>{char}</span>
          ),
        )}
      </span>
    </span>
  )
}

const TOTAL = 549
const CORRECT = 536
const PER_ROW = 25

function Dots() {
  return (
    <svg viewBox="0 0 250 220">
      {Array.from({ length: TOTAL }, (_, i) => (
        <circle
          key={i}
          cx={(i % PER_ROW) * 10 + 5}
          cy={Math.floor(i / PER_ROW) * 10 + 5}
          r={i < CORRECT ? 3.1 : 2.4}
          className={i < CORRECT ? 'fill' : 'miss'}
          style={{ '--at': Math.floor(i / PER_ROW) / 22 } as React.CSSProperties}
        />
      ))}
    </svg>
  )
}

function Ring() {
  return (
    <svg viewBox="0 0 220 220">
      <circle cx="110" cy="110" r="88" className="track" />
      <circle cx="110" cy="110" r="88" className="arc" pathLength="100" strokeDasharray="96.8 100" transform="rotate(-90 110 110)" />
    </svg>
  )
}

function Bars() {
  return (
    <div className="bars">
      {[
        { name: 'Pearson', value: 0.702 },
        { name: 'Spearman', value: 0.699 },
      ].map((bar) => (
        <div key={bar.name}>
          <span>{bar.name}</span>
          <i style={{ '--w': bar.value } as React.CSSProperties} />
        </div>
      ))}
    </div>
  )
}

/** Hình vẽ từ số liệu thật của từng dự án: 96,8%, 536/549 ảnh, và hai hệ số tương quan trên thang 0 đến 1. */
export function ProjectVisual({ id }: { id: Project['id'] }) {
  if (id === 'captcha') return <Dots />
  if (id === 'vtc') return <Bars />
  return <Ring />
}
