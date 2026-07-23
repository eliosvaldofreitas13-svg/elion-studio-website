'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { InkScrollytelling } from './ink-scrollytelling';

export function FlagshipManifesto() {
  const { t } = useLanguage();

  return (
    <section id="manifesto" className="relative w-full bg-[#F4F3EE] text-[#0A0A0B] py-28 md:py-40 px-6 md:px-16 border-b border-black/10">
      <div className="max-w-4xl mx-auto">
        
        {/* CHAPTER TITLE */}
        <div className="flex items-center gap-4 mb-10">
          <div className="h-px w-12 bg-[#C5A059]" />
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-[#C5A059]">
            {t("CAPÍTULO I — O DIAGNÓSTICO", "CHAPTER I — THE DIAGNOSIS")}
          </span>
        </div>

        {/* MANIFESTO MAIN ESSAY TEXT (EXACT BLUEPRINT COPYWRITING) */}
        <InkScrollytelling>
          <blockquote className="font-display text-2xl md:text-4xl font-bold leading-[1.35] text-[#0A0A0B] tracking-tight">
            "{t(
              "A internet tornou-se um deserto de templates idênticos. Algoritmos otimizados para cliques destruíram a identidade das marcas. Acreditamos que a tecnologia deve ser o motor invisível — nunca o designer. Uma imprensa, uma editora ou uma marca de prestígio não precisa de mais um site em blocos. Precisa de uma publicação digital que carregue o peso e a dignidade da sua história.",
              "The internet has become a desert of identical templates. Click-optimized algorithms have destroyed brand identities. We believe technology should be the invisible engine — never the designer. A press, a publisher, or a prestige brand doesn't need another block-built website. It needs a digital publication that carries the weight and dignity of its story."
            )}"
          </blockquote>
        </InkScrollytelling>

      </div>
    </section>
  );
}
