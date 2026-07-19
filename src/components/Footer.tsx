'use client'

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink border-t border-cream/[0.06] px-8 py-16 md:px-16 lg:px-28">
      <div className="mx-auto max-w-[1100px]">
        {/* Main row */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 pb-12 border-b border-cream/[0.06]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-2xl tracking-widest text-cream">elion</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold" style={{ marginTop: '-8px' }} />
            </div>
            <p className="font-sans text-[13px] text-cream/35 max-w-[240px] leading-relaxed">
              {t(
                'Design & Tecnologia com identidade. Software feito com alma.',
                'Design & Technology with identity. Software made with soul.'
              )}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-12">
            <div className="flex flex-col gap-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-cream/25 mb-1">
                {t('Estúdio', 'Studio')}
              </span>
              <Link href="/" className="font-sans text-[13px] text-cream/45 hover:text-cream transition-colors">
                {t('Início', 'Home')}
              </Link>
              <Link href="/triagem" className="font-sans text-[13px] text-cream/45 hover:text-cream transition-colors">
                {t('Triagem de Projeto', 'Project Triage')}
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-cream/25 mb-1">
                {t('Contacto', 'Contact')}
              </span>
              <span className="font-sans text-[13px] text-cream/45">geral@elion.pt</span>
              <span className="font-sans text-[13px] text-cream/45">Porto, Portugal</span>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          <span className="font-sans text-[11px] text-cream/20">
            &copy; {year} Elion Studio. {t('Todos os direitos reservados.', 'All rights reserved.')}
          </span>
          <div className="flex items-center gap-5">
            <a href="#" className="font-sans text-[11px] text-cream/20 hover:text-cream/50 transition-colors">
              {t('Privacidade', 'Privacy')}
            </a>
            <span className="text-cream/10">·</span>
            <a href="#" className="font-sans text-[11px] text-cream/20 hover:text-cream/50 transition-colors">
              {t('Termos', 'Terms')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
