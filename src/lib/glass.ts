/**
 * Bản đồ khúc xạ của một thanh kính bo tròn hai đầu. Mỗi điểm ảnh ghi hướng lệch vào kênh R (ngang) và G (dọc),
 * 128 là không lệch. Ở giữa kính phẳng nên không lệch; trong dải viền, càng sát mép càng lệch nhiều và lệch vào trong,
 * giống ánh sáng đi qua mép cong của một giọt nước.
 */
export function glassMap(width: number, height: number, bevel: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const pen = canvas.getContext('2d')
  if (!pen) return ''
  const image = pen.createImageData(width, height)
  const radius = height / 2
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Điểm gần nhất trên trục giữa của thanh, từ đó suy ra khoảng cách tới mép và hướng ra ngoài.
      const px = x + 0.5
      const py = y + 0.5
      const dx = px - Math.min(width - radius, Math.max(radius, px))
      const dy = py - radius
      const out = Math.hypot(dx, dy) || 1
      const rim = Math.min(1, Math.max(0, 1 - (radius - out) / bevel))
      const bend = 1 - Math.sqrt(1 - rim * rim)
      const at = (y * width + x) * 4
      image.data[at] = 128 - (dx / out) * bend * 127
      image.data[at + 1] = 128 - (dy / out) * bend * 127
      image.data[at + 2] = 128
      image.data[at + 3] = 255
    }
  }
  pen.putImageData(image, 0, 0)
  return canvas.toDataURL()
}
