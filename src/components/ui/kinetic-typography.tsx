'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';

interface KineticTypographyProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  highlightWords?: string[];
}

export function KineticTypography({
  text,
  as = 'h2',
  className = '',
  highlightWords = [],
}: KineticTypographyProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  // Dynamic kinetic variables mapped to scroll velocity
  const fontWeight = useTransform(smoothVelocity, [-1500, 0, 1500], [300, 600, 900]);
  const letterSpacing = useTransform(smoothVelocity, [-1500, 0, 1500], ['-0.03em', '0.01em', '0.06em']);
  const skewX = useTransform(smoothVelocity, [-1500, 0, 1500], [-3, 0, 3]);

  const words = text.split(' ');

  const Component = as as any;

  return (
    <div ref={containerRef} className="inline-block overflow-hidden py-1">
      <Component className={`font-display tracking-tight leading-[1.05] ${className}`}>
        {words.map((word, idx) => {
          const isHighlight = highlightWords.includes(word.replace(/[.,]/g, ''));
          return (
            <motion.span
              key={idx}
              style={{
                fontWeight: isHighlight ? 800 : (fontWeight as any),
                letterSpacing: letterSpacing as any,
                skewX: skewX as any,
              }}
              className={`inline-block mr-[0.25em] transition-colors duration-200 ${
                isHighlight ? 'text-gold italic' : ''
              }`}
            >
              {word}
            </motion.span>
          );
        })}
      </Component>
    </div>
  );
}
