'use client';

import React, { useState, useRef, MouseEvent } from 'react';
import { Sparkles, Eye, Award } from 'lucide-react';

interface CurationLensProps {
  title: string;
  category: string;
  description: string;
  rawAiText: string;
  curatedText: string;
  rawAiImage?: string;
  curatedImage?: string;
  metrics?: string;
  className?: string;
}

export function CurationLens({
  title,
  category,
  description,
  rawAiText,
  curatedText,
  rawAiImage,
  curatedImage,
  metrics = "100% Curadoria Editorial",
  className = "",
}: CurationLensProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden rounded-sm border border-cream/10 bg-ink-soft group ${className}`}
      style={{ minHeight: '420px' }}
    >
      {/* ── CAMADA 1: DESIGN CURADO HUMANO (BASE/DIREITA) ── */}
      <div className="absolute inset-0 p-8 flex flex-col justify-between z-0 bg-gradient-to-br from-ink-soft via-[#12110F] to-ink">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold font-bold flex items-center gap-1.5 mb-2">
              <Award size={12} className="text-gold" />
              {category} · {metrics}
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-cream tracking-tight">
              {title}
            </h3>
          </div>
          <span className="font-sans text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-gold/30 text-gold bg-gold/5">
            Design Curado
          </span>
        </div>

        {/* Visual Content / Preview */}
        <div className="my-6 p-6 rounded border border-cream/10 bg-ink/60 backdrop-blur-sm">
          <p className="font-display italic text-lg md:text-xl text-cream/90 leading-relaxed mb-3">
            "{curatedText}"
          </p>
          <p className="font-sans text-xs text-cream/50 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between text-[11px] font-sans text-cream/40 border-t border-cream/5 pt-4">
          <span>Lapidação Editorial & Branding Autoral</span>
          <span className="text-gold font-medium">Elion Studio Craft</span>
        </div>
      </div>

      {/* ── CAMADA 2: IA BRUTA (REVELADA PELA LENTE / CLIP-PATH) ── */}
      <div
        className="absolute inset-0 p-8 flex flex-col justify-between z-10 bg-[#06080D] transition-opacity duration-300 pointer-events-none"
        style={{
          clipPath: isHovered
            ? `circle(140px at ${mousePos.x}% ${mousePos.y}%)`
            : `circle(0px at 50% 50%)`,
          border: '1px solid rgba(59, 130, 246, 0.4)',
        }}
      >
        <div className="flex items-start justify-between opacity-80">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-blue-400 font-bold flex items-center gap-1.5 mb-2">
              <Sparkles size={12} />
              SAÍDA BRUTA DA IA (RAW GENERATION)
            </span>
            <h3 className="font-mono text-2xl font-bold text-blue-200 tracking-tight">
              {title} [v0.1_raw]
            </h3>
          </div>
          <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded border border-blue-500/40 text-blue-400 bg-blue-950/40">
            Prompt Output
          </span>
        </div>

        {/* Raw AI Content */}
        <div className="my-6 p-6 rounded border border-blue-500/20 bg-blue-950/20 font-mono text-xs text-blue-300 leading-relaxed">
          <div className="text-[10px] text-blue-400/60 mb-2">// Raw text snippet before human refinement</div>
          "{rawAiText}"
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-blue-400/60 border-t border-blue-500/10 pt-4">
          <span>Algoritmo Sem Calibragem Humana</span>
          <span>Modelo Generativo Bruto</span>
        </div>
      </div>

      {/* ── BADGE DE LENTE DE CURADORIA ── */}
      {isHovered && (
        <div
          className="absolute pointer-events-none z-30 flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold text-ink text-[10px] font-sans font-bold tracking-widest uppercase shadow-2xl transition-transform duration-75"
          style={{
            left: `${mousePos.x}%`,
            top: `${mousePos.y}%`,
            transform: 'translate(-50%, -140%)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.8), 0 0 15px rgba(197,160,89,0.5)',
          }}
        >
          <Eye size={12} />
          <span>Lente de Curadoria Humana</span>
        </div>
      )}
    </div>
  );
}
