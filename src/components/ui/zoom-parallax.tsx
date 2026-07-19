'use client'

import { useEffect, useState, type RefObject } from 'react'

function useParallaxScale(ref: RefObject<HTMLElement | null>) {
  const [scale, setScale] = useState(1)

  useEffect(() => {
    let rafId = 0

    const update = () => {
      const el = ref.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const scrolled = Math.max(0, -rect.top)
      const scrollRange = Math.max(rect.height * 0.7, window.innerHeight * 0.55)
      const progress = Math.min(1, scrolled / scrollRange)
      // Stronger zoom: 1 → 1.14
      setScale(1 + progress * 0.14)
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafId)
    }
  }, [ref])

  return scale
}

interface ZoomParallaxProps {
  sectionRef: RefObject<HTMLElement | null>
}

export function ZoomParallax({ sectionRef }: ZoomParallaxProps) {
  const scale = useParallaxScale(sectionRef)

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex w-full items-center justify-center overflow-hidden select-none"
    >
      <div
        className="parallax-text flex w-full flex-col items-center justify-center"
        style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
      >
        {/* ELION — massive, edge to edge */}
        <span
          className="font-display block w-full text-center font-black uppercase tracking-tighter"
          style={{
            fontSize: 'clamp(5.5rem, 22vw, 28rem)',
            lineHeight: 0.82,
            letterSpacing: '-0.06em',
            background: 'linear-gradient(180deg, rgba(248,247,244,0.52) 0%, rgba(26,86,219,0.28) 60%, rgba(124,58,237,0.12) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          ELION
        </span>
        <span
          className="font-display block w-full text-center font-black uppercase"
          style={{
            fontSize: 'clamp(2.2rem, 8.5vw, 11rem)',
            lineHeight: 0.92,
            letterSpacing: '0.24em',
            background: 'linear-gradient(180deg, rgba(248,247,244,0.32) 0%, rgba(26,86,219,0.18) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          STUDIO
        </span>
      </div>
    </div>
  )
}