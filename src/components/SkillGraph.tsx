import { useEffect, useRef, type PointerEvent } from 'react'
import { useFrame, useReducedMotion } from '../lib/hooks'
import type { buildGraph } from '../lib/graph'

/** Màu của từng nhóm kỹ năng, dùng chung cho nút trong đồ thị và chấm trong danh sách. */
export const groupColors = ['#5f86b8', '#c4727f', '#8d78bd', '#6d9a73', '#bf8d4f']
const INK = '#2b2833'
const PAPER = '248 246 246'

type Props = { graph: ReturnType<typeof buildGraph>; labels: string[]; picked: number | null; onPick: (node: number | null) => void }

/** Đồ thị 3D vẽ bằng canvas 2D: xoay điểm, chiếu phối cảnh rồi vẽ từ xa đến gần. */
export function SkillGraph({ graph, labels, picked, onPick }: Props) {
  const reduced = useReducedMotion()
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = useRef({ yaw: 0.5, pitch: 0.18, vyaw: 0, vpitch: 0, pointer: -1, x: 0, y: 0, moved: 0, time: 0, hover: -1, lit: 0 })
  const spots = useRef<{ x: number; y: number; z: number; r: number }[]>([])
  /** Độ rõ hiện tại của từng chữ, và chữ đang nằm bên trái nút hay bên phải. Nhớ lại để chữ không nhấp nháy. */
  const shown = useRef<number[]>([])
  const side = useRef<boolean[]>([])
  const focus = picked

  // Chọn một nút thì xoay để nút đó ra phía trước.
  const aim = useRef<{ yaw: number; pitch: number } | null>(null)
  useEffect(() => {
    if (focus === null) {
      aim.current = null
      return
    }
    const { x, y, z } = graph.nodes[focus]
    const now = view.current
    const yaw = Math.atan2(x, z)
    const turns = Math.round((now.yaw - yaw) / (Math.PI * 2))
    aim.current = { yaw: yaw + turns * Math.PI * 2, pitch: Math.max(-0.9, Math.min(0.9, Math.atan2(y, Math.hypot(x, z)) * 0.7)) }
    now.vyaw = now.vpitch = 0
  }, [focus, graph])

  useFrame(canvas, (dt) => {
    const node = canvas.current
    const pen = node?.getContext('2d')
    if (!node || !pen) return
    const width = node.clientWidth
    const height = node.clientHeight
    const ratio = Math.min(devicePixelRatio, 2)
    if (node.width !== Math.round(width * ratio) || node.height !== Math.round(height * ratio)) {
      node.width = Math.round(width * ratio)
      node.height = Math.round(height * ratio)
    }

    const now = view.current
    if (now.pointer < 0) {
      if (aim.current) {
        const pull = reduced ? 1 : 1 - Math.exp(-5 * dt)
        now.yaw += (aim.current.yaw - now.yaw) * pull
        now.pitch += (aim.current.pitch - now.pitch) * pull
      } else {
        now.yaw += now.vyaw * dt
        now.pitch = Math.max(-1.1, Math.min(1.1, now.pitch + now.vpitch * dt))
        const rest = reduced || now.hover >= 0 ? 0 : 0.14
        now.vyaw += (rest - now.vyaw) * (1 - Math.exp(-1.8 * dt))
        now.vpitch *= Math.exp(-2.4 * dt)
      }
    }

    const cy = Math.cos(now.yaw)
    const sy = Math.sin(now.yaw)
    const cp = Math.cos(now.pitch)
    const sp = Math.sin(now.pitch)
    // Phối cảnh phóng điểm gần tối đa 1,09 lần, nên chừa lề để xoay hướng nào cũng không bị cắt.
    const size = Math.min(width * 0.43, height * 0.44)
    const small = width < 560
    spots.current = graph.nodes.map((item) => {
      const x = item.x * cy - item.z * sy
      const depth = item.x * sy + item.z * cy
      const y = item.y * cp - depth * sp
      const z = item.y * sp + depth * cp
      const scale = 2.6 / (2.6 - z)
      const base = item.kind === 'group' ? 13 : item.kind === 'use' ? 10 : 6.5
      return { x: width / 2 + x * size * scale, y: height / 2 + y * size * scale, z, r: base * scale * (small ? 0.8 : 1) }
    })

    const active = focus ?? (now.hover >= 0 ? now.hover : null)
    // lit chạy từ 0 đến 1 để phần không liên quan mờ đi từ từ.
    now.lit += ((active === null ? 0 : 1) - now.lit) * (reduced ? 1 : 1 - Math.exp(-9 * dt))
    const near = active === null ? null : new Set([active, ...graph.nodes[active].links])
    const fade = (on: boolean) => (on || !near ? 1 : 1 - now.lit * 0.86)

    pen.setTransform(ratio, 0, 0, ratio, 0, 0)
    pen.clearRect(0, 0, width, height)
    pen.lineCap = 'round'
    for (const [a, b] of graph.edges) {
      const from = spots.current[a]
      const to = spots.current[b]
      const on = active !== null && (a === active || b === active)
      const depth = (from.z + to.z) / 4 + 0.5
      const use = graph.nodes[a].kind === 'use'
      pen.globalAlpha = on ? 0.95 : (0.14 + depth * 0.36) * fade(false)
      pen.strokeStyle = use ? INK : groupColors[graph.nodes[b].group]
      pen.lineWidth = on ? 2.4 : use ? 1 : 1.4
      pen.setLineDash(use ? [2, 5] : [])
      pen.beginPath()
      pen.moveTo(from.x, from.y)
      pen.lineTo(to.x, to.y)
      pen.stroke()
    }
    pen.setLineDash([])

    const order = graph.nodes.map((_, i) => i).sort((a, b) => spots.current[a].z - spots.current[b].z)
    pen.textBaseline = 'middle'
    for (const i of order) {
      const item = graph.nodes[i]
      const spot = spots.current[i]
      const on = near?.has(i) ?? false
      const depth = spot.z / 2 + 0.5
      pen.globalAlpha = (0.4 + depth * 0.6) * fade(on)
      pen.fillStyle = item.kind === 'use' ? INK : groupColors[item.group]
      pen.beginPath()
      if (item.kind === 'use') pen.roundRect(spot.x - spot.r, spot.y - spot.r, spot.r * 2, spot.r * 2, spot.r * 0.45)
      else pen.arc(spot.x, spot.y, spot.r * (i === active ? 1.35 : 1), 0, 7)
      pen.fill()

    }

    // Chữ vẽ sau cùng, nút quan trọng được giữ chỗ trước. Chữ nào đè lên chữ đã có thì mờ dần rồi ẩn.
    const rank = (i: number) => (i === active ? 4 : near?.has(i) ? 3 : graph.nodes[i].kind === 'skill' ? 0 : 2) + spots.current[i].z / 2
    const taken = graph.nodes.flatMap((item, i) => {
      const { x, y, r } = spots.current[i]
      return item.kind === 'skill' || (near && !near.has(i)) ? [] : [{ x: x - r, y: y - r, wide: r * 2, tall: r * 2 }]
    })
    pen.lineJoin = 'round'
    pen.lineWidth = 4
    pen.strokeStyle = `rgb(${PAPER} / 0.85)`
    pen.fillStyle = INK
    for (const i of graph.nodes.map((_, n) => n).sort((a, b) => rank(b) - rank(a))) {
      const spot = spots.current[i]
      const on = near?.has(i) ?? false
      const strong = graph.nodes[i].kind !== 'skill'
      const depth = spot.z / 2 + 0.5
      const font = (strong ? (small ? 13 : 16) : small ? 12 : 14) * (0.86 + depth * 0.2)
      pen.font = `${strong || on ? 600 : 500} ${font}px 'Be Vietnam Pro', sans-serif`
      const wide = pen.measureText(labels[i]).width
      const tall = font * 1.25
      const sides = [spot.x + spot.r + 7, spot.x - spot.r - 7 - wide]
      if (side.current[i]) sides.reverse()
      const y = spot.y - tall / 2
      const at = sides.findIndex(
        (x) => x > 2 && x + wide < width - 2 && taken.every((box) => x > box.x + box.wide || x + wide < box.x || y > box.y + box.tall || y + tall < box.y),
      )
      // Khi không ai đè lên thì chữ của kỹ năng ở nửa sau quả cầu vẫn mờ đi để thấy chiều sâu.
      const want = at < 0 ? 0 : on ? 1 : (strong ? 0.6 + depth * 0.4 : Math.min(1, Math.max(0, 0.45 + spot.z))) * fade(false)
      shown.current[i] ??= 0
      shown.current[i] += (want - shown.current[i]) * (reduced ? 1 : 1 - Math.exp((at < 0 ? -34 : -10) * dt))
      if (at >= 0) {
        if (at) side.current[i] = !side.current[i]
        taken.push({ x: sides[at], y, wide, tall })
      }
      if (shown.current[i] < 0.03) continue
      const x = at < 0 ? sides[0] : sides[at]
      pen.globalAlpha = shown.current[i]
      pen.strokeText(labels[i], x, spot.y)
      pen.fillText(labels[i], x, spot.y)
    }
    pen.globalAlpha = 1
  })

  const find = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - box.left
    const y = event.clientY - box.top
    let best = -1
    let score = Infinity
    spots.current.forEach((spot, i) => {
      const gap = Math.hypot(spot.x - x, spot.y - y) - spot.r
      // Hai nút gần nhau thì ưu tiên nút ở phía trước.
      if (gap < (event.pointerType === 'mouse' ? 12 : 20) && gap - spot.z * 8 < score) {
        best = i
        score = gap - spot.z * 8
      }
    })
    return best
  }

  const release = (event: PointerEvent<HTMLCanvasElement>, tap: boolean) => {
    const now = view.current
    if (now.pointer !== event.pointerId) return
    now.pointer = -1
    if (event.timeStamp - now.time > 90) now.vyaw = now.vpitch = 0
    if (!tap || now.moved >= 6) return
    const hit = find(event)
    onPick(hit < 0 || hit === picked ? null : hit)
  }

  return (
    <canvas
      ref={canvas}
      className="graph"
      aria-hidden
      onPointerDown={(event) => {
        if (event.button !== 0) return
        Object.assign(view.current, { pointer: event.pointerId, x: event.clientX, y: event.clientY, moved: 0, time: event.timeStamp, vyaw: 0, vpitch: 0 })
      }}
      onPointerMove={(event) => {
        const now = view.current
        if (now.pointer !== event.pointerId) {
          now.hover = event.pointerType === 'mouse' ? find(event) : -1
          event.currentTarget.style.cursor = now.hover >= 0 ? 'pointer' : ''
          return
        }
        const dx = event.clientX - now.x
        const dy = event.clientY - now.y
        const dt = Math.max(1, event.timeStamp - now.time) / 1000
        now.x = event.clientX
        now.y = event.clientY
        now.time = event.timeStamp
        now.moved += Math.abs(dx) + Math.abs(dy)
        if (now.moved < 6) return
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId)
        aim.current = null
        const turn = 3.4 / event.currentTarget.clientWidth
        now.yaw -= dx * turn
        now.pitch = Math.max(-1.1, Math.min(1.1, now.pitch - dy * turn))
        now.vyaw = now.vyaw * 0.6 - ((dx * turn) / dt) * 0.4
        now.vpitch = now.vpitch * 0.6 - ((dy * turn) / dt) * 0.4
      }}
      onPointerUp={(event) => release(event, true)}
      onPointerCancel={(event) => release(event, false)}
      onPointerLeave={() => (view.current.hover = -1)}
    />
  )
}
