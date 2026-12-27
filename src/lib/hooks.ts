import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent, type RefObject } from 'react'

const motionQuery = '(prefers-reduced-motion: reduce)'

export function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = matchMedia(motionQuery)
      query.addEventListener('change', onChange)
      return () => query.removeEventListener('change', onChange)
    },
    () => matchMedia(motionQuery).matches,
  )
}

/** Id của phần đang nằm giữa màn hình, null khi đang ở phần hồ sơ. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        setActive(ids.find((id) => visible.has(id)) ?? null)
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    for (const id of ids) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [ids])

  return active
}

/** true từ lúc phần tử hiện ra lần đầu. */
export function useSeen<T extends Element>() {
  const [node, ref] = useState<T | null>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (!node || seen) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.35 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, seen])

  return [ref, seen] as const
}

/**
 * Gọi `tick` mỗi khung hình, chỉ khi phần tử đang nằm trên màn hình. `dt` tính bằng giây và bị chặn trên
 * để chuyển động không nhảy vọt khi người xem quay lại tab.
 */
export function useFrame(ref: RefObject<Element | null>, tick: (dt: number, time: number) => void, on = true) {
  const latest = useRef(tick)
  useEffect(() => {
    latest.current = tick
  })

  useEffect(() => {
    const node = ref.current
    if (!node || !on) return
    let frame = 0
    let before = 0
    const loop = (now: number) => {
      latest.current(before ? Math.min((now - before) / 1000, 1 / 30) : 1 / 60, now / 1000)
      before = now
      frame = requestAnimationFrame(loop)
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      before = 0
      if (entry.isIntersecting) frame = requestAnimationFrame(loop)
    })
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [ref, on])
}

/** Gọi `update` khi cuộn hoặc đổi cỡ màn hình, tối đa một lần mỗi khung hình. */
export function useScroll(update: () => void) {
  const latest = useRef(update)
  useEffect(() => {
    latest.current = update
  })

  useEffect(() => {
    let frame = 0
    const ask = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => latest.current())
    }
    ask()
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', ask)
      removeEventListener('resize', ask)
    }
  }, [])
}

/** Ghi vị trí chuột trong khung, từ -1 đến 1, vào biến CSS --mx và --my. Bỏ qua chạm tay. */
export const followPointer = {
  onPointerMove: (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3))
    event.currentTarget.style.setProperty('--my', (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3))
  },
  onPointerLeave: (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.removeProperty('--mx')
    event.currentTarget.style.removeProperty('--my')
  },
}
