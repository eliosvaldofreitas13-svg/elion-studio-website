'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { InkScrollytelling } from './ink-scrollytelling';

interface EditorialHeroProps {
  onStartProject: () => void;
}

export function EditorialHero({ onStartProject }: EditorialHeroProps) {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] w-full bg-[#0A0A0B] px-6 pt-32 pb-24 flex flex-col justify-center items-center text-[#E6E6E1] overflow-hidden border-b border-[#E6E6E1]/10">
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* EDITORIAL ISSUE BADGE */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 font-sans text-[11px] uppercase tracking-[0.3em] text-[#C5A059]"
        >
          [ EDIÇÃO N.º 01 — PORTO, PORTUGAL ]
        </motion.div>

        {/* HEADLINE (EXACT BLUEPRINT COPYWRITING) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="w-full mb-8 max-w-4xl"
        >
          <InkScrollytelling>
            <h1 className="font-display font-bold text-[#E6E6E1] text-[clamp(2.4rem,5.2vw,5.5rem)] leading-[1.04] tracking-tight">
              {t(
                "A inteligência constrói a estrutura.",
                "Intelligence builds the structure."
              )}
              <br />
              <span className="italic font-normal text-[#C5A059]">
                {t(
                  "A alma humana conta a história.",
                  "The human soul tells the story."
                )}
              </span>
            </h1>
          </InkScrollytelling>

          {/* SUB-HEADLINE */}
          <p className="mx-auto max-w-2xl text-base md:text-xl font-sans font-light text-[#8C8C88] leading-relaxed mt-8">
            {t(
              "Desconstruímos o estereótipo do web design genérico. Combinamos a velocidade da Inteligência Artificial com o rigor e a sensibilidade do design editorial de alta costura.",
              "We deconstruct the stereotype of generic web design. We combine the speed of Artificial Intelligence with the rigor and sensitivity of high-craft editorial design."
            )}
          </p>
        </motion.div>

        {/* CTA PRINCIPAL: LINK TIPOGRÁFICO COM SETA ELEGANTE (SEM BOTÕES CHAMATIVOS) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6"
        >
          <button
            onClick={onStartProject}
            className="group cursor-pointer link-typographic text-sm font-sans tracking-[0.2em] text-[#C5A059] hover:text-[#D8B36C] transition-colors py-2"
          >
            <span>{t("Iniciar uma conversa", "Start a conversation")}</span>
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
