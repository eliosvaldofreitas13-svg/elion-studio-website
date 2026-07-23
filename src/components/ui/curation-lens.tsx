'use client';

import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface CurationLensProps {
  editionTag?: string;
  title: string;
  category?: string;
  description: string;
  promptText?: string;
  rawDraftText?: string;
  liveUrl?: string;
  className?: string;
}

export function CurationLens({
  editionTag = "Edição Limitada",
  title,
  category,
  description,
  promptText = "Generate editorial layout for prestige press...",
  rawDraftText = "[Uncurated AI Block Structure Generated]",
  liveUrl,
  className = "",
}: CurationLensProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [clipPath, setClipPath] = useState("polygon(0 0, 100% 0, 100% 100%, 0 100%)");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    setClipPath(`polygon(${x}px 0, 100% 0, 100% 100%, ${x}px 100%)`);
  };

  const handleMouseLeave = () => {
    setClipPath("polygon(0 0, 100% 0, 100% 100%, 0 100%)");
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`curation-wrapper relative overflow-hidden group cursor-none w-full min-h-[460px] rounded-sm border border-[#C5A059]/20 bg-[#0A0A0B] ${className}`}
    >
      {/* CAMADA 1: O PROMPT / SAÍDA BRUTA DA IA (FUNDO) */}
      <div className="absolute inset-0 bg-[#060709] p-8 font-mono text-xs text-emerald-400/90 flex flex-col justify-center select-none">
        <p className="mb-2 text-emerald-500/60">&gt; PROMPT_INPUT: {promptText}</p>
        <p className="mb-4 font-bold text-emerald-300">&gt; RAW_OUTPUT: {rawDraftText}</p>

        <div className="border border-emerald-500/20 bg-emerald-950/20 p-6 rounded space-y-2">
          <div className="text-[10px] uppercase text-emerald-500/60 font-bold">// ESTRUTURA SINTÉTICA SEM CURADORIA</div>
          <div className="h-3 w-3/4 bg-emerald-500/20 rounded" />
          <div className="h-3 w-1/2 bg-emerald-500/20 rounded" />
          <div className="h-3 w-2/3 bg-emerald-500/20 rounded" />
          <div className="mt-4 inline-block text-[10px] text-emerald-400 border border-emerald-500/30 px-2 py-1">
            SYSTEM_DRAFT_V1.0
          </div>
        </div>

        <div className="mt-6 text-[10px] text-emerald-500/40 uppercase tracking-widest flex items-center justify-between border-t border-emerald-500/10 pt-4">
          <span>Algoritmo Sem Polimento</span>
          <span>Mova o rato para a direita para revelar a IA Bruta</span>
        </div>
      </div>

      {/* CAMADA 2: O DESIGN HUMANO REFINADO (FRENTE COM CLIP-PATH) */}
      <div
        style={{ clipPath }}
        className="absolute inset-0 bg-[#0A0A0B] p-10 flex flex-col justify-between border-l border-[#C5A059]/30 transition-all duration-75 select-none"
      >
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-[#C5A059] font-display italic text-sm tracking-wider">
              {editionTag}
            </span>
            {category && (
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8C8C88] border border-[#E6E6E1]/10 px-2.5 py-1">
                {category}
              </span>
            )}
          </div>

          <h3 className="font-display text-3xl md:text-4xl text-[#E6E6E1] font-bold tracking-tight leading-tight mb-4">
            {title}
          </h3>

          <p className="font-sans text-[#8C8C88] text-sm leading-relaxed max-w-lg font-light">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[#E6E6E1]/10 pt-6">
          <span className="font-sans text-xs text-[#E6E6E1]/60">
            Design curado com tipografia sob medida e espaçamento editorial clássico.
          </span>

          {liveUrl && liveUrl !== "#" ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-sans text-[#C5A059] hover:text-[#D8B36C] transition-colors uppercase tracking-widest font-bold"
            >
              <span>Ao Vivo</span>
              <ArrowUpRight size={14} />
            </a>
          ) : (
            <span className="font-sans text-[10px] uppercase tracking-widest text-[#C5A059]">
              Elion Craft
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
