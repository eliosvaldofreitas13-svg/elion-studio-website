'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';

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
      {/* ── DESKTOP FLOATING GLASS PILL NAVBAR ── */}
      <header
        className={`fixed top-6 left-1/2 z-50 -translate-x-1/2 hidden md:flex items-center justify-between gap-6 px-6 h-14 rounded-full transition-all duration-500
          ${isScrolled
            ? 'bg-ink/85 border border-gold/30 backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
            : 'bg-ink/60 border border-white/10 backdrop-blur-md shadow-[0_6px_24px_rgba(0,0,0,0.3)]'
          }`}
        style={{ width: 'min(980px, 92vw)' }}
      >
        {/* BRAND LOGO */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-7 h-7 transition-transform duration-300 group-hover:scale-110">
            <Image 
              src="/elion-simbolo.svg" 
              alt="Elion Studio Logo" 
              width={28} 
              height={28} 
              className="object-contain"
            />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-bold text-xl tracking-widest text-cream uppercase group-hover:text-gold transition-colors">
              ELION
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-gold font-bold">
              Studio
            </span>
          </div>
        </Link>

        {/* NAVIGATION LINKS */}
        <nav className="hidden lg:flex items-center gap-6 font-sans text-[11px] font-semibold uppercase tracking-widest text-cream/70">
          <a href="#manifesto" className="hover:text-gold transition-colors">Manifesto</a>
          <a href="#processo" className="hover:text-gold transition-colors">Processo</a>
          <a href="#portfolio" className="hover:text-gold transition-colors">Portfólio</a>
          <a href="#servicos" className="hover:text-gold transition-colors">Serviços</a>
          <a href="#contacto" className="hover:text-gold transition-colors">Contacto</a>
        </nav>

        {/* RIGHT CONTROLS & CTAS */}
        <div className="flex items-center gap-4 shrink-0">
          {/* LANGUAGE SWITCHER */}
          <div className="flex items-center gap-1.5 font-sans text-[10px] font-bold tracking-wider uppercase text-cream/40 bg-cream/5 px-2.5 py-1 rounded-full border border-cream/10">
            <button
              onClick={() => setLanguage('pt')}
              className={`cursor-pointer transition-colors ${language === 'pt' ? 'text-gold font-extrabold' : 'hover:text-cream'}`}
            >
              PT
            </button>
            <span>/</span>
            <button
              onClick={() => setLanguage('en')}
              className={`cursor-pointer transition-colors ${language === 'en' ? 'text-gold font-extrabold' : 'hover:text-cream'}`}
            >
              EN
            </button>
          </div>

          {/* CRM LINK */}
          <a
            href="http://localhost:8080"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 font-sans text-[10px] font-bold tracking-widest uppercase text-gold hover:text-gold-light transition-colors"
          >
            <Sparkles className="h-3 w-3" />
            <span>CRM</span>
          </a>

          {/* MAIN CTA BUTTON */}
          <button
            onClick={onOpenContact}
            className="group cursor-pointer inline-flex items-center gap-2 font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-ink bg-gold px-4.5 py-2 rounded-full transition-all duration-300 hover:bg-gold-light hover:scale-105 active:scale-95 shadow-lg shadow-gold/20"
          >
            <span>{t('Iniciar Diálogo', 'Start Dialogue')}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>
      </header>

      {/* ── MOBILE NAVBAR ── */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 h-16 bg-ink/95 border-b border-cream/10 backdrop-blur-2xl">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/elion-simbolo.svg" alt="Elion Studio Logo" width={24} height={24} />
          <span className="font-display font-bold text-lg tracking-widest text-cream uppercase">ELION STUDIO</span>
        </Link>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 cursor-pointer text-cream/80 hover:text-cream"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* ── MOBILE SLIDE-DOWN MENU ── */}
      <div
        className={`md:hidden fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-ink/98 backdrop-blur-3xl transition-all duration-500
          ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <a href="#manifesto" onClick={() => setIsMobileMenuOpen(false)} className="font-display text-2xl text-cream hover:text-gold">Manifesto</a>
        <a href="#processo" onClick={() => setIsMobileMenuOpen(false)} className="font-display text-2xl text-cream hover:text-gold">Processo</a>
        <a href="#portfolio" onClick={() => setIsMobileMenuOpen(false)} className="font-display text-2xl text-cream hover:text-gold">Portfólio</a>
        <a href="#servicos" onClick={() => setIsMobileMenuOpen(false)} className="font-display text-2xl text-cream hover:text-gold">Serviços</a>
        <a href="#contacto" onClick={() => setIsMobileMenuOpen(false)} className="font-display text-2xl text-cream hover:text-gold">Contacto</a>
        
        <button
          onClick={() => { setIsMobileMenuOpen(false); onOpenContact(); }}
          className="font-sans text-xs font-bold tracking-widest uppercase text-ink bg-gold px-8 py-4 rounded-full shadow-xl mt-4"
        >
          {t('Iniciar Diálogo Autoral', 'Start Authorial Dialogue')} →
        </button>
      </div>
    </>
  );
}
