import { skills, skillUses } from '../data/profile'

export type Kind = 'group' | 'skill' | 'use'
export type Node = { id: string; kind: Kind; group: number; x: number; y: number; z: number; links: number[] }

/** Đặt điểm đều trên mặt cầu, làm vị trí ban đầu. */
function onSphere(i: number, total: number, radius: number) {
  const y = 1 - ((i + 0.5) * 2) / total
  const ring = Math.sqrt(1 - y * y)
  const angle = i * Math.PI * (3 - Math.sqrt(5))
  return { x: Math.cos(angle) * ring * radius, y: y * radius, z: Math.sin(angle) * ring * radius }
}

/**
 * Dựng đồ thị từ dữ liệu: nhóm nối với kỹ năng, dự án nối với kỹ năng đã dùng. Các nút đẩy nhau ra còn đường nối
 * kéo lại, lặp vài trăm vòng thì các nhóm tự tách thành cụm. Kết quả luôn giống nhau vì không có số ngẫu nhiên.
 */
export function buildGraph() {
  const nodes: Node[] = []
  const edges: [number, number][] = []
  const link = (a: number, b: number) => {
    edges.push([a, b])
    nodes[a].links.push(b)
    nodes[b].links.push(a)
  }

  skills.forEach((group, g) => nodes.push({ id: group.name.en, kind: 'group', group: g, links: [], ...onSphere(g, skills.length, 0.7) }))
  skills.forEach((group, g) =>
    group.items.forEach((item, i) => {
      const near = onSphere(i, group.items.length, 0.35)
      const hub = nodes[g]
      nodes.push({ id: item, kind: 'skill', group: g, links: [], x: hub.x + near.x, y: hub.y + near.y, z: hub.z + near.z })
      link(g, nodes.length - 1)
    }),
  )
  skillUses.forEach((use, i) => {
    nodes.push({ id: use.name, kind: 'use', group: -1, links: [], ...onSphere(i, skillUses.length, 0.2) })
    const self = nodes.length - 1
    for (const name of use.skills) {
      const skill = nodes.findIndex((node) => node.kind === 'skill' && node.id === name)
      if (skill >= 0) link(self, skill)
    }
  })

  for (let round = 0; round < 260; round++) {
    const heat = 0.05 * (1 - round / 260)
    const move = nodes.map(() => ({ x: 0, y: 0, z: 0 }))
    const push = (a: number, b: number, force: (gap: number) => number) => {
      const dx = nodes[b].x - nodes[a].x
      const dy = nodes[b].y - nodes[a].y
      const dz = nodes[b].z - nodes[a].z
      const gap = Math.hypot(dx, dy, dz) || 0.001
      const f = force(gap) / gap
      move[a].x += dx * f
      move[a].y += dy * f
      move[a].z += dz * f
      move[b].x -= dx * f
      move[b].y -= dy * f
      move[b].z -= dz * f
    }
    for (let a = 0; a < nodes.length; a++) for (let b = a + 1; b < nodes.length; b++) push(a, b, (gap) => -0.035 / (gap * gap + 0.01))
    for (const [a, b] of edges) push(a, b, (gap) => (gap - (nodes[a].kind === 'group' ? 0.42 : 0.7)) * (nodes[b].kind === 'use' || nodes[a].kind === 'use' ? 0.5 : 2.2))
    nodes.forEach((node, i) => {
      const { x, y, z } = move[i]
      const size = Math.hypot(x, y, z) || 1
      const by = Math.min(size, 1) * heat
      node.x += (x / size) * by - node.x * heat * 0.25
      node.y += (y / size) * by - node.y * heat * 0.25
      node.z += (z / size) * by - node.z * heat * 0.25
    })
  }

  const far = Math.max(...nodes.map((node) => Math.hypot(node.x, node.y, node.z)))
  for (const node of nodes) {
    node.x /= far
    node.y /= far
    node.z /= far
  }
  return { nodes, edges }
}
