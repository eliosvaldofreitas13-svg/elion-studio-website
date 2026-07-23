'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { CurationLens } from './curation-lens';

export function EditorialPortfolio() {
  const { t } = useLanguage();

  const PROJECTS = [
    {
      title: "Jornalismo & Tradição Digital",
      editionTag: "Edição Limitada",
      category: "Imprensa & Editoriais",
      description: "Design curado com tipografia sob medida e espaçamento editorial clássico.",
      promptText: "Generate editorial layout for prestige press...",
      rawDraftText: "[Uncurated AI Block Structure Generated]",
      liveUrl: "#",
    },
    {
      title: "Tobia's Bar — Gastronomia 3D",
      editionTag: "Edição Especial",
      category: "Experiência Digital",
      description: "Redesign completo com tour virtual 3D, reservas automáticas e agendamento via WhatsApp.",
      promptText: "Generate restaurant landing page with booking system...",
      rawDraftText: "[Generic Restaurant Template v1.0]",
      liveUrl: "https://tobias-bar.vercel.app",
    },
    {
      title: "Grande Brilho — Detalhe Automóvel",
      editionTag: "Edição de Automação",
      category: "Workflows n8n",
      description: "Automação de orçamentos e atendimento direto no WhatsApp com sincronização Google Workspace.",
      promptText: "Build workshop appointment funnel with WhatsApp API...",
      rawDraftText: "[Uncurated Lead Form Draft]",
      liveUrl: "https://grande-brilho.vercel.app",
    },
  ];

  return (
    <section id="portfolio" className="relative w-full bg-[#0A0A0B] py-28 md:py-40 px-6 text-[#E6E6E1] border-b border-[#E6E6E1]/10">
      <div className="max-w-6xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-[#C5A059]" />
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A059]">
            {t("PORTFÓLIO & LENTE DE CURADORIA", "PORTFOLIO & CURATION LENS")}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-[#E6E6E1] max-w-xl mb-3">
              {t("Lapidação Humana em Ação.", "Human Refinement in Action.")}
            </h2>
            <p className="font-sans font-light text-[#8C8C88] text-sm md:text-base max-w-xl">
              {t(
                "Mova o cursor sobre as edições abaixo para revelar a camada de código bruto gerado por IA vs o acabamento de alta costura humana.",
                "Move your cursor over the editions below to reveal the raw AI code draft vs high-craft human refinement."
              )}
            </p>
          </div>
        </div>

        {/* CURATION LENS CARDS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <CurationLens
                title={proj.title}
                editionTag={proj.editionTag}
                category={proj.category}
                description={proj.description}
                promptText={proj.promptText}
                rawDraftText={proj.rawDraftText}
                liveUrl={proj.liveUrl}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
