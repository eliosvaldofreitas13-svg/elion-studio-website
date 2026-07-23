'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ExternalLink, Sparkles, Award, ShieldCheck, Zap } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { KineticTypography } from './kinetic-typography';
import { InkScrollytelling } from './ink-scrollytelling';

interface EditorialHeroProps {
  onStartProject: () => void;
}

export function EditorialHero({ onStartProject }: EditorialHeroProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  // 3D Tilt Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 30, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[92vh] w-full bg-ink px-6 pt-28 pb-20 flex flex-col justify-center items-center text-cream overflow-hidden border-b border-cream/10 perspective-1000"
    >
      {/* Editorial Grid Texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(197,160,89,0.14),transparent_65%)]" />
      <div className="pointer-events-none absolute top-10 left-10 w-96 h-96 rounded-full bg-amber-600/10 blur-[130px]" />

      <div className="relative z-10 max-w-6xl mx-auto text-center flex flex-col items-center">
        
        {/* EDITORIAL ISSUE HEADER BADGE */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/5 px-6 py-2 text-[11px] uppercase tracking-[0.3em] text-gold backdrop-blur-md shadow-2xl"
        >
          <Award className="h-3.5 w-3.5 text-gold" />
          <span>{t("Edição N.º 01 · Porto, Portugal · IA com Alma Humana", "Issue No. 01 · Porto, Portugal · AI with Human Soul")}</span>
        </motion.div>

        {/* KINETIC TYPOGRAPHY HEADLINE */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="w-full transition-transform duration-200 ease-out mb-8 max-w-5xl"
        >
          <InkScrollytelling>
            <h1 className="font-display font-bold text-cream text-[clamp(2.5rem,5.6vw,5.8rem)] leading-[0.98] tracking-tight">
              {t("A precisão do futuro.", "The precision of the future.")}<br />
              <span className="italic font-serif font-normal text-gold">
                {t("A sensibilidade do traço humano.", "The sensitivity of human design.")}
              </span>
            </h1>
          </InkScrollytelling>

          <p className="mx-auto max-w-3xl text-base md:text-xl font-sans font-light text-cream/75 leading-relaxed mt-6">
            {t(
              "O fim da era dos websites frios, genéricos e pré-fabricados. Projetamos ecossistemas digitais onde a inteligência artificial acelera a engenharia, e a direção de arte editorial confere peso, autoridade e alma.",
              "The end of cold, generic, cookie-cutter websites. We design digital ecosystems where artificial intelligence accelerates engineering, and editorial art direction grants weight, authority, and soul."
            )}
          </p>
        </motion.div>

        {/* CTAS */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full max-w-md mb-16"
        >
          <button
            onClick={onStartProject}
            className="group cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-sm bg-gold px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase text-ink transition-all duration-300 hover:bg-gold-light hover:scale-105 active:scale-95 shadow-xl shadow-gold/20"
          >
            <span>{t("Iniciar Diálogo Autoral", "Start Authorial Dialogue")}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <a
            href="http://localhost:8080"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-cream/20 bg-cream/5 px-7 py-4 text-xs font-medium tracking-[0.18em] uppercase text-cream backdrop-blur-md transition-all duration-300 hover:border-gold/50 hover:bg-cream/10"
          >
            <span>{t("Elion Hub CRM", "Elion Hub CRM")}</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold opacity-80" />
          </a>
        </motion.div>

        {/* EDITORIAL PROOF METRICS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          <div className="rounded-sm border border-cream/10 bg-ink-soft/90 p-6 text-left backdrop-blur-md border-l-2 border-l-gold">
            <div className="flex items-center gap-2 mb-2 text-gold">
              <Sparkles className="h-4 w-4" />
              <span className="font-display font-bold text-xl text-cream">+40% Conversão</span>
            </div>
            <p className="font-sans text-xs text-cream/60 leading-relaxed">
              Tobia's Bar — Identidade visual e motor de agendamentos com lotação esgotada nos fins-de-semana.
            </p>
          </div>

          <div className="rounded-sm border border-cream/10 bg-ink-soft/90 p-6 text-left backdrop-blur-md border-l-2 border-l-gold">
            <div className="flex items-center gap-2 mb-2 text-gold">
              <ShieldCheck className="h-4 w-4" />
              <span className="font-display font-bold text-xl text-cream">0% Falhas no Atendimento</span>
            </div>
            <p className="font-sans text-xs text-cream/60 leading-relaxed">
              Jaine Carvalho — Agendamentos inteligentes 24/7 no WhatsApp com confirmação automática de presença.
            </p>
          </div>

          <div className="rounded-sm border border-cream/10 bg-ink-soft/90 p-6 text-left backdrop-blur-md border-l-2 border-l-gold">
            <div className="flex items-center gap-2 mb-2 text-gold">
              <Zap className="h-4 w-4" />
              <span className="font-display font-bold text-xl text-cream">12h Poupança Semanal</span>
            </div>
            <p className="font-sans text-xs text-cream/60 leading-relaxed">
              Grande Brilho — Automação de orçamentos e faturação automática via ecossistema n8n.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
