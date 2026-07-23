'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink border-t border-cream/[0.08] px-8 py-16 md:px-16 lg:px-28 text-cream">
      <div className="mx-auto max-w-[1100px]">
        {/* Main row */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 pb-12 border-b border-cream/[0.06]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-2xl tracking-widest text-cream uppercase">elion studio</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold" style={{ marginTop: '-8px' }} />
            </div>
            <p className="font-sans text-[13px] text-cream/40 max-w-[280px] leading-relaxed">
              {t(
                'Inteligência Artificial com alma humana. Engenharia web de alta velocidade & direção de arte editorial.',
                'AI with human soul. High-speed web engineering & editorial art direction.'
              )}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-12">
            <div className="flex flex-col gap-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold mb-1 font-bold">
                {t('Navegação Editorial', 'Editorial Navigation')}
              </span>
              <a href="#manifesto" className="font-sans text-[13px] text-cream/60 hover:text-gold transition-colors">
                {t('O Manifesto', 'The Manifesto')}
              </a>
              <a href="#processo" className="font-sans text-[13px] text-cream/60 hover:text-gold transition-colors">
                {t('O Processo', 'The Process')}
              </a>
              <a href="#portfolio" className="font-sans text-[13px] text-cream/60 hover:text-gold transition-colors">
                {t('Portfólio & Lente', 'Portfolio & Lens')}
              </a>
              <a href="#servicos" className="font-sans text-[13px] text-cream/60 hover:text-gold transition-colors">
                {t('Edições de Serviço', 'Service Editions')}
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold mb-1 font-bold">
                {t('Contactos Oficiais', 'Official Contact')}
              </span>
              <a href="tel:+351915195900" className="font-sans text-[13px] text-cream/60 hover:text-gold transition-colors">
                +351 915 195 900
              </a>
              <a href="mailto:geral@elion.pt" className="font-sans text-[13px] text-cream/60 hover:text-gold transition-colors">
                geral@elion.pt
              </a>
              <span className="font-sans text-[13px] text-cream/40">Porto, Portugal</span>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          <span className="font-sans text-[11px] text-cream/30">
            &copy; {year} Elion Studio. {t('Todos os direitos reservados.', 'All rights reserved.')}
          </span>
          <div className="flex items-center gap-5">
            <span className="font-sans text-[11px] text-cream/30">
              {t('IA com Alma Humana', 'AI with Human Soul')}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
