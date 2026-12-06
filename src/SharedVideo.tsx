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

  useLayoutEffect(() => {
    function measure() {
      const el = slotRef.current
      if (el) {
        const r = el.getBoundingClientRect()
        setRect({ top: r.top, left: r.left, width: r.width, height: r.height })
      } else {
        setRect(null)
      }
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [location.pathname, slotRef])

  return (
    <video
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
