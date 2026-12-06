import { createContext, useContext, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { useLocation } from 'react-router-dom'

export const VideoSlotContext = createContext<RefObject<HTMLDivElement | null> | null>(null)

export function useVideoSlotRef() {
  const ctx = useContext(VideoSlotContext)
  if (!ctx) throw new Error('useVideoSlotRef must be used within VideoSlotContext.Provider')
  return ctx
}

type Rect = { top: number; left: number; width: number; height: number }

export default function SharedVideo() {
  const slotRef = useVideoSlotRef()
  const location = useLocation()
  const [rect, setRect] = useState<Rect | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const visible = rect !== null
  useLayoutEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (visible) {
      v.play().catch(() => {})
    } else {
      v.pause()
      v.currentTime = 0
    }
  }, [visible])

  useLayoutEffect(() => {
    function measure() {
      const el = slotRef.current
      if (el) {
        const r = el.getBoundingClientRect()
        setRect((prev) =>
          prev && prev.top === r.top && prev.left === r.left && prev.width === r.width && prev.height === r.height
            ? prev
            : { top: r.top, left: r.left, width: r.width, height: r.height },
        )
      } else {
        setRect(null)
      }
    }
    measure()
    window.addEventListener('resize', measure)
    const el = slotRef.current
    const ro = el ? new ResizeObserver(measure) : null
    if (el && ro) ro.observe(el)
    return () => {
      window.removeEventListener('resize', measure)
      ro?.disconnect()
    }
  }, [location.pathname, slotRef])

  return (
    <video
      ref={videoRef}
      src={`${import.meta.env.BASE_URL}GrowingFlowers_last4min_compressed.mp4`}
      autoPlay
      loop
      muted
      playsInline
      className="object-cover"
      style={
        rect
          ? {
              position: 'fixed',
              top: rect.top,
              left: rect.left,
              width: rect.width,
              height: rect.height,
              pointerEvents: 'none',
            }
          : {
              position: 'fixed',
              top: 0,
              left: 0,
              width: 0,
              height: 0,
              opacity: 0,
              pointerEvents: 'none',
            }
      }
    />
  )
}
