'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface EditorialCTAProps {
  onStartProject: () => void;
}

export function EditorialCTA({ onStartProject }: EditorialCTAProps) {
  const { t } = useLanguage();

  return (
    <section id="contacto" className="relative w-full bg-ink-deep py-28 md:py-40 px-6 text-cream overflow-hidden border-t border-cream/10">
      {/* BACKGROUND ELEGANT GLOW */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.12),transparent_70%)] opacity-80" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        
        {/* CHAPTER MARKER */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-gold" />
          <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-gold">
            {t("CAPÍTULO VII — O CONVITE AUTORAL", "CHAPTER VII — THE AUTHORIAL INVITATION")}
          </span>
        </div>

        {/* INTIMATE INVITE */}
        <blockquote className="font-display italic text-2xl md:text-4xl font-semibold text-cream leading-snug mb-8 max-w-3xl">
          "{t(
            "Pronto para dar alma, peso editorial e automação inteligente ao ecossistema digital da sua marca?",
            "Ready to grant soul, editorial weight, and intelligent automation to your brand's digital ecosystem?"
          )}"
        </blockquote>

        <p className="font-sans font-light text-cream/70 text-base md:text-lg max-w-2xl leading-relaxed mb-12">
          {t(
            "Inicie um diálogo direto sem compromisso. Respondemos habitualmente em menos de 24 horas com uma proposta autoral desenhada à medida.",
            "Start a direct conversation with no commitment. We usually respond in under 24 hours with a custom authorial proposal."
          )}
        </p>

        {/* MAIN CTA BUTTON */}
        <button
          onClick={onStartProject}
          className="group cursor-pointer inline-flex items-center gap-3 rounded-sm bg-gold px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase text-ink transition-all duration-300 hover:bg-gold-light hover:scale-105 active:scale-95 shadow-2xl shadow-gold/20 mb-16"
        >
          <span>{t("Iniciar Diálogo Autoral", "Start Authorial Dialogue")}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        {/* OFFICIAL CONTACT DETAILS BAR */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-cream/10 text-left">
          <div className="flex items-center gap-3 p-4 rounded bg-ink-soft/60 border border-cream/5">
            <Phone className="h-4 w-4 text-gold" />
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-cream/40 block">Telefone / WhatsApp</span>
              <a href="tel:+351915195900" className="font-sans text-sm font-semibold text-cream hover:text-gold transition-colors">
                +351 915 195 900
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded bg-ink-soft/60 border border-cream/5">
            <Mail className="h-4 w-4 text-gold" />
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-cream/40 block">Correio Eletrónico</span>
              <a href="mailto:geral@elion.pt" className="font-sans text-sm font-semibold text-cream hover:text-gold transition-colors">
                geral@elion.pt
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded bg-ink-soft/60 border border-cream/5">
            <MapPin className="h-4 w-4 text-gold" />
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-cream/40 block">Sede do Estúdio</span>
              <span className="font-sans text-sm font-semibold text-cream">
                Porto, Portugal
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
