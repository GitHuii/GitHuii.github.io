import { useEffect, useId, useRef, useState } from 'react'
import { glassMap } from '../lib/glass'

// Chỉ trình duyệt nhân Chromium bẻ cong được nền bằng bộ lọc SVG. Safari và Firefox dùng kính mờ khai báo trong CSS.
const canBend = 'userAgentData' in navigator

/** Độ lệch lớn nhất ở mép cho ba kênh màu. Lệch hơi khác nhau nên mép kính tách màu nhẹ như kính thật. */
const BEND = [58, 52, 46]
const CHANNELS = ['1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0']

/** Lớp kính lỏng phủ kín phần tử cha (phần tử cha cần có position). */
export function Glass() {
  const id = useId()
  const pane = useRef<HTMLSpanElement>(null)
  const [size, setSize] = useState<{ width: number; height: number; map: string }>()

  useEffect(() => {
    const node = pane.current
    if (!node || !canBend) return
    const observer = new ResizeObserver(() => {
      const width = node.offsetWidth
      const height = node.offsetHeight
      if (width && height) setSize({ width, height, map: glassMap(width, height, height * 0.42) })
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <span className="glass" ref={pane} aria-hidden style={size && { backdropFilter: `url(#${id}) saturate(1.7)` }}>
      {size && (
        <svg width="0" height="0">
          <filter id={id} filterUnits="userSpaceOnUse" x="0" y="0" width={size.width} height={size.height} colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="soft" />
            <feImage href={size.map} x="0" y="0" width={size.width} height={size.height} preserveAspectRatio="none" result="map" />
            {BEND.map((scale, i) => (
              <feDisplacementMap key={scale} in="soft" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" result={`bent${i}`} />
            ))}
            {CHANNELS.map((values, i) => (
              <feColorMatrix key={values} in={`bent${i}`} values={values} result={`tone${i}`} />
            ))}
            <feBlend in="tone0" in2="tone1" mode="screen" result="two" />
            <feBlend in="two" in2="tone2" mode="screen" />
          </filter>
        </svg>
      )}
    </span>
  )
}
