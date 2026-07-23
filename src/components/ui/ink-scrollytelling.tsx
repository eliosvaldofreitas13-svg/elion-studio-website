'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface InkScrollytellingProps {
  children: React.ReactNode;
  className?: string;
}

export function InkScrollytelling({ children, className = "" }: InkScrollytellingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    restDelta: 0.001,
  });

  // Ink Press -> Digital Pixel Transforms
  const opacity = useTransform(smoothProgress, [0, 0.2, 1], [0.1, 0.7, 1]);
  const blur = useTransform(smoothProgress, [0, 0.4, 1], [8, 2, 0]);
  const contrast = useTransform(smoothProgress, [0, 0.5, 1], [250, 140, 100]);
  const scale = useTransform(smoothProgress, [0, 1], [0.96, 1]);
  const y = useTransform(smoothProgress, [0, 1], [40, 0]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* SVG Ink Press Turbulence Filter Definition */}
      <svg className="hidden">
        <defs>
          <filter id="ink-press-filter">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <motion.div
        style={{
          opacity,
          scale,
          y,
          filter: `blur(${blur.get()}px) contrast(${contrast.get()}%)`,
        }}
        className="transition-all duration-75"
      >
        {children}
      </motion.div>
    </div>
  );
}
