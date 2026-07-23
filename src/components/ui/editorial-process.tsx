'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export function EditorialProcess() {
  const { t } = useLanguage();

  const PILLARS = [
    {
      numeral: "01 /",
      titlePt: "A Escuta",
      titleEn: "The Listening",
      descPt: "Não começamos no Figma nem no código. Começamos na leitura do arquivo, na essência da marca e no tom da sua narrativa.",
      descEn: "We don't start in Figma or code. We start in reading the archive, the brand essence, and the tone of your narrative.",
    },
    {
      numeral: "02 /",
      titlePt: "O Motor IA",
      titleEn: "The AI Engine",
      descPt: "Utilizamos modelos generativos e automação para estruturar protótipos e arquitetura de dados em tempo recorde.",
      descEn: "We utilize generative models and automation to structure prototypes and data architecture in record time.",
    },
    {
      numeral: "03 /",
      titlePt: "O Polimento Artesanal",
      titleEn: "Artisanal Polish",
      descPt: "Cada tipo de letra, espaçamento, transição e imagem passa pela curadoria rigorosa de olhos e mãos humanas.",
      descEn: "Every typeface, spacing, transition, and image undergoes strict curation by human eyes and hands.",
    },
  ];

  return (
    <section id="processo" className="relative w-full bg-[#0A0A0B] py-28 md:py-40 px-6 text-[#E6E6E1] border-b border-[#E6E6E1]/10">
      <div className="max-w-6xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-[#C5A059]" />
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A059]">
            {t("O MÉTODO", "THE METHOD")}
          </span>
        </div>

        <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-[#E6E6E1] mb-16 max-w-2xl">
          {t("Três pilares de rigor e sensibilidade.", "Three pillars of rigor and sensitivity.")}
        </h2>

        {/* 3 PILLARS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative p-8 border border-[#E6E6E1]/10 bg-[#121214] flex flex-col justify-between"
            >
              <div>
                <span className="font-display text-2xl font-bold text-[#C5A059] block mb-4">
                  {pillar.numeral}
                </span>

                <h3 className="font-display text-2xl font-bold text-[#E6E6E1] mb-4">
                  {t(pillar.titlePt, pillar.titleEn)}
                </h3>

                <p className="font-sans font-light text-[#8C8C88] text-sm leading-relaxed">
                  "{t(pillar.descPt, pillar.descEn)}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
