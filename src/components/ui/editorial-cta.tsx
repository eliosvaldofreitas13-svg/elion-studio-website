'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface EditorialCTAProps {
  onStartProject: () => void;
}

export function EditorialCTA({ onStartProject }: EditorialCTAProps) {
  const { t } = useLanguage();

  return (
    <section id="contacto" className="relative w-full bg-[#0A0A0B] py-28 md:py-40 px-6 text-[#E6E6E1] border-t border-[#E6E6E1]/10">
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* CHAPTER BADGE */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-[#C5A059]" />
          <span className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
            {t("O CONVITE", "THE INVITATION")}
          </span>
        </div>

        {/* HEADLINE (EXACT BLUEPRINT COPYWRITING) */}
        <h2 className="font-display font-bold text-3xl md:text-5xl text-[#E6E6E1] leading-tight mb-6">
          {t("Pronto para dar uma alma ao seu espaço digital?", "Ready to give a soul to your digital space?")}
        </h2>

        {/* SUB-TEXT */}
        <p className="font-sans font-light text-[#8C8C88] text-base md:text-lg max-w-2xl leading-relaxed mb-12">
          {t(
            "Não fazemos propostas automatizadas. Analisamos a presença atual da sua marca e desenhamos um caminho sob medida.",
            "We don't do automated proposals. We analyze your brand's current presence and design a custom path."
          )}
        </p>

        {/* LINK TIPOGRÁFICO COM SETA ELEGANTE → */}
        <button
          onClick={onStartProject}
          className="group cursor-pointer link-typographic text-base font-sans tracking-[0.2em] text-[#C5A059] hover:text-[#D8B36C] transition-colors py-2 mb-16"
        >
          <span>{t("Iniciar uma conversa", "Start a conversation")}</span>
          <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>

        {/* OFFICIAL CONTACT DETAILS BAR */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-[#E6E6E1]/10 text-left">
          <div className="flex items-center gap-3 p-5 rounded bg-[#121214] border border-[#E6E6E1]/5">
            <Phone className="h-4 w-4 text-[#C5A059]" />
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#8C8C88] block">Telefone / WhatsApp</span>
              <a href="tel:+351915195900" className="font-sans text-sm font-medium text-[#E6E6E1] hover:text-[#C5A059] transition-colors">
                +351 915 195 900
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 p-5 rounded bg-[#121214] border border-[#E6E6E1]/5">
            <Mail className="h-4 w-4 text-[#C5A059]" />
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#8C8C88] block">Correio Eletrónico</span>
              <a href="mailto:geral@elion.pt" className="font-sans text-sm font-medium text-[#E6E6E1] hover:text-[#C5A059] transition-colors">
                geral@elion.pt
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 p-5 rounded bg-[#121214] border border-[#E6E6E1]/5">
            <MapPin className="h-4 w-4 text-[#C5A059]" />
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#8C8C88] block">Sede</span>
              <span className="font-sans text-sm font-medium text-[#E6E6E1]">
                Porto, Portugal
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
