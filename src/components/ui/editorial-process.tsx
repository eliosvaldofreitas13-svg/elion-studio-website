'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export function EditorialProcess() {
  const { t } = useLanguage();

  const STEPS = [
    {
      numeral: "01",
      titlePt: "Escuta & Identidade",
      titleEn: "Listening & Identity",
      descPt: "Imersão profunda no DNA da marca. Mapeamos a narrativa, o tom de voz e a herança visual antes de tocar em qualquer linha de código.",
      descEn: "Deep immersion into the brand's DNA. We map narrative, tone of voice, and visual heritage before writing a single line of code.",
    },
    {
      numeral: "02",
      titlePt: "Arquitetura com IA",
      titleEn: "AI Infrastructure",
      descPt: "Modelagem técnica ultrarrápida. Construímos protótipos de dados, conectores n8n e agentes inteligentes com precisão algorítmica.",
      descEn: "Ultra-fast technical modeling. We build data prototypes, n8n connectors, and smart agents with algorithmic precision.",
    },
    {
      numeral: "03",
      titlePt: "Curadoria Artesanal",
      titleEn: "Artisanal Curation",
      descPt: "Lapidação humana rigorosa: tipografia serifada autoral, micro-interações fluídas e ajuste milimétrico para eliminar todo o aspecto sintético.",
      descEn: "Strict human refinement: authorial serif typography, smooth micro-interactions, and precision tuning to eliminate synthetic feel.",
    },
    {
      numeral: "04",
      titlePt: "Lançamento & Legado",
      titleEn: "Launch & Legacy",
      descPt: "Deploy blindado em nuvem com alta performance, SEO semântico e monitorização contínua de crescimento e autoridade de marca.",
      descEn: "Hardened cloud deployment with high performance, semantic SEO, and continuous monitoring of growth and brand authority.",
    },
  ];

  return (
    <section id="processo" className="relative w-full bg-ink py-28 md:py-36 px-6 text-cream border-b border-cream/10">
      <div className="max-w-6xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-gold" />
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {t("CAPÍTULO III — ENGENHARIA + ARTE", "CHAPTER III — ENGINEERING + ART")}
          </span>
        </div>

        <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-cream mb-16 max-w-3xl">
          {t("Um método de 4 etapas: da escuta profunda ao lançamento vivo.", "A 4-step method: from deep listening to living launch.")}
        </h2>

        {/* 4 EDITORIAL STEPS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {STEPS.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="relative pt-8 border-t border-cream/15 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between mb-4">
                  <span className="font-display text-3xl md:text-4xl font-bold text-gold opacity-90">
                    {step.numeral}
                  </span>
                  <span className="font-sans text-[10px] uppercase tracking-widest text-cream/40">
                    Etapa {step.numeral}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-cream mb-3">
                  {t(step.titlePt, step.titleEn)}
                </h3>

                <p className="font-sans font-light text-cream/70 text-base leading-relaxed">
                  {t(step.descPt, step.descEn)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
