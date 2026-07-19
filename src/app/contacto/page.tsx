'use client'

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Card } from '@/components/ui/card';
import { MessageSquare, Mail, Phone, ShieldCheck, ChevronDown } from 'lucide-react';

const inputClass =
  'w-full bg-surface-dark border border-border-light rounded-lg px-4 py-3 text-text-light placeholder:text-text-light/40 focus:outline-none focus:border-brand-elion focus:ring-1 focus:ring-brand-elion/40 transition-colors';

export default function ContactPage() {
  const { t } = useLanguage();
  
  // Form States
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Accordion State
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const faqs = [
    {
      qPt: "Quanto tempo demora a fazer um site?",
      qEn: "How long does it take to build a website?",
      aPt: "Depende da complexidade do projeto. Uma landing page simples pode ser entregue em 5-7 dias. Um site institucional completo leva geralmente de 2 a 4 semanas. Um e-commerce com funcionalidades avançadas pode levar de 4 a 8 semanas. Em todos os casos, damos um prazo realista antes de iniciar o trabalho — e cumprimo-lo.",
      aEn: "It depends on the project's complexity. A simple landing page can be delivered in 5-7 days. A complete institutional website typically takes 2 to 4 weeks. An e-commerce with advanced features can take 4 to 8 weeks. In all cases, we provide a realistic deadline before starting work — and we meet it."
    },
    {
      qPt: "Qual é o investimento médio para um site?",
      qEn: "What is the average investment for a website?",
      aPt: "Cada projeto é diferente, mas a nível orientativo: landing pages a partir de €350, sites institucionais a partir de €700 e lojas online a partir de €900. Estes valores dependem das funcionalidades, volume de conteúdo e integrações necessárias. Enviamos sempre um orçamento detalhado após a primeira conversa.",
      aEn: "Each project is different, but as a guideline: landing pages from €350, institutional websites from €700, and online stores from €900. These values depend on the features, content volume, and required integrations. We always send a detailed quote after the first conversation."
    },
    {
      qPt: "Trabalham com empresas de qualquer dimensão?",
      qEn: "Do you work with companies of any size?",
      aPt: "Sim. Trabalhamos com profissionais liberais, pequenas e médias empresas, e negócios locais. O nosso processo é adaptado à dimensão e fase de cada cliente — desde o primeiro site até a uma solução digital avançada com automação e IA.",
      aEn: "Yes. We work with freelancers, small and medium businesses, and local businesses. Our process is adapted to the size and stage of each client — from the first website to an advanced digital solution with automation and AI."
    },
    {
      qPt: "O que acontece após a entrega do projeto?",
      qEn: "What happens after the project is delivered?",
      aPt: "Todos os projetos incluem um período de suporte pós-entrega para correção de bugs e ajustes menores. Oferecemos também planos de manutenção mensal para quem quer garantir que o site funciona sempre perfeitamente — com updates de segurança, backups e otimizações regulares.",
      aEn: "All projects include a post-delivery support period for bug fixes and minor adjustments. We also offer monthly maintenance plans for those who want to ensure the site always works perfectly — with security updates, backups, and regular optimizations."
    },
    {
      qPt: "Posso editar o meu site depois de entregue?",
      qEn: "Can I edit my website after delivery?",
      aPt: "Sim. Para projetos com CMS (sistema de gestão de conteúdo), entregamos o site com um painel de administração simples que permite editar textos, imagens e conteúdos sem qualquer conhecimento técnico. Para projetos mais avançados, fazemos formação e entregamos documentação.",
      aEn: "Yes. For projects with a CMS (content management system), we deliver the site with a simple administration panel that allows editing texts, images, and content without any technical knowledge. For more advanced projects, we provide training and deliver documentation."
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      alert(t('Por favor, aceite os termos de consentimento.', 'Please agree to the consent terms.'));
      return;
    }
    
    setIsSubmitting(true);

    // Form fallback: Trigger mailto link on user client side
    const subject = encodeURIComponent(`Contacto via site — ${company || name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\n` +
      `Email: ${email}\n` +
      (company ? `Empresa: ${company}\n` : '') +
      (phone ? `Telefone: ${phone}\n` : '') +
      `Serviço: ${service}\n\n` +
      `Mensagem:\n${message}`
    );
    window.location.href = `mailto:elionstudio.comercial@gmail.com?subject=${subject}&body=${body}`;

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="relative min-h-screen w-full bg-bg-dark text-text-light -mt-20 pt-20">
    <div className="relative w-full py-16 px-6 md:px-10 max-w-[1200px] mx-auto text-left">
      {/* Page Hero */}
      <div className="flex flex-col gap-4 mb-16 pt-10">
        <div className="text-xs font-sans font-semibold tracking-widest uppercase text-brand-elion">
          {t("Contacto", "Contact")}
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-text-light">
          {t("Vamos construir algo ", "Let's build something ")}
          <span className="text-gradient">
            {t("juntos.", "together.")}
          </span>
        </h1>
        <p className="text-text-light/60 text-sm md:text-base font-sans max-w-2xl leading-relaxed">
          {t(
            "A primeira conversa é gratuita e sem compromisso. Analisamos o seu negócio e apresentamos uma proposta honesta sobre o que podemos fazer por si.",
            "The first conversation is free and without commitment. We analyze your business and present an honest proposal about what we can do for you."
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
        {/* Left Side: Info Channels */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold tracking-widest uppercase text-brand-elion">
              {t("Informações de Contacto", "Contact Information")}
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-text-light leading-tight">
              {t("Resposta em menos de 24 horas.", "Response in less than 24 hours.")}
            </h2>
            <p className="text-text-light/60 text-sm font-sans leading-relaxed mt-2">
              {t(
                "Prefira o WhatsApp para uma resposta mais rápida. Para projetos complexos, recomendamos preencher o formulário para discutir as suas necessidades em detalhe.",
                "Prefer WhatsApp for a faster response. For complex projects, we recommend filling in the form to discuss your needs in detail."
              )}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <a 
              href="https://wa.me/351923334053" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-5 p-5 rounded-2xl bg-surface-dark border border-border-light hover:border-brand-elion/50 transition-all duration-300 hover:translate-x-1"
            >
              <div className="h-11 w-11 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center text-green-400">
                <MessageSquare size={20} />
              </div>
              <div className="text-left">
                <p className="text-text-light/50 text-[10px] font-bold uppercase tracking-wider">WhatsApp</p>
                <p className="text-text-light text-sm font-semibold">🇵🇹 +351 923 334 053</p>
              </div>
            </a>

            <a 
              href="mailto:elionstudio.comercial@gmail.com" 
              className="flex items-center gap-5 p-5 rounded-2xl bg-surface-dark border border-border-light hover:border-brand-elion/50 transition-all duration-300 hover:translate-x-1"
            >
              <div className="h-11 w-11 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-brand-elion">
                <Mail size={20} />
              </div>
              <div className="text-left">
                <p className="text-text-light/50 text-[10px] font-bold uppercase tracking-wider">E-mail</p>
                <p className="text-text-light text-sm font-semibold">elionstudio.comercial@gmail.com</p>
              </div>
            </a>

            <a 
              href="tel:+351923334053" 
              className="flex items-center gap-5 p-5 rounded-2xl bg-surface-dark border border-border-light hover:border-brand-elion/50 transition-all duration-300 hover:translate-x-1"
            >
              <div className="h-11 w-11 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-400">
                <Phone size={20} />
              </div>
              <div className="text-left">
                <p className="text-text-light/50 text-[10px] font-bold uppercase tracking-wider">
                  {t("Telefone / Chamada", "Phone / Call")}
                </p>
                <p className="text-text-light text-sm font-semibold">🇵🇹 +351 923 334 053</p>
              </div>
            </a>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2.5">
            {[
              t("1ª consulta gratuita", "1st consultation free"),
              t("Resposta < 24h", "Response < 24h"),
              t("Sem compromisso", "No obligation")
            ].map((bdg, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-green-500/25 bg-green-500/10 text-green-400 text-[10px] font-bold tracking-wider uppercase">
                <ShieldCheck size={12} />
                {bdg}
              </span>
            ))}
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7 w-full">
          <Card className="p-8 md:p-10 flex flex-col gap-6 text-left">
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <div className="h-16 w-16 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-display font-bold text-text-light">
                  {t('Mensagem enviada!', 'Message sent!')}
                </h3>
                <p className="text-text-light/60 text-sm max-w-xs font-sans">
                  {t(
                    'Obrigado pelo seu contacto. A nossa equipa irá responder-lhe nas próximas 24 horas.',
                    'Thank you for reaching out. Our team will get back to you within the next 24 hours.'
                  )}
                </p>
              </div>
            ) : (
              <>
                <div>
                  <h3 className="text-xl font-display font-bold text-text-light mb-1">
                    {t("Enviar mensagem", "Send a message")}
                  </h3>
                  <p className="text-text-light/55 text-xs font-sans">
                    {t("Preencha o formulário e entraremos em contacto em menos de 24 horas.", "Fill in the form and we will get in touch within 24 hours.")}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5 font-sans text-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-text-light/55 text-[10px] font-bold uppercase tracking-wider">
                        {t("Nome", "Name")}
                      </label>
                      <input 
                        type="text" required value={name} onChange={(e) => setName(e.target.value)}
                        placeholder={t("O seu nome", "Your name")}
                        className={inputClass}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-text-light/55 text-[10px] font-bold uppercase tracking-wider">
                        {t("Empresa", "Company")}
                      </label>
                      <input 
                        type="text" value={company} onChange={(e) => setCompany(e.target.value)}
                        placeholder={t("(opcional)", "(optional)")}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-text-light/55 text-[10px] font-bold uppercase tracking-wider">E-mail</label>
                    <input 
                      type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="geral@elion.pt"
                      className={inputClass}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-text-light/55 text-[10px] font-bold uppercase tracking-wider">
                      {t("Telefone (opcional)", "Phone (optional)")}
                    </label>
                    <input 
                      type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                      placeholder="+351 900 000 000"
                      className={inputClass}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-text-light/55 text-[10px] font-bold uppercase tracking-wider">
                      {t("Serviço de interesse", "Service of interest")}
                    </label>
                    <select 
                      required value={service} onChange={(e) => setService(e.target.value)}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" className="bg-bg-dark text-text-light">{t("Selecionar serviço...", "Select service...")}</option>
                      <option value="site" className="bg-bg-dark text-text-light">{t("Site Institucional / Corporativo", "Institutional / Corporate Website")}</option>
                      <option value="ecommerce" className="bg-bg-dark text-text-light">{t("Portfólio ou Loja Online (E-commerce)", "Portfolio or Online Store (E-commerce)")}</option>
                      <option value="landing" className="bg-bg-dark text-text-light">{t("Landing Page / Página de Vendas", "Landing Page / Sales Page")}</option>
                      <option value="design" className="bg-bg-dark text-text-light">{t("Design UI/UX", "UI/UX Design")}</option>
                      <option value="automacao" className="bg-bg-dark text-text-light">{t("Automação & Workflows (n8n)", "Automation & Workflows (n8n)")}</option>
                      <option value="ia" className="bg-bg-dark text-text-light">{t("Agentes de IA", "AI Agents")}</option>
                      <option value="crm" className="bg-bg-dark text-text-light">{t("CRM & Atendimento ao Cliente", "CRM & Customer Service")}</option>
                      <option value="chatbot" className="bg-bg-dark text-text-light">{t("Chatbots WhatsApp & Redes Sociais", "WhatsApp & Social Media Chatbots")}</option>
                      <option value="marketing" className="bg-bg-dark text-text-light">{t("Marketing Digital & SEO", "Digital Marketing & SEO")}</option>
                      <option value="outro" className="bg-bg-dark text-text-light">{t("Outro / Não tenho certeza", "Other / I'm not sure")}</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-text-light/55 text-[10px] font-bold uppercase tracking-wider">
                      {t("Mensagem", "Message")}
                    </label>
                    <textarea 
                      required value={message} onChange={(e) => setMessage(e.target.value)}
                      rows={5}
                      placeholder={t("Descreva brevemente o seu projeto...", "Briefly describe your project...")}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <div className="flex items-start gap-3 mt-1 cursor-pointer">
                    <input 
                      type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)}
                      id="consent"
                      className="mt-1 h-4 w-4 rounded border border-border-light bg-surface-dark text-brand-elion focus:ring-brand-elion cursor-pointer accent-brand-elion"
                    />
                    <label htmlFor="consent" className="text-text-light/55 text-xs leading-relaxed cursor-pointer select-none">
                      {t(
                        "Concordo com o tratamento dos meus dados para fins de contacto comercial, conforme a política de privacidade.",
                        "I agree to the processing of my data for commercial contact purposes, in accordance with the privacy policy."
                      )}
                    </label>
                  </div>

                  <button 
                    type="submit" disabled={isSubmitting}
                    className="w-full cursor-pointer mt-4 inline-flex items-center gap-2 justify-center font-sans text-xs font-bold tracking-widest uppercase text-text-light py-4 rounded-xl bg-gradient-to-r from-brand-elion to-brand-sec transition-all duration-300 hover:shadow-[0_4px_25px_rgba(37,99,235,0.4)] disabled:opacity-50"
                  >
                    {isSubmitting ? t("Enviando...", "Sending...") : t("Enviar Mensagem", "Send Message")}
                  </button>
                </form>
              </>
            )}
          </Card>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="py-16 border-t border-border-light max-w-4xl mx-auto">
        <div className="flex flex-col gap-2 mb-12 text-center">
          <span className="text-xs font-bold tracking-widest uppercase text-brand-elion">
            {t("Perguntas frequentes", "Frequently asked questions")}
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-text-light">
            {t("Respostas honestas às dúvidas mais comuns", "Honest answers to the most common questions")}
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div 
                key={idx}
                className="bg-surface-dark border border-border-light rounded-xl overflow-hidden transition-all duration-300 hover:border-brand-elion/40"
              >
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer hover:bg-white/[0.02]"
                >
                  <span className="font-sans font-semibold text-text-light text-sm md:text-base leading-snug">
                    {t(faq.qPt, faq.qEn)}
                  </span>
                  <ChevronDown 
                    size={18} 
                    className={`text-brand-elion transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 font-sans text-xs md:text-sm text-text-light/60 leading-relaxed border-t border-border-light">
                    {t(faq.aPt, faq.aEn)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
    </div>
  );
}
