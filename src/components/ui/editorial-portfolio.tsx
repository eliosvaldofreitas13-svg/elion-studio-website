'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { CurationLens } from './curation-lens';

export function EditorialPortfolio() {
  const { t } = useLanguage();

  const PROJECTS = [
    {
      title: "Tobia's Bar",
      category: "Gastronomia & Experiência 3D",
      metrics: "+40% Reservas Fim-de-Semana",
      description: "Redesign completo com tour virtual 3D, agendamento de reservas automatizado e integração nativa com WhatsApp.",
      curatedText: "Espaço gastronómico de prestígio no Porto. Menu imersivo, iluminação dramática e agendamento instantâneo sem atrito.",
      rawAiText: "Site de restaurante genérico com cores vibrantes, catálogo de pratos simples e formulário padrão de contacto.",
      url: "https://tobias-bar.vercel.app",
    },
    {
      title: "Grande Brilho",
      category: "Oficina & Detalhe Automóvel",
      metrics: "12h Poupança Semanal",
      description: "Automação de orçamentos e agendamentos diretos via WhatsApp com sincronização Google Workspace.",
      curatedText: "Detalhamento automóvel de luxo. Estética industrial refinada e motor n8n automático para triagem de orçamentos.",
      rawAiText: "Landing page de oficina mecânica com botões néon, cards flutuantes e ícones de engrenagem 3D.",
      url: "https://grande-brilho.vercel.app",
    },
    {
      title: "Imprensa & Editoriais",
      category: "Jornalismo & Publicação Digital",
      metrics: "Semântica & SEO Impecável",
      description: "Arquitetura web criada para editoras com rigor tipográfico, velocidade de carregamento a 60fps e grão analógico.",
      curatedText: "Publicação de alta cultura inspirada na revista Monocle. Diagramação tátil, serifas autorais e leitura impecável.",
      rawAiText: "Blog de notícias estilo template WordPress tradicional com anúncios laterais e fontes de sistema padrão.",
      url: "#",
    },
  ];

  return (
    <section id="portfolio" className="relative w-full bg-ink-soft py-28 md:py-40 px-6 text-cream border-b border-cream/10">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-gold" />
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {t("CAPÍTULO IV — SHOWROOM EDITORIAL", "CHAPTER IV — EDITORIAL SHOWROOM")}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-cream max-w-xl mb-3">
              {t("Portfólio & Lente de Curadoria", "Portfolio & Curation Lens")}
            </h2>
            <p className="font-sans font-light text-cream/70 text-sm md:text-base max-w-xl">
              {t(
                "Passe o cursor sobre os casos abaixo para ativar a 'Lente de Curadoria Humana' e testemunhar a diferença entre a saída bruta de IA e a lapidação autoral.",
                "Hover over the cases below to activate 'The Human Curation Lens' and witness the difference between raw AI output and authorial craft."
              )}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs font-sans uppercase tracking-widest">
            <Eye size={14} />
            <span>Passe o rato para comparar</span>
          </div>
        </div>

        {/* CURATION LENS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="flex flex-col gap-4"
            >
              <CurationLens
                title={proj.title}
                category={proj.category}
                metrics={proj.metrics}
                description={proj.description}
                curatedText={proj.curatedText}
                rawAiText={proj.rawAiText}
              />
              
              {proj.url !== "#" && (
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cream/70 hover:text-gold transition-colors pt-2"
                >
                  <span>{t("Ver Projeto em Funcionamento", "View Live Experience")}</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
