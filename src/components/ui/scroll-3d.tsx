'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Scroll3DProps {
  children: React.ReactNode
  className?: string
  /** Horizontal tilt intensity in degrees */
  tilt?: number
  /** Vertical float range in px */
  float?: number
  /** Scale range delta from 1 */
  scaleDelta?: number
}

/**
 * Scroll-linked 3D stage: perspective container + child that
 * rotates/translates as it enters the viewport.
 */
export function Scroll3D({
  children,
  className,
  tilt = 8,
  float = 28,
  scaleDelta = 0.04,
}: Scroll3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const rotateX = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [tilt, 0, 0, -tilt * 0.5])
  const y = useTransform(scrollYProgress, [0, 0.4, 1], [float, 0, -float * 0.4])
  const scale = useTransform(scrollYProgress, [0, 0.4, 1], [1 - scaleDelta, 1, 1 - scaleDelta * 0.5])
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.55, 1, 1, 0.75])

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <div
      ref={ref}
      className={cn('relative [perspective:1400px]', className)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
        className="origin-center"
      >
        {children}
      </motion.div>
    </div>
  )
}

interface ScrollRevealItemProps {
  children: React.ReactNode
  className?: string
  delay?: number
  index?: number
}

/** Staggered list item with subtle 3D entrance on scroll */
export function ScrollRevealItem({
  children,
  className,
  delay = 0,
  index = 0,
}: ScrollRevealItemProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.55,
        delay: delay + index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformPerspective: 1000, transformOrigin: 'top center' }}
    >
      {children}
    </motion.div>
  )
}
