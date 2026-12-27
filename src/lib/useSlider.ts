import { useCallback, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react'

const DRAG_START = 6
const DRAG_ENOUGH = 44

/**
 * Trạng thái dùng chung cho các slider vòng lặp. `turn` cộng dồn không giới hạn để vòng quay
 * luôn đi đường ngắn nhất; `index` là mục đang chọn. Khi kéo, biến CSS --drag giữ quãng kéo (px).
 */
export function useSlider(count: number) {
  const [turn, setTurn] = useState(0)
  const index = ((turn % count) + count) % count
  const drag = useRef({ id: -1, x: 0, moved: false })

  const step = useCallback((by: number) => setTurn((value) => value + by), [])

  const go = useCallback(
    (to: number) =>
      setTurn((value) => {
        const current = ((value % count) + count) % count
        let by = to - current
        if (by > count / 2) by -= count
        if (by < -count / 2) by += count
        return value + by
      }),
    [count],
  )

  const end = (event: PointerEvent<HTMLElement>, commit: boolean) => {
    if (drag.current.id !== event.pointerId) return
    const distance = event.clientX - drag.current.x
    drag.current.id = -1
    event.currentTarget.style.removeProperty('--drag')
    delete event.currentTarget.dataset.dragging
    if (commit && drag.current.moved && Math.abs(distance) > DRAG_ENOUGH) step(distance < 0 ? 1 : -1)
  }

  const bind = {
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      step(event.key === 'ArrowRight' ? 1 : -1)
    },
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (event.button !== 0) return
      drag.current = { id: event.pointerId, x: event.clientX, moved: false }
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (drag.current.id !== event.pointerId) return
      const distance = event.clientX - drag.current.x
      if (!drag.current.moved) {
        if (Math.abs(distance) < DRAG_START) return
        drag.current.moved = true
        event.currentTarget.setPointerCapture(event.pointerId)
        event.currentTarget.dataset.dragging = ''
      }
      event.currentTarget.style.setProperty('--drag', String(Math.round(distance)))
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => end(event, true),
    onPointerCancel: (event: PointerEvent<HTMLElement>) => end(event, false),
    // Thả tay sau khi kéo không được tính là một lần bấm vào thẻ.
    onClickCapture: (event: MouseEvent<HTMLElement>) => {
      if (!drag.current.moved) return
      drag.current.moved = false
      event.stopPropagation()
      event.preventDefault()
    },
  }

  return { index, step, go, bind }
}
