'use client'

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { X, ArrowRight } from 'lucide-react';

interface ContactPopoverProps {
  isOpen: boolean;
  onClose: () => void;
}

const SERVICES_OPTIONS = [
  { value: 'web', labelPt: 'Desenvolvimento Web', labelEn: 'Web Development' },
  { value: 'ai', labelPt: 'Integração de IA', labelEn: 'AI Integration' },
  { value: 'n8n', labelPt: 'Automação n8n', labelEn: 'n8n Automation' },
  { value: 'design', labelPt: 'Web Design Premium', labelEn: 'Premium Web Design' },
  { value: 'seo', labelPt: 'SEO & Analytics', labelEn: 'SEO & Analytics' },
  { value: 'outro', labelPt: 'Outro / Não sei ainda', labelEn: 'Other / Not sure yet' },
];

export default function ContactPopover({ isOpen, onClose }: ContactPopoverProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('web');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setName(''); setEmail(''); setService('web'); setMessage('');
      onClose();
    }, 2800);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      style={{ background: 'rgba(8,6,4,0.85)', backdropFilter: 'blur(12px)' }}
    >
      {/* Panel */}
      <div
        className="relative w-full md:max-w-lg mx-0 md:mx-4 flex flex-col max-h-[96vh] overflow-y-auto"
        style={{
          background: '#0F0D0B',
          border: '1px solid rgba(245,243,238,0.08)',
          borderRadius: '4px 4px 0 0',
          padding: '0',
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 flex h-8 w-8 items-center justify-center text-cream/30 hover:text-cream transition-colors cursor-pointer"
          aria-label={t("Fechar", "Close")}
        >
          <X size={18} />
        </button>

        {isSuccess ? (
          /* ── Success state ── */
          <div className="flex flex-col items-center justify-center py-24 px-10 text-center gap-6">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-full"
              style={{ border: '1px solid rgba(201,165,90,0.3)', background: 'rgba(201,165,90,0.06)' }}
            >
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="#C9A55A" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-cream mb-2">
                {t("Recebemos a sua mensagem.", "We received your message.")}
              </p>
              <p className="font-sans text-[13px] text-cream/40">
                {t("Entraremos em contacto em breve.", "We'll be in touch soon.")}
              </p>
            </div>
          </div>
        ) : (
          /* ── Form ── */
          <form onSubmit={handleSubmit} className="flex flex-col gap-0">
            {/* Header */}
            <div className="px-8 pt-10 pb-8 border-b border-cream/[0.06]">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-6 bg-gold opacity-60" />
                <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-cream/30">
                  {t("Elion Studio", "Elion Studio")}
                </span>
              </div>
              <h2 className="font-display font-bold text-cream leading-[1.0]" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                {t("Conta-nos a", "Tell us")}<br />
                <em className="not-italic text-gold">{t("tua história.", "your story.")}</em>
              </h2>
              <p className="font-sans text-[12px] text-cream/35 mt-3 leading-relaxed">
                {t(
                  "Respondemos em menos de 24 horas. Sem compromisso.",
                  "We respond in under 24 hours. No commitment."
                )}
              </p>
            </div>

            {/* Fields */}
            <div className="flex flex-col gap-0 px-8 py-8">
              {/* Name */}
              <div className="flex flex-col gap-2 pb-6 border-b border-cream/[0.05]">
                <label className="font-sans text-[10px] uppercase tracking-[0.2em] text-cream/30">
                  {t("Nome", "Name")}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder={t("O seu nome", "Your name")}
                  required
                  className="bg-transparent font-sans text-[15px] text-cream placeholder-cream/15 outline-none border-none w-full py-1"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2 py-6 border-b border-cream/[0.05]">
                <label className="font-sans text-[10px] uppercase tracking-[0.2em] text-cream/30">
                  {t("Email", "Email")}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder={t("o@seumail.com", "your@email.com")}
                  required
                  className="bg-transparent font-sans text-[15px] text-cream placeholder-cream/15 outline-none border-none w-full py-1"
                />
              </div>

              {/* Service */}
              <div className="flex flex-col gap-2 py-6 border-b border-cream/[0.05]">
                <label className="font-sans text-[10px] uppercase tracking-[0.2em] text-cream/30">
                  {t("Serviço de interesse", "Service of interest")}
                </label>
                <select
                  value={service}
                  onChange={e => setService(e.target.value)}
                  className="bg-transparent font-sans text-[15px] text-cream outline-none border-none w-full py-1 cursor-pointer appearance-none"
                  style={{ color: '#F5F3EE' }}
                >
                  {SERVICES_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value} style={{ background: '#0F0D0B', color: '#F5F3EE' }}>
                      {t(opt.labelPt, opt.labelEn)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2 py-6">
                <label className="font-sans text-[10px] uppercase tracking-[0.2em] text-cream/30">
                  {t("Conta-nos sobre o teu projeto", "Tell us about your project")}
                </label>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder={t(
                    "Qual é o contexto? O que está em jogo?",
                    "What's the context? What is at stake?"
                  )}
                  rows={3}
                  className="bg-transparent font-sans text-[15px] text-cream placeholder-cream/15 outline-none border-none w-full resize-none py-1 leading-relaxed"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="px-8 pb-8">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer inline-flex items-center justify-center gap-2 font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-ink bg-gold py-4 rounded-sm transition-all duration-300 hover:bg-gold-light disabled:opacity-50"
                style={{ color: '#0A0907' }}
              >
                {isSubmitting ? (
                  t("A enviar...", "Sending...")
                ) : (
                  <>
                    {t("Enviar mensagem", "Send message")}
                    <ArrowRight size={12} />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
