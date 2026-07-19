'use client'

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, ExternalLink, FileText, MessageCircle } from "lucide-react";

/* ══════════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════════ */

const SERVICES = [
  {
    seed: "coding-dark",
    numeral: "I",
    titlePt: "Desenvolvimento Web",
    titleEn: "Web Development",
    descPt: "Aplicações Next.js de alta performance e sites interativos 3D.",
    descEn: "High-performance Next.js apps and interactive 3D sites.",
  },
  {
    seed: "artificial-intelligence",
    numeral: "II",
    titlePt: "Integração de IA",
    titleEn: "AI Integration",
    descPt: "Agentes inteligentes personalizados para automatizar processos de negócio.",
    descEn: "Custom intelligent agents to automate business processes.",
  },
  {
    seed: "workflow-automation",
    numeral: "III",
    titlePt: "Automação n8n",
    titleEn: "n8n Automation",
    descPt: "Fluxos de trabalho integrando todas as suas APIs e ferramentas.",
    descEn: "Workflows connecting all your APIs and tools.",
  },
  {
    seed: "web-design-premium",
    numeral: "IV",
    titlePt: "Web Design Premium",
    titleEn: "Premium Web Design",
    descPt: "Interfaces estéticas, dinâmicas e focadas em conversão.",
    descEn: "Aesthetic, dynamic, and conversion-focused interfaces.",
  },
  {
    seed: "mobile-first",
    numeral: "V",
    titlePt: "Mobile-First Apps",
    titleEn: "Mobile-First Apps",
    descPt: "Experiências web otimizadas para smartphones e tablets.",
    descEn: "Web experiences optimized for smartphones and tablets.",
  },
  {
    seed: "seo-search",
    numeral: "VI",
    titlePt: "Otimização de SEO",
    titleEn: "SEO Optimization",
    descPt: "SEO técnico para alcançar o topo das pesquisas orgânicas.",
    descEn: "Technical SEO to reach the top of organic searches.",
  },
  {
    seed: "analytics-dashboard",
    numeral: "VII",
    titlePt: "Métricas & Analytics",
    titleEn: "Metrics & Analytics",
    descPt: "Dashboards analíticos para monitorizar vendas e conversão.",
    descEn: "Analytical dashboards to monitor sales and conversion.",
  },
  {
    seed: "support-maintenance",
    numeral: "VIII",
    titlePt: "Manutenção Estúdio",
    titleEn: "Maintenance Studio",
    descPt: "Suporte e melhoria contínua de software e automações.",
    descEn: "Support and continuous improvement of software and automations.",
  },
];

const PORTFOLIO = [
  {
    name: "Jaine Carvalho",
    rolePt: "Clínica de Estética",
    roleEn: "Aesthetics Clinic",
    accentColor: "#C9A55A",
    imgSeed: "beauty-salon-interior",
    quotePt: "Com o sistema de reservas integrado no WhatsApp, reduzimos as faltas a zero. As nossas clientes recebem lembretes automáticos e podem reagendar sozinhas 24/7.",
    quoteEn: "With the WhatsApp booking integration, we reduced no-shows to zero. Our clients get automatic reminders and can reschedule on their own 24/7.",
    metrics: [
      { value: "0%", labelPt: "No-shows", labelEn: "No-shows" },
      { value: "+85%", labelPt: "Retenção", labelEn: "Retention" },
    ],
    stack: ["Next.js", "n8n", "WhatsApp API"],
    url: "https://jaine-carvalho-beauty.vercel.app",
  },
  {
    name: "Grande Brilho",
    rolePt: "Estética Automotiva",
    roleEn: "Car Detailing",
    accentColor: "#B07040",
    imgSeed: "car-detailing-workshop",
    quotePt: "A automação de orçamentos e agendamentos pelo WhatsApp facilitou imenso a gestão diária. Eliminámos horas de trabalho manual a responder a dúvidas básicas.",
    quoteEn: "Automating quotes and scheduling via WhatsApp made daily management so much easier. We eliminated hours of manual work replying to basic questions.",
    metrics: [
      { value: "12h", labelPt: "Poupança / semana", labelEn: "Saved / week" },
      { value: "-70%", labelPt: "Trabalho manual", labelEn: "Manual work" },
    ],
    stack: ["Next.js", "n8n", "WhatsApp API"],
    url: "https://grande-brilho.vercel.app",
  },
  {
    name: "Tobia's Bar",
    rolePt: "Gastronomia",
    roleEn: "Gastronomy",
    accentColor: "#C9A55A",
    imgSeed: "restaurant-interior-dark",
    quotePt: "O novo website com o tour virtual 3D e o sistema de reservas automatizado transformou a nossa presença. As mesas de sexta e sábado esgotam agora com dias de antecedência.",
    quoteEn: "The new website with the 3D virtual tour and automated booking system transformed our presence. Friday and Saturday tables now sell out days in advance.",
    metrics: [
      { value: "+40%", labelPt: "Clientes", labelEn: "Clients" },
      { value: "100%", labelPt: "Reservas", labelEn: "Bookings" },
    ],
    stack: ["Next.js", "Spline 3D", "WhatsApp API"],
    url: "https://tobias-bar.vercel.app",
  },
];

const PROCESS_STEPS = [
  {
    numeral: "I",
    titlePt: "Diagnóstico",
    titleEn: "Diagnosis",
    descPt: "Começamos com uma conversa honesta. Queremos entender a história da sua empresa, os seus clientes e o que está realmente em jogo — antes de escrever uma linha de código.",
    descEn: "We start with an honest conversation. We want to understand your company's story, your customers, and what is truly at stake — before writing a single line of code.",
  },
  {
    numeral: "II",
    titlePt: "Estratégia",
    titleEn: "Strategy",
    descPt: "Desenhamos a arquitetura digital ideal — site, automações, IA — com base nos objetivos reais do seu negócio. Sem jargão, sem overkill.",
    descEn: "We design the ideal digital architecture — website, automations, AI — based on your real business goals. No jargon, no overkill.",
  },
  {
    numeral: "III",
    titlePt: "Construção",
    titleEn: "Construction",
    descPt: "Construímos cada detalhe com intenção. Design que respira identidade. Código que não volta para manutenção em seis meses.",
    descEn: "We build every detail with intention. Design that breathes identity. Code that won't come back for maintenance in six months.",
  },
  {
    numeral: "IV",
    titlePt: "Lançamento",
    titleEn: "Launch",
    descPt: "Lançamento não é o fim — é o início. Monitoramos, ajustamos e melhoramos continuamente para que o seu investimento continue a crescer.",
    descEn: "Launch is not the end — it's the beginning. We monitor, adjust and continuously improve so your investment keeps growing.",
  },
];

const MARQUEE_ITEMS = [
  "Design", "Narrativa", "Software", "Automação", "Identidade",
  "Experiência", "Conversão", "Inovação", "Artesanato Digital",
  "Design", "Narrativa", "Software", "Automação", "Identidade",
  "Experiência", "Conversão", "Inovação", "Artesanato Digital",
];

/* ══════════════════════════════════════════════════════════
   HOOKS
══════════════════════════════════════════════════════════ */

function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

/* ══════════════════════════════════════════════════════════
   SUB-COMPONENTS
══════════════════════════════════════════════════════════ */

function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const words = text.split(' ');
  return (
    <span ref={ref} className={`word-reveal-container ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="word">
          <span className="word-inner" style={{ transitionDelay: `${i * 0.055}s` }}>
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

function SitePreview({ url, name, accentColor }: { url: string; name: string; accentColor: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="portfolio-img-wrap relative h-full w-full overflow-hidden">
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${accentColor}22, #0A090722)` }}
      >
        <span className="font-display text-4xl font-bold text-cream/10">{name}</span>
      </div>
      {!failed && (
        <iframe
          src={url}
          title={`${name} preview`}
          className="pointer-events-none absolute left-0 top-0 h-[400%] w-[400%] origin-top-left scale-[0.25] border-0"
          loading="lazy"
          tabIndex={-1}
          onError={() => setFailed(true)}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/20 via-transparent to-ink/30 transition-opacity duration-500" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/70 to-transparent" />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════════════ */

export default function Home() {
  const { t } = useLanguage();

  // Services accordion
  const [openSlice, setOpenSlice] = useState(0);

  // ROI Calculator
  const [hours, setHours] = useState(15);
  const [hourlyCost, setHourlyCost] = useState(35);
  const [efficiency, setEfficiency] = useState(70);
  const [techCost, setTechCost] = useState(500);

  const hoursSaved = hours * (efficiency / 100);
  const monthlySavings = hoursSaved * hourlyCost * 4.33;
  const annualSavings = monthlySavings * 12;
  const netSavings = Math.max(0, annualSavings - techCost);
  const roi = techCost > 0 ? (netSavings / techCost) * 100 : 0;

  const openContact = useCallback(() => {
    const btn = document.querySelector<HTMLButtonElement>('header button[class*="bg-gold"]');
    if (btn) btn.click();
  }, []);

  return (
    <div className="relative w-full overflow-x-hidden">

      {/* ═══════════════════════════════════════════════════════
          1. HERO — editorial split, tipográfico puro, sem robô
      ═══════════════════════════════════════════════════════ */}
      <section
        className="editorial-grain relative min-h-screen flex overflow-hidden bg-ink"
        aria-label="Hero"
      >
        {/* Left column — typography */}
        <div className="relative z-10 flex flex-col justify-end pb-20 pt-36 px-8 md:px-16 lg:px-24 lg:w-[58%]">
          {/* Top thin rule + label */}
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px w-10 bg-gold opacity-60" />
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-cream/35">
              {t("Estúdio de Design & Tecnologia", "Design & Technology Studio")}
            </span>
          </div>

          {/* Main heading — 2-3 lines, serif */}
          <h1
            className="font-display font-bold text-cream leading-[0.92] tracking-tight"
            style={{ fontSize: 'clamp(3.2rem, 7.5vw, 7.8rem)' }}
          >
            {t("Não fazemos", "We don't make")}<br />
            <em className="not-italic text-gold">{t("sites.", "websites.")}</em><br />
            {t("Criamos identidades.", "We create identities.")}
          </h1>

          {/* Subtitle */}
          <p
            className="mt-8 max-w-md font-sans leading-relaxed text-cream/45"
            style={{ fontSize: 'clamp(0.875rem, 1.2vw, 1rem)' }}
          >
            {t(
              "Software feito com alma. Para empresas com história.",
              "Software made with soul. For companies with a story."
            )}
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <button
              onClick={openContact}
              className="cursor-pointer inline-flex items-center gap-2 font-sans text-[11px] font-bold tracking-[0.18em] uppercase text-ink bg-gold px-8 py-4 rounded-sm transition-all duration-400 hover:bg-gold-light hover:shadow-[0_8px_40px_rgba(201,165,90,0.35)]"
              style={{ color: '#0A0907' }}
            >
              {t("Conta a tua história", "Tell your story")}
              <ArrowRight size={13} />
            </button>
            <a
              href="#portfolio"
              className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-cream/40 hover:text-cream/70 transition-colors inline-flex items-center gap-2"
            >
              {t("Ver trabalho", "See work")} ↓
            </a>
          </div>
        </div>

        {/* Right column — documentary photo */}
        <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[44%] overflow-hidden">
          <img
            src="https://picsum.photos/seed/studio-editorial-work/900/1200"
            alt="Studio work"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: 'grayscale(0.6) contrast(1.2) brightness(0.55)' }}
          />
          {/* Gradient into left col */}
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/20 to-transparent" />
          {/* Bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
          {/* Vertical rule */}
          <div className="absolute left-0 top-16 bottom-16 w-px bg-cream/[0.06]" />
        </div>

        {/* Bottom strip */}
        <div className="absolute bottom-0 inset-x-0 z-10 flex items-center justify-between px-8 md:px-16 lg:px-24 pb-8 border-t border-cream/[0.05]">
          <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-cream/20">
            Elion Studio · {new Date().getFullYear()}
          </span>
          <div className="flex items-center gap-3 text-cream/20">
            <div className="h-7 w-px bg-cream/20 animate-pulse" />
            <span className="font-sans text-[9px] uppercase tracking-widest">Scroll</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          2. MARQUEE — valores em movimento contínuo
      ═══════════════════════════════════════════════════════ */}
      <div className="overflow-hidden bg-cream border-y border-ink/[0.06] py-4">
        <div className="marquee-track">
          {MARQUEE_ITEMS.map((item, i) => (
            <span key={i} className="flex items-center gap-6 px-6">
              <span className="font-display text-[13px] font-medium tracking-wider text-ink/50 whitespace-nowrap">
                {item}
              </span>
              <span className="inline-block w-1 h-1 rounded-full bg-gold opacity-60" />
            </span>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          3. MANIFESTO — fundo creme, word reveal
      ═══════════════════════════════════════════════════════ */}
      <section className="bg-cream px-8 py-32 md:px-16 md:py-48 lg:px-28">
        <div className="mx-auto max-w-[1100px]">

          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-14">
            <div className="h-px w-8 bg-gold" />
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-ink/40">
              {t("A nossa filosofia", "Our philosophy")}
            </span>
          </div>

          {/* Large serif word-reveal quote */}
          <p
            className="font-display font-medium leading-[1.15] text-ink"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 4.2rem)' }}
          >
            <WordReveal
              text={t(
                "Cada projeto começa com uma pergunta. O que está realmente em jogo?",
                "Every project begins with a question. What is truly at stake?"
              )}
            />
          </p>

          {/* Body paragraph */}
          <p
            className="mt-12 max-w-2xl font-sans leading-[1.85] text-ink/55"
            style={{ fontSize: 'clamp(0.9rem, 1.1vw, 1.05rem)' }}
          >
            {t(
              "Não construímos apenas interfaces. Criamos arquiteturas digitais onde cada linha de código serve uma narrativa — e cada fluxo de automação liberta potencial humano.",
              "We don't just build interfaces. We create digital architectures where every line of code serves a narrative — and every automation flow unlocks human potential."
            )}
          </p>

          {/* Stats row — editorial grid */}
          <div className="mt-20 grid grid-cols-3 gap-0 border-t border-ink/[0.08] pt-14 max-w-lg">
            {[
              { value: "3+", labelPt: "Projetos entregues", labelEn: "Projects delivered" },
              { value: "100%", labelPt: "Clientes satisfeitos", labelEn: "Satisfied clients" },
              { value: "24/7", labelPt: "Automações ativas", labelEn: "Active automations" },
            ].map((stat, i) => (
              <div key={i} className={`flex flex-col gap-2 ${i > 0 ? 'pl-8 border-l border-ink/[0.08]' : ''}`}>
                <span
                  className="font-display font-bold text-ink leading-none"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
                >
                  {stat.value}
                </span>
                <span className="font-sans text-[11px] text-ink/40 leading-tight">
                  {t(stat.labelPt, stat.labelEn)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          4. PROCESSO — fundo escuro, numerais romanos
      ═══════════════════════════════════════════════════════ */}
      <section className="editorial-grain bg-ink px-8 py-28 md:px-16 md:py-40 lg:px-28">
        <div className="mx-auto max-w-[1100px]">

          <div className="flex items-center gap-4 mb-16">
            <div className="h-px w-8 bg-gold" />
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-cream/30">
              {t("O nosso processo", "Our process")}
            </span>
          </div>

          <h2
            className="font-display font-bold text-cream mb-16 leading-[1.05]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            {t("Da conversa ao lançamento.", "From conversation to launch.")}
          </h2>

          {/* Steps grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-cream/[0.07]">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={i}
                className={`group flex flex-col gap-4 py-12 px-0
                  ${i % 2 === 0 ? 'md:pr-16 border-b border-cream/[0.07]' : 'md:pl-16 border-b border-cream/[0.07] md:border-l md:border-ink/0'}
                  hover:bg-cream/[0.02] transition-colors duration-500`}
                style={{ borderColor: i % 2 === 1 ? 'rgba(245,243,238,0.04)' : undefined }}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className="font-display font-bold text-gold/25 group-hover:text-gold/40 transition-colors leading-none"
                    style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
                  >
                    {step.numeral}
                  </span>
                  <h3
                    className="font-display font-semibold text-cream leading-tight"
                    style={{ fontSize: 'clamp(1.2rem, 2vw, 1.6rem)' }}
                  >
                    {t(step.titlePt, step.titleEn)}
                  </h3>
                </div>
                <p
                  className="font-sans leading-relaxed text-cream/45 max-w-sm"
                  style={{ fontSize: 'clamp(0.875rem, 1vw, 0.95rem)' }}
                >
                  {t(step.descPt, step.descEn)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          5. SERVIÇOS — fundo creme, accordion horizontal
      ═══════════════════════════════════════════════════════ */}
      <section id="services" className="bg-cream px-8 py-28 md:px-16 md:py-40 lg:px-28">
        <div className="mx-auto max-w-[1100px]">

          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-gold" />
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-ink/40">
              {t("O que construímos", "What we build")}
            </span>
          </div>

          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <h2
              className="font-display font-bold text-ink leading-[1.0]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)' }}
            >
              {t("Oito serviços.", "Eight services.")}<br />
              <em className="not-italic text-gold">{t("Uma obsessão.", "One obsession.")}</em>
            </h2>
            <p className="font-sans text-[13px] text-ink/40 max-w-xs leading-relaxed">
              {t(
                "Cada disciplina existe para que a sua marca seja inconfundível.",
                "Each discipline exists to make your brand unmistakable."
              )}
            </p>
          </div>

          {/* Desktop accordion */}
          <div className="accordion-track hidden md:flex rounded-sm overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.12)]">
            {SERVICES.map((srv, i) => (
              <div
                key={i}
                className={`accordion-slice ${openSlice === i ? 'acc-open' : ''}`}
                onMouseEnter={() => setOpenSlice(i)}
                onClick={() => setOpenSlice(i)}
              >
                {/* Gold top line */}
                <div className="acc-line" />

                {/* Background image */}
                <img
                  src={`https://picsum.photos/seed/${srv.seed}/800/600`}
                  alt={t(srv.titlePt, srv.titleEn)}
                  className="acc-img"
                />
                <div className="acc-overlay" />

                {/* Numeral — always visible */}
                <span className="acc-num">{srv.numeral}</span>

                {/* Vertical title — collapsed state */}
                <span className="acc-title-v">{t(srv.titlePt, srv.titleEn)}</span>

                {/* Expanded content */}
                <div className="acc-content">
                  <h3 className="font-display font-bold text-cream mb-3 leading-tight" style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.5rem)' }}>
                    {t(srv.titlePt, srv.titleEn)}
                  </h3>
                  <p className="font-sans text-sm text-cream/60 leading-relaxed mb-6 max-w-xs">
                    {t(srv.descPt, srv.descEn)}
                  </p>
                  <button
                    onClick={(e) => { e.stopPropagation(); openContact(); }}
                    className="cursor-pointer inline-flex items-center gap-2 font-sans text-[10px] font-bold tracking-[0.18em] uppercase text-ink bg-gold px-5 py-2.5 rounded-sm hover:bg-gold-light transition-colors w-fit"
                    style={{ color: '#0A0907' }}
                  >
                    {t("Saber Mais", "Learn More")}
                    <ArrowRight size={11} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile cards */}
          <div className="md:hidden grid grid-cols-1 gap-3">
            {SERVICES.map((srv, i) => (
              <div key={i} className="relative overflow-hidden rounded-sm group cursor-pointer"
                style={{ minHeight: '120px' }}>
                <img
                  src={`https://picsum.photos/seed/${srv.seed}/600/300`}
                  alt={t(srv.titlePt, srv.titleEn)}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ filter: 'grayscale(0.5) contrast(1.1) brightness(0.5)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-ink/30" />
                <div className="relative z-10 p-5 flex items-center justify-between">
                  <div>
                    <span className="font-display text-xs text-gold/60 block mb-1">{srv.numeral}</span>
                    <h3 className="font-display font-bold text-cream text-lg">{t(srv.titlePt, srv.titleEn)}</h3>
                    <p className="font-sans text-xs text-cream/50 mt-1">{t(srv.descPt, srv.descEn)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          6. PORTFOLIO — fundo escuro, cards cinematográficos
      ═══════════════════════════════════════════════════════ */}
      <section id="portfolio" className="editorial-grain bg-ink px-8 py-28 md:px-16 md:py-40 lg:px-28">
        <div className="mx-auto max-w-[1100px]">

          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-gold" />
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-cream/30">
              {t("Quem confia em nós", "Who trusts us")}
            </span>
          </div>

          <h2
            className="font-display font-bold text-cream mb-4 leading-[1.05]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            {t("Empresas que escolheram", "Companies that chose to")}{" "}
            <span className="animated-underline animated-underline-active text-gold">
              {t("crescer com estrutura.", "grow with structure.")}
            </span>
          </h2>

          <p className="font-sans text-[13px] text-cream/35 max-w-lg mb-16 leading-relaxed">
            {t(
              "Cada cliente aqui é um projeto onde levámos integridade, excelência e profundidade até ao último pixel.",
              "Each client here is a project where we applied integrity, excellence and depth to the last pixel."
            )}
          </p>

          <div className="flex flex-col gap-8">
            {PORTFOLIO.map((client, idx) => (
              <article
                key={idx}
                className="portfolio-card card-lift group relative flex flex-col md:flex-row overflow-hidden border border-cream/[0.07] rounded-sm"
                style={{ background: 'rgba(245,243,238,0.02)', boxShadow: '0 12px 60px rgba(0,0,0,0.35)' }}
              >
                {/* Ghost number */}
                <span
                  className="pointer-events-none absolute right-6 top-4 z-20 font-display font-black md:text-[120px] text-8xl leading-none select-none"
                  style={{ color: 'rgba(245,243,238,0.025)' }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                {/* Gold accent line on hover */}
                <div
                  className="absolute inset-x-0 top-0 z-20 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, ${client.accentColor}, transparent)` }}
                />

                {/* Site preview — 42% */}
                <div className="card-img-wrap relative h-[220px] md:h-auto md:w-[42%]">
                  <SitePreview url={client.url} name={client.name} accentColor={client.accentColor} />
                  <span
                    className="absolute left-4 top-4 z-10 inline-flex items-center px-3 py-1 font-sans text-[9px] font-bold uppercase tracking-wider text-cream"
                    style={{ background: `${client.accentColor}22`, border: `1px solid ${client.accentColor}40`, borderRadius: '2px' }}
                  >
                    {t(client.rolePt, client.roleEn)}
                  </span>
                </div>

                {/* Content — 58% */}
                <div className="relative flex flex-1 flex-col gap-5 p-7 md:p-10">
                  <h3 className="font-display font-bold text-cream leading-tight" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)' }}>
                    {client.name}
                  </h3>

                  {/* Metrics */}
                  <div className="flex flex-wrap items-center gap-0">
                    {client.metrics.map((m, mi) => (
                      <React.Fragment key={mi}>
                        {mi > 0 && <span className="h-8 w-px bg-cream/[0.08] mx-6" />}
                        <div className="flex flex-col gap-0.5">
                          <span className="font-display font-bold text-gold leading-none" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}>
                            {m.value}
                          </span>
                          <span className="font-sans text-[10px] uppercase tracking-wider text-cream/35">
                            {t(m.labelPt, m.labelEn)}
                          </span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote
                    className="font-display text-[0.95rem] italic leading-relaxed text-cream/50 border-l-2 pl-5"
                    style={{ borderColor: `${client.accentColor}50` }}
                  >
                    &ldquo;{t(client.quotePt, client.quoteEn)}&rdquo;
                  </blockquote>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-2">
                    {client.stack.map((tech) => (
                      <span key={tech} className="font-sans text-[10px] text-cream/40 border border-cream/[0.07] px-2.5 py-1 rounded-sm">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex flex-wrap gap-3">
                    <a
                      href={client.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-sans text-[10px] font-bold uppercase tracking-wider text-ink bg-gold px-5 py-2.5 rounded-sm hover:bg-gold-light transition-colors"
                      style={{ color: '#0A0907' }}
                    >
                      {t("Ver Site", "View Site")}
                      <ExternalLink size={11} />
                    </a>
                    <a
                      href={`${client.url}?case=study`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-sans text-[10px] font-semibold uppercase tracking-wider text-cream/40 border border-cream/[0.08] px-5 py-2.5 rounded-sm hover:text-cream hover:border-cream/20 transition-all"
                    >
                      {t("Case Study", "Case Study")}
                      <FileText size={11} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          7. CALCULADORA — fundo creme, editorial dois lados
      ═══════════════════════════════════════════════════════ */}
      <section className="bg-cream px-8 py-28 md:px-16 md:py-40 lg:px-28">
        <div className="mx-auto max-w-[1100px]">

          <div className="flex items-center gap-4 mb-14">
            <div className="h-px w-8 bg-gold" />
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-ink/40">
              {t("Calculadora de impacto", "Impact calculator")}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left — copy */}
            <div>
              <h2
                className="font-display font-bold text-ink mb-6 leading-[1.05]"
                style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
              >
                {t("Simule o impacto da automação no seu negócio.", "Simulate automation's impact on your business.")}
              </h2>
              <p className="font-sans text-[14px] text-ink/50 leading-relaxed max-w-sm">
                {t(
                  "Ajuste os valores e veja em tempo real quanto tempo e dinheiro pode economizar mensalmente ao automatizar tarefas repetitivas.",
                  "Adjust the values and see in real time how much time and money you can save monthly by automating repetitive tasks."
                )}
              </p>

              {/* Result — big editorial number */}
              <div className="mt-12 border-t border-ink/[0.08] pt-10">
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-ink/35 block mb-3">
                  {t("Poupança líquida anual estimada", "Estimated annual net savings")}
                </span>
                <span
                  className="font-display font-bold text-ink block leading-none"
                  style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}
                >
                  {netSavings.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })}
                </span>
                <div className="flex items-center gap-6 mt-6">
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-ink/35 block">{t("Horas poupadas/semana", "Hours saved/week")}</span>
                    <span className="font-display font-bold text-xl text-ink">{hoursSaved.toFixed(1)}h</span>
                  </div>
                  <span className="h-8 w-px bg-ink/10" />
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-ink/35 block">ROI</span>
                    <span className="font-display font-bold text-xl text-ink">{roi.toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — sliders */}
            <div className="flex flex-col gap-8 p-8 border border-ink/[0.08] rounded-sm bg-white/50">
              {[
                { label: t("Horas perdidas / semana", "Hours wasted / week"), val: hours, setter: setHours, min: 5, max: 100, step: 5, display: `${hours}h` },
                { label: t("Custo médio / hora (€)", "Average cost / hour (€)"), val: hourlyCost, setter: setHourlyCost, min: 15, max: 150, step: 5, display: `${hourlyCost}€` },
                { label: t("Eficiência da automação (%)", "Automation efficiency (%)"), val: efficiency, setter: setEfficiency, min: 40, max: 100, step: 5, display: `${efficiency}%` },
                { label: t("Custo da tecnologia / mês (€)", "Technology cost / month (€)"), val: techCost, setter: setTechCost, min: 100, max: 3000, step: 100, display: `${techCost}€` },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[12px] text-ink/55">{item.label}</span>
                    <span className="font-display font-bold text-ink text-lg">{item.display}</span>
                  </div>
                  <input
                    type="range"
                    min={item.min}
                    max={item.max}
                    step={item.step}
                    value={item.val}
                    onChange={(e) => item.setter(Number(e.target.value))}
                    className="w-full"
                    style={{
                      background: `linear-gradient(to right, #C9A55A ${((item.val - item.min) / (item.max - item.min)) * 100}%, rgba(28,26,24,0.1) 0%)`,
                      height: '2px'
                    }}
                  />
                </div>
              ))}
              <button
                onClick={openContact}
                className="cursor-pointer mt-2 w-full inline-flex items-center justify-center gap-2 font-sans text-[11px] font-bold tracking-[0.18em] uppercase text-ink bg-gold py-4 rounded-sm hover:bg-gold-light transition-colors"
                style={{ color: '#0A0907' }}
              >
                {t("Quero automatizar o meu negócio", "I want to automate my business")}
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          8. DEPOIMENTOS — fundo escuro, quotes em serif
      ═══════════════════════════════════════════════════════ */}
      <section className="editorial-grain bg-ink px-8 py-28 md:px-16 md:py-40 lg:px-28">
        <div className="mx-auto max-w-[1100px]">

          <div className="flex items-center gap-4 mb-14">
            <div className="h-px w-8 bg-gold" />
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-cream/30">
              {t("O que dizem de nós", "What they say about us")}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-cream/[0.07]">
            {PORTFOLIO.map((client, i) => (
              <div
                key={i}
                className={`py-12 flex flex-col gap-6 ${i > 0 ? 'md:pl-10 md:border-l border-cream/[0.07]' : ''} ${i < 2 ? 'md:pr-10' : ''}`}
              >
                <blockquote className="font-display text-[1.05rem] italic leading-relaxed text-cream/65">
                  &ldquo;{t(client.quotePt, client.quoteEn)}&rdquo;
                </blockquote>
                <div className="flex flex-col gap-0.5 mt-auto">
                  <div className="h-px w-8 bg-gold opacity-50 mb-4" />
                  <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-cream/60">
                    {client.name}
                  </span>
                  <span className="font-sans text-[10px] text-cream/30">
                    {t(client.rolePt, client.roleEn)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          9. CTA FINAL — o mais escuro, tipográfico
      ═══════════════════════════════════════════════════════ */}
      <section
        className="editorial-grain relative overflow-hidden px-8 py-40 md:px-16 md:py-52 lg:px-28 text-left"
        style={{ background: '#080604' }}
      >
        {/* Faint gold ambient */}
        <div
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(ellipse, #C9A55A, transparent 70%)', filter: 'blur(80px)' }}
        />

        <div className="relative mx-auto max-w-[1100px]">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px w-8 bg-gold opacity-50" />
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-cream/20">
              {t("Vamos trabalhar juntos", "Let's work together")}
            </span>
          </div>

          <h2
            className="font-display font-bold text-cream mb-8 leading-[0.95]"
            style={{ fontSize: 'clamp(3rem, 7.5vw, 7.5rem)' }}
          >
            {t("Conta-nos a", "Tell us")}<br />
            <em className="not-italic text-gold">{t("tua história.", "your story.")}</em>
          </h2>

          <p className="font-display italic text-cream/40 mb-14 max-w-md leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)' }}>
            {t(
              "\"A tecnologia é a ferramenta. A história é o que construímos.\"",
              "\"Technology is the tool. The story is what we build.\""
            )}
          </p>

          <button
            onClick={openContact}
            className="cursor-pointer inline-flex items-center gap-3 font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-ink bg-gold px-10 py-5 rounded-sm transition-all duration-400 hover:bg-gold-light hover:shadow-[0_12px_60px_rgba(201,165,90,0.4)] hover:-translate-y-0.5"
            style={{ color: '#0A0907' }}
          >
            {t("Iniciar Projeto", "Start Project")}
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* ══ WhatsApp flutuante ══ */}
      <a
        href="https://wa.me/351XXXXXXXXX?text=Olá%20Elion%20Studio!"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="wa-float fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_4px_24px_rgba(37,211,102,0.45)] transition-transform duration-300 hover:scale-110"
      >
        <MessageCircle size={26} strokeWidth={1.75} className="text-white" fill="white" />
      </a>
    </div>
  );
}