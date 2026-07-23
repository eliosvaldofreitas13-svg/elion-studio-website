'use client';

import React, { useEffect, useRef } from 'react';

interface InkScrollytellingProps {
  children: React.ReactNode;
  className?: string;
}

export function InkScrollytelling({ children, className = "" }: InkScrollytellingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observerOptions = { threshold: 0.3 };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`ink-bleed-text ${className}`}>
      {children}
    </div>
  );
}
