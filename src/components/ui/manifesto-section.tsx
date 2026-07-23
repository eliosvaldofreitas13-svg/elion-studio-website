'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Feather, ShieldCheck, Cpu, Compass } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export function ManifestoSection() {
  const { t } = useLanguage()

  const PILLARS = [
    {
      icon: Feather,
      titlePt: "Curadoria sobre Algoritmos",
      titleEn: "Curation Over Algorithms",
      descPt: "A inteligência artificial acelera o desenvolvimento, mas a sensibilidade visual, a tipografia e a narrativa são exclusivamente orientadas por mãos humanas.",
      descEn: "AI accelerates execution, but visual sensitivity, typography, and storytelling are strictly guided by human hands.",
    },
    {
      icon: ShieldCheck,
      titlePt: "Respeito à Herança & História",
      titleEn: "Respect for Heritage & History",
      descPt: "Para imprensas, editoras e empresas tradicionais, criamos presença digital que honra a sua trajetória sem recorrer a templates descartáveis de startup.",
      descEn: "For publishers, presses, and heritage brands, we craft digital presence that honors legacy without relying on disposable startup templates.",
    },
    {
      icon: Cpu,
      titlePt: "IA Nativa, Invisível & Eficiente",
      titleEn: "Native, Invisible & Efficient AI",
      descPt: "Integramos agentes de atendimento no WhatsApp, triagem automatizada e CRM sem poluir a experiência visual do visitante com robôs intrusivos.",
      descEn: "We integrate WhatsApp response agents, automated triage, and CRM without cluttering the visitor experience with intrusive bots.",
    },
    {
      icon: Compass,
      titlePt: "Arquitetura com Propósito",
      titleEn: "Purposeful Architecture",
      descPt: "Cada margem, cada fonte serifada e cada transição servem para direcionar a atenção do leitor e converter interesse em confiança.",
      descEn: "Every margin, serif font, and transition serves to guide reader attention and transform interest into trust.",
    },
  ]

  return (
    <section className="relative w-full bg-ink-soft py-28 md:py-44 px-6 text-cream border-b border-cream/10">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-gold" />
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {t("O Nosso Manifesto", "Our Manifesto")}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-cream">
              {t(
                "A tecnologia executa com velocidade. O ser humano decide o valor.",
                "Technology executes with speed. Humans decide the value."
              )}
            </h2>
          </div>
          <div className="lg:col-span-5 text-cream/70 text-base md:text-lg leading-relaxed font-sans font-light">
            <p>
              {t(
                "Muitos sites feitos com inteligência artificial parecem copias genéricas do mesmo modelo. Na ELION, usamos a IA como o pincel de um mestre: uma ferramenta de máxima precisão guiada por intuição, identidade e respeito pela história da sua marca.",
                "Many AI-built websites look like generic copies of the same template. At ELION, we treat AI like a master's paintbrush: a high-precision tool guided by intuition, identity, and respect for your brand's history."
              )}
            </p>
          </div>
        </div>

        {/* 4 PILLARS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-cream/10 bg-ink/60 p-8 transition-all duration-300 hover:border-gold/40 hover:bg-ink"
              >
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-cream mb-3">
                  {t(pillar.titlePt, pillar.titleEn)}
                </h3>
                <p className="text-sm text-cream/65 leading-relaxed font-sans font-light">
                  {t(pillar.descPt, pillar.descEn)}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* PULL QUOTE EDITORIAL */}
        <div className="mt-24 rounded-2xl border-l-2 border-gold bg-gold/5 p-8 md:p-12 text-center md:text-left">
          <p className="font-display italic text-xl md:text-2xl text-cream/90 mb-4">
            "{t(
              "Uma imprensa ou editora não procura apenas um 'site bonito'. Procura um veículo digital que transmita a credibilidade construída ao longo de anos.",
              "A publishing house or press doesn't just look for a 'pretty site'. It seeks a digital vehicle that conveys the credibility built over years."
            )}"
          </p>
          <span className="font-sans text-xs uppercase tracking-widest text-gold font-bold">
            — {t("Filosofia ELION Studio", "ELION Studio Philosophy")}
          </span>
        </div>

      </div>
    </section>
  )
}
