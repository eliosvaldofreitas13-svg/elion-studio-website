'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Globe, Cpu, Workflow, Feather } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function FlagshipServices() {
  const { t } = useLanguage();

  const CHAPTERS = [
    {
      chapterNumber: "01",
      chapterTitlePt: "Capítulo I — Engenharia Web Editorial",
      chapterTitleEn: "Chapter I — Editorial Web Engineering",
      subtitlePt: "Websites Institucionais de Alta Costura",
      subtitleEn: "High-Craft Institutional Websites",
      descPt: "Arquitetura web autoral em Next.js com foco em tipografia expressiva, grão analógico, performance instantânea a 60fps e SEO semântico absoluto. Sem templates, sem layouts descartáveis.",
      descEn: "Authorial Next.js web architecture focused on expressive typography, analog film grain, instant 60fps performance, and absolute semantic SEO. No templates, no disposable layouts.",
      icon: Globe,
      features: ["Tipografia Serif Autoral", "Desenvolvimento Next.js", "Design System Exclusivo"],
    },
    {
      chapterNumber: "02",
      chapterTitlePt: "Capítulo II — Arquitetura de Inteligência Artificial",
      chapterTitleEn: "Chapter II — Artificial Intelligence Architecture",
      subtitlePt: "Agentes Autônomos & Assistentes Virtuais",
      subtitleEn: "Autonomous Agents & Virtual Assistants",
      descPt: "Modelos de IA treinados na voz da marca para atendimento inteligente 24/7 no WhatsApp, triagem automatizada e qualificação de clientes sem atrito visual.",
      descEn: "AI models trained in brand voice for 24/7 intelligent WhatsApp response, automated triage, and friction-free lead qualification.",
      icon: Cpu,
      features: ["Agentes WhatsApp 24/7", "Integração RAG & Contexto", "Respostas com Voz de Marca"],
    },
    {
      chapterNumber: "03",
      chapterTitlePt: "Capítulo III — Automação & Workflows Estratégicos",
      chapterTitleEn: "Chapter III — Automation & Strategic Workflows",
      subtitlePt: "Orquestração Operacional n8n",
      subtitleEn: "n8n Operational Orchestration",
      descPt: "Eliminação de tarefas repetitivas. Conectamos CRM, faturas, Google Workspace e bases de dados relacionais em um fluxo seguro e automatizado.",
      descEn: "Elimination of repetitive tasks. We connect CRM, invoices, Google Workspace, and relational databases in a secure, automated workflow.",
      icon: Workflow,
      features: ["Workflows Self-Hosted n8n", "Sincronização Cloud & CRM", "Eliminação de Fricção Manual"],
    },
    {
      chapterNumber: "04",
      chapterTitlePt: "Capítulo IV — Direção de Arte & Branding Digital",
      chapterTitleEn: "Chapter IV — Art Direction & Digital Branding",
      subtitlePt: "Identidade Visual & Posicionamento de Autoridade",
      subtitleEn: "Visual Identity & Authority Positioning",
      descPt: "Curadoria estética completa: paletas de cores refinadas, regras de hierarquia e diretrizes de marca para posicionar empresas como referências internacionais.",
      descEn: "Complete aesthetic curation: refined color schemes, hierarchy rules, and brand guidelines to position companies as international references.",
      icon: Feather,
      features: ["Direção de Arte Sênior", "Posicionamento Editorial", "Sistemas de Design Exclusivos"],
    },
  ];

  return (
    <section id="servicos" className="relative w-full bg-[#0A0A0B] py-28 md:py-40 px-6 text-cream border-b border-cream/10">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-gold" />
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {t("CAPÍTULO V — EDIÇÕES DE SERVIÇO", "CHAPTER V — SERVICE EDITIONS")}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-cream max-w-xl mb-3">
              {t("Disciplinas de Autoridade", "Disciplines of Authority")}
            </h2>
            <p className="font-sans font-light text-cream/70 text-sm md:text-base max-w-lg">
              {t(
                "Estruturados como edições de um compêndio editorial. Foco na narrativa, credibilidade e relevância técnica duradoura.",
                "Structured as chapters of an editorial compendium. Focused on narrative, credibility, and lasting technical relevance."
              )}
            </p>
          </div>
        </div>

        {/* CHAPTERS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CHAPTERS.map((chap, idx) => {
            const Icon = chap.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="group relative rounded-sm border border-cream/10 bg-ink-soft/90 p-8 md:p-10 flex flex-col justify-between transition-all duration-300 hover:border-gold/50"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 border-b border-cream/10 pb-4">
                    <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-gold">
                      {t(chap.chapterTitlePt, chap.chapterTitleEn)}
                    </span>
                    <Icon className="h-5 w-5 text-gold/70 group-hover:text-gold transition-colors" />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-cream mb-3">
                    {t(chap.subtitlePt, chap.subtitleEn)}
                  </h3>

                  <p className="font-sans font-light text-sm text-cream/75 leading-relaxed mb-8">
                    {t(chap.descPt, chap.descEn)}
                  </p>
                </div>

                <div className="pt-4 border-t border-cream/5">
                  <div className="flex flex-wrap gap-2">
                    {chap.features.map((feat, fIdx) => (
                      <span
                        key={fIdx}
                        className="font-sans text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-cream/5 border border-cream/10 text-cream/70"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
