'use client'

import { useEffect, useRef, useCallback } from 'react'

interface MousePosition {
  x: number
  y: number
}

export function MouseSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null)
  const pos = useRef<MousePosition>({ x: -9999, y: -9999 })
  const raf = useRef<number | null>(null)

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t

  const currentPos = useRef<MousePosition>({ x: -9999, y: -9999 })

  const animate = useCallback(() => {
    if (!spotRef.current) { raf.current = requestAnimationFrame(animate); return }
    currentPos.current.x = lerp(currentPos.current.x, pos.current.x, 0.08)
    currentPos.current.y = lerp(currentPos.current.y, pos.current.y, 0.08)
    spotRef.current.style.transform = `translate(${currentPos.current.x}px, ${currentPos.current.y}px)`
    raf.current = requestAnimationFrame(animate)
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const rect = spotRef.current?.parentElement?.getBoundingClientRect()
      if (!rect) return
      pos.current = {
        x: e.clientX - rect.left - 300,
        y: e.clientY - rect.top - 300,
      }
    }
    window.addEventListener('mousemove', handler)
    raf.current = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('mousemove', handler)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [animate])

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 w-[600px] h-[600px] rounded-full"
      style={{
        background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, rgba(37,99,235,0.10) 40%, transparent 75%)',
        filter: 'blur(40px)',
        willChange: 'transform',
      }}
    />
  )
}
