'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Compass, Cpu, Layers } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { InkScrollytelling } from './ink-scrollytelling';

export function FlagshipManifesto() {
  const { t } = useLanguage();

  return (
    <section id="manifesto" className="relative w-full bg-[#F4F3EE] text-[#0A0A0B] py-28 px-6 md:px-16 border-b border-black/10">
      <div className="max-w-6xl mx-auto">
        
        {/* CHAPTER MARKER */}
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px w-12 bg-[#C5A059]" />
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-[#C5A059]">
            {t("CAPÍTULO II — O MANIFESTO EDITORIAL", "CHAPTER II — THE EDITORIAL MANIFESTO")}
          </span>
        </div>

        {/* VISUAL ESSAY LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* STICKY ESSAY STATEMENT (LEFT 7 COLUMNS) */}
          <div className="lg:col-span-7 space-y-8">
            <InkScrollytelling>
              <blockquote className="font-display text-3xl md:text-5xl font-bold leading-[1.1] text-[#0A0A0B]">
                "{t("A tecnologia é a ferramenta. A história é o que construímos.", "Technology is the tool. The story is what we build.")}"
              </blockquote>
            </InkScrollytelling>

            <div className="prose prose-lg font-sans text-[#2A2926] leading-relaxed space-y-6 text-base md:text-lg font-normal">
              <p>
                {t(
                  "Em um mercado saturado por código sintético e geradores de websites descartáveis, a verdadeira raridade deixou de ser a velocidade de produção — é o discernimento visual e a autoria.",
                  "In a market saturated by synthetic code and disposable website generators, true rarity is no longer speed of production — it is visual discernment and authorship."
                )}
              </p>
              <p>
                {t(
                  "Na Elion Studio, recusamos o genérico. Utilizamos modelos generativos de inteligência artificial como um motor técnico invisível e de altíssima precisão. Contudo, a direção de arte, a hierarquia tipográfica e o branding permanecem sob a curadoria humana rigorosa.",
                  "At Elion Studio, we refuse the generic. We utilize generative artificial intelligence models as an invisible, ultra-precise technical engine. However, art direction, typographic hierarchy, and branding remain under strict human curation."
                )}
              </p>
            </div>
          </div>

          {/* ESSAY PILLARS (RIGHT 5 COLUMNS) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              whileHover={{ x: 4 }}
              className="p-8 rounded-sm bg-white/80 border border-black/10 shadow-sm transition-all"
            >
              <div className="flex items-center gap-3 mb-3 text-[#C5A059]">
                <Feather className="h-5 w-5" />
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#0A0A0B]">
                  {t("01. Sensibilidade Artesanal", "01. Artisanal Sensitivity")}
                </span>
              </div>
              <p className="font-sans text-sm text-[#4A4944] leading-relaxed">
                {t(
                  "Cada projeto é tratado como uma publicação de prestígio internacional. Tipografia serifada autoral, espaçamento tátil e grão analógico.",
                  "Every project is treated as an international prestige publication. Authorial serif typography, tactile spacing, and analog film grain."
                )}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ x: 4 }}
              className="p-8 rounded-sm bg-white/80 border border-black/10 shadow-sm transition-all"
            >
              <div className="flex items-center gap-3 mb-3 text-[#C5A059]">
                <Cpu className="h-5 w-5" />
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#0A0A0B]">
                  {t("02. Engenharia de IA Invisível", "02. Invisible AI Engineering")}
                </span>
              </div>
              <p className="font-sans text-sm text-[#4A4944] leading-relaxed">
                {t(
                  "Agentes autônomos de atendimento 24/7 no WhatsApp, fluxos n8n e infraestrutura multitenant configurados sem poluição visual.",
                  "24/7 autonomous WhatsApp response agents, n8n workflows, and multitenant infrastructure seamlessly integrated."
                )}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ x: 4 }}
              className="p-8 rounded-sm bg-white/80 border border-black/10 shadow-sm transition-all"
            >
              <div className="flex items-center gap-3 mb-3 text-[#C5A059]">
                <Compass className="h-5 w-5" />
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#0A0A0B]">
                  {t("03. Credibilidade & Autoridade", "03. Credibility & Authority")}
                </span>
              </div>
              <p className="font-sans text-sm text-[#4A4944] leading-relaxed">
                {t(
                  "Websites e sistemas concebidos para posicionar líderes e marcas como referências inquestionáveis dos seus setores.",
                  "Websites and systems designed to position leaders and brands as unquestionable references in their sectors."
                )}
              </p>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
