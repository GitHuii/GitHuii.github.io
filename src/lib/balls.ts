export type Ball = { x: number; y: number; vx: number; vy: number; r: number; turn: number; held: boolean }

const GRAVITY = 2300
const BOUNCE = 0.42
const STEPS = 4

/** Đẩy hai quả đang lồng vào nhau ra và đổi vận tốc theo đường nối tâm. Khối lượng tỉ lệ với diện tích. */
function collide(a: Ball, b: Ball) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const gap = Math.hypot(dx, dy) || 0.01
  const overlap = a.r + b.r - gap
  if (overlap <= 0) return
  const nx = dx / gap
  const ny = dy / gap
  // Quả đang bị giữ coi như nặng vô hạn.
  const ma = a.held ? 0 : 1 / (a.r * a.r)
  const mb = b.held ? 0 : 1 / (b.r * b.r)
  const total = ma + mb
  if (!total) return
  a.x -= (nx * overlap * ma) / total
  a.y -= (ny * overlap * ma) / total
  b.x += (nx * overlap * mb) / total
  b.y += (ny * overlap * mb) / total
  const closing = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
  if (closing >= 0) return
  // Chạm nhẹ thì không nảy, để cả đống nằm yên được.
  const push = (-(1 + (closing < -90 ? BOUNCE : 0)) * closing) / total
  a.vx -= push * nx * ma
  a.vy -= push * ny * ma
  b.vx += push * nx * mb
  b.vy += push * ny * mb
}

/** Tính một khung hình. Sàn ở y = height, hai vách ở x = 0 và x = width, phía trên để hở. Trả về true khi còn chuyển động. */
export function stepBalls(balls: Ball[], width: number, height: number, frame: number) {
  const dt = frame / STEPS
  const before = balls.map((ball) => [ball.x, ball.y])
  for (let step = 0; step < STEPS; step++) {
    for (const ball of balls) {
      if (ball.held) continue
      ball.vy += GRAVITY * dt
      ball.vx *= 1 - 0.35 * dt
      ball.x += ball.vx * dt
      ball.y += ball.vy * dt
    }
    for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) collide(balls[i], balls[j])
    for (const ball of balls) {
      if (ball.x < ball.r) {
        ball.x = ball.r
        ball.vx = Math.abs(ball.vx) * BOUNCE
      } else if (ball.x > width - ball.r) {
        ball.x = width - ball.r
        ball.vx = -Math.abs(ball.vx) * BOUNCE
      }
      if (ball.y > height - ball.r) {
        ball.y = height - ball.r
        ball.vy = ball.vy > 90 ? -ball.vy * BOUNCE : 0
        ball.vx *= 1 - 2.4 * dt
      }
    }
  }
  let moving = false
  balls.forEach((ball, i) => {
    const dx = ball.x - before[i][0]
    ball.turn += dx / ball.r
    if (Math.abs(dx) > 0.04 || Math.abs(ball.y - before[i][1]) > 0.04) moving = true
  })
  return moving
}

/** Hất cả đống lên, mỗi quả một hướng. */
export function tossBalls(balls: Ball[]) {
  for (const ball of balls) {
    ball.vy = -900 - Math.random() * 700
    ball.vx += (Math.random() - 0.5) * 1100
  }
}
