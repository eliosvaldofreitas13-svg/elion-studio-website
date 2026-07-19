'use client'

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenContact: () => void;
}

export default function Header({ onOpenContact }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* ── Floating pill nav — desktop ── */}
      <header
        className={`fixed top-5 left-1/2 z-50 -translate-x-1/2 hidden md:flex items-center gap-6 px-5 h-13 rounded-full transition-all duration-500
          ${isScrolled
            ? 'bg-ink/85 border border-cream/10 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.4)]'
            : 'bg-ink/50 border border-cream/[0.07] backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.25)]'
          }`}
        style={{ minWidth: 'min(560px, 90vw)' }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 shrink-0">
          <span className="font-display font-bold text-xl tracking-widest text-cream leading-none">
            elion
          </span>
          <span
            className="inline-block w-1.5 h-1.5 rounded-full bg-gold"
            style={{ marginTop: '-6px' }}
          />
        </Link>

        {/* Divider */}
        <span className="h-4 w-px bg-cream/10 shrink-0" />

        {/* Language */}
        <div className="flex items-center gap-2 font-sans text-[10px] font-semibold tracking-[0.15em] uppercase shrink-0">
          <button
            onClick={() => setLanguage('pt')}
            className={`cursor-pointer transition-colors ${language === 'pt' ? 'text-cream' : 'text-cream/30 hover:text-cream/60'}`}
          >
            PT
          </button>
          <span className="text-cream/15">|</span>
          <button
            onClick={() => setLanguage('en')}
            className={`cursor-pointer transition-colors ${language === 'en' ? 'text-cream' : 'text-cream/30 hover:text-cream/60'}`}
          >
            EN
          </button>
        </div>

        {/* Divider */}
        <span className="flex-1" />

        {/* Triagem link */}
        <Link
          href="/triagem"
          className="font-sans text-[10px] font-semibold tracking-[0.15em] uppercase text-cream/50 hover:text-cream transition-colors shrink-0"
        >
          {t('Triagem', 'Triage')}
        </Link>

        {/* Divider */}
        <span className="h-4 w-px bg-cream/10 shrink-0" />

        {/* CTA */}
        <button
          onClick={onOpenContact}
          className="cursor-pointer inline-flex items-center gap-1.5 font-sans text-[10px] font-bold tracking-[0.15em] uppercase text-ink bg-gold px-5 py-2 rounded-full transition-all duration-300 hover:bg-gold-light hover:shadow-[0_4px_20px_rgba(201,165,90,0.4)] shrink-0"
          style={{ color: '#0A0907' }}
        >
          {t('Iniciar Projeto', 'Start Project')}
          <span>→</span>
        </button>
      </header>

      {/* ── Mobile header ── */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 h-16
        bg-ink/90 border-b border-cream/[0.06] backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-1.5">
          <span className="font-display font-bold text-xl tracking-widest text-cream leading-none">
            elion
          </span>
          <span
            className="inline-block w-1.5 h-1.5 rounded-full bg-gold"
            style={{ marginTop: '-6px' }}
          />
        </Link>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 cursor-pointer text-cream/70 hover:text-cream transition-colors"
          aria-label="Menu"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* ── Mobile slide-down menu ── */}
      <div
        className={`md:hidden fixed inset-0 z-40 flex flex-col items-center justify-center gap-10
          bg-ink/97 backdrop-blur-2xl transition-all duration-400
          ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <Link
          href="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="font-display text-3xl text-cream"
        >
          {t('Início', 'Home')}
        </Link>
        <Link
          href="/triagem"
          onClick={() => setIsMobileMenuOpen(false)}
          className="font-display text-3xl text-cream/60 hover:text-cream transition-colors"
        >
          {t('Triagem', 'Triage')}
        </Link>

        <button
          onClick={() => {
            setIsMobileMenuOpen(false);
            onOpenContact();
          }}
          className="font-sans text-xs font-bold tracking-widest uppercase text-ink bg-gold px-8 py-4 rounded-full cursor-pointer mt-4"
          style={{ color: '#0A0907' }}
        >
          {t('Iniciar Projeto', 'Start Project')} →
        </button>

        <div className="flex items-center gap-4 font-sans text-xs font-semibold tracking-widest uppercase">
          <button
            onClick={() => setLanguage('pt')}
            className={`cursor-pointer ${language === 'pt' ? 'text-cream' : 'text-cream/30'}`}
          >
            PT
          </button>
          <span className="text-cream/15">|</span>
          <button
            onClick={() => setLanguage('en')}
            className={`cursor-pointer ${language === 'en' ? 'text-cream' : 'text-cream/30'}`}
          >
            EN
          </button>
        </div>
      </div>
    </>
  );
}
