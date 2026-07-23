'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Globe, Bot, Workflow, Layers } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export function EditorialServices() {
  const { t } = useLanguage()

  const SERVICES = [
    {
      icon: Globe,
      titlePt: "Plataformas Digitais & Web Editorial",
      titleEn: "Digital Platforms & Editorial Web",
      descPt: "Sites e portais construídos com Next.js 16. Foco em velocidade de carregamento extrema, tipografia editorial e experiência de leitura imersiva.",
      descEn: "Websites and portals engineered with Next.js 16. Focused on extreme load speeds, editorial typography, and immersive reading experience.",
    },
    {
      icon: Bot,
      titlePt: "Agentes de IA Nativa com Alma",
      titleEn: "Native AI Agents with Soul",
      descPt: "Assistentes virtuais treinados na voz e valores da sua marca para atendimento 24/7 no WhatsApp, qualificação de leads e agendamentos diretos.",
      descEn: "Virtual assistants trained on your brand's voice and values for 24/7 WhatsApp customer care, lead qualification, and instant booking.",
    },
    {
      icon: Workflow,
      titlePt: "Automação de Processos & ELION CRM",
      titleEn: "Process Automation & ELION CRM",
      descPt: "Fluxos de trabalho em n8n integrados com Google Workspace, faturas e CRM dedicado para eliminar tarefas repetitivas na sua redação ou empresa.",
      descEn: "n8n workflows seamlessly integrated with Google Workspace, invoices, and dedicated CRM to eliminate repetitive tasks.",
    },
    {
      icon: Layers,
      titlePt: "Direção de Arte & Identidade Visual",
      titleEn: "Art Direction & Visual Identity",
      descPt: "Curadoria de paleta de cores, tipografia e diretrizes visuais para garantir que o seu site transborde elegância e autoridade no mercado.",
      descEn: "Curation of color palettes, typography, and visual guidelines to ensure your website exudes elegance and market authority.",
    },
  ]

  return (
    <section className="relative w-full bg-ink py-28 md:py-40 px-6 text-cream border-b border-cream/10">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-gold" />
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {t("O Que Oferecemos", "Our Services")}
          </span>
        </div>

        <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-cream mb-16 max-w-2xl">
          {t("Tecnologia de ponta orientada para resultados reais.", "Cutting-edge tech tailored for real outcomes.")}
        </h2>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv, idx) => {
            const Icon = srv.icon
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-cream/10 bg-ink-soft/70 p-8 transition-all duration-300 hover:border-gold/40 hover:bg-ink-soft"
              >
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-cream mb-3">
                  {t(srv.titlePt, srv.titleEn)}
                </h3>
                <p className="font-sans font-light text-cream/70 text-sm md:text-base leading-relaxed">
                  {t(srv.descPt, srv.descEn)}
                </p>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
