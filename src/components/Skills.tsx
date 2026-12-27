import { useMemo, useState, type CSSProperties } from 'react'
import { skills, skillUses } from '../data/profile'
import { ui } from '../data/ui'
import { buildGraph } from '../lib/graph'
import { useLang } from '../lib/i18n'
import { groupColors, SkillGraph } from './SkillGraph'

/**
 * Đồ thị kéo xoay được. Bên dưới chỉ có một hàng nhóm, bấm nhóm nào thì mở kỹ năng của nhóm đó, nên thêm bao nhiêu
 * kỹ năng trang cũng không dài ra. Hàng này cũng là cách dùng đồ thị bằng bàn phím và trình đọc màn hình.
 */
export function Skills() {
  const { t } = useLang()
  const [graph] = useState(buildGraph)
  const [picked, setPicked] = useState<number | null>(null)
  const labels = useMemo(() => graph.nodes.map((node) => (node.kind === 'group' ? t(skills[node.group].name) : node.id)), [graph, t])
  const node = picked === null ? null : graph.nodes[picked]
  const near = node ? new Set(node.links) : null
  const use = node?.kind === 'use' ? skillUses.find((item) => item.name === node.id) : null
  const names = node?.kind === 'group' ? skills[node.group].items : node?.kind === 'skill' ? [node.id] : []
  const uses = skillUses.filter((item) => item.skills.some((name) => names.includes(name)))

  // Nhóm đang mở suy ra từ nút đang chọn. Nhớ nhóm mở gần nhất để lúc đóng lại chữ không biến mất trước khi khung khép.
  const open = node && node.kind !== 'use' ? node.group : null
  const [last, setLast] = useState(0)
  if (open !== null && open !== last) setLast(open)

  return (
    <section className="wrap section" id="ky-nang" aria-labelledby="h-ky-nang">
      <h2 id="h-ky-nang">{t({ vi: 'Kỹ năng', en: 'Skills' })}</h2>
      <div className="graph-box">
        <SkillGraph graph={graph} labels={labels} picked={picked} onPick={setPicked} />
        <div className="graph-note" aria-live="polite">
          {node ? (
            <>
              <h3>{labels[picked!]}</h3>
              {!use && (
                <p>
                  {node.kind === 'skill' ? t(skills[node.group].name) : `${names.length} ${t(ui.skillCount)}`}
                  {uses.length > 0 && (
                    <>
                      . {t(ui.usedIn)}{' '}
                      {uses.map((item, i) => (
                        <span key={item.name}>
                          {i > 0 && ', '}
                          <a href={`#${item.to}`}>{item.name}</a>
                        </span>
                      ))}
                    </>
                  )}
                </p>
              )}
              {use && (
                <p>
                  {use.skills.join(', ')}. <a href={`#${use.to}`}>{t(ui.goTo)}</a>
                </p>
              )}
            </>
          ) : (
            <p>{t(ui.graphHint)}</p>
          )}
        </div>
      </div>
      <div className="skill-groups">
        {skills.map((group, g) => (
          <button
            key={group.name.en}
            type="button"
            style={{ '--dot': groupColors[g] } as CSSProperties}
            aria-expanded={open === g}
            aria-controls="skill-list"
            onClick={(event) => {
              setPicked(picked === g ? null : g)
              // Trên điện thoại hàng nhóm vuốt ngang, nên kéo nhóm vừa bấm vào trọn tầm nhìn.
              event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
            }}
          >
            {t(group.name)}
          </button>
        ))}
      </div>
      <div className="skill-list" id="skill-list" data-open={open !== null || undefined} inert={open === null} style={{ '--dot': groupColors[last] } as CSSProperties}>
        <ul aria-label={t(skills[last].name)}>
          {graph.nodes[last].links.map((index) => (
            <li key={index}>
              {/* Bấm lại kỹ năng đang chọn thì quay về cả nhóm, danh sách vẫn mở. */}
              <button type="button" aria-pressed={picked === index} data-near={near?.has(index) || undefined} onClick={() => setPicked(picked === index ? last : index)}>
                {labels[index]}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
