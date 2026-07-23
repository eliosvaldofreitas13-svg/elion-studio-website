'use client';

import React, { useState, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, ExternalLink, FileText, ChevronDown, Check } from 'lucide-react';

interface DiagnosticoData {
  gargalo: string;
  analiseCausaRaiz: string;
  impactoNegocio: string;
  recomendacoes: string[];
  planoAcao: string;
  ROIEstimado?: string;
}

interface ResponseData {
  sucesso: boolean;
  dados?: {
    diagnostico: {
      cliente: { nome: string; empresa: string; setor: string };
      diagnostico: DiagnosticoData;
      metadados: { modeloUtilizado: string; timestamp: string };
    };
    documento: {
      sucesso: boolean;
      documentoId: string;
      linkVisualizacao: string;
      linkDownloadPdf: string;
    };
    metricas: { tempoProcessamentoMs: number; modeloUtilizado: string };
  };
  erro?: string;
  requestId: string;
}

const SETORES = [
  'Restauração e Hotelaria',
  'Comércio a Retalho',
  'Serviços e Consultoria',
  'Saúde e Bem-Estar',
  'Construção e Imobiliário',
  'Tecnologia e Software',
  'Educação e Formação',
  'Indústria e Manufatura',
  'Logística e Transportes',
  'Agro-alimentar',
  'Outro',
];

const LOADING_MSGS = [
  'A analisar o seu negócio...',
  'A identificar padrões no seu setor...',
  'A calcular o impacto financeiro...',
  'A preparar o plano de ação...',
  'A gerar o documento personalizado...',
];

export default function ElionDiagnosticoPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    setor: 'Restauração e Hotelaria',
    gargaloPrincipal: '',
    email: '',
    telefone: '',
    consentimentoValidado: true,
  });

  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MSGS[0]);
  const [result, setResult] = useState<ResponseData | null>(null);
  const [error, setError] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    let i = 0;
    const interval = setInterval(() => {
      i++;
      setLoadingMsg(LOADING_MSGS[i % LOADING_MSGS.length]);
    }, 2800);

    try {
      const res = await fetch('/api/webhook/atendimento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          email: formData.email || `${formData.nome.toLowerCase().replace(/\s+/g, '')}@elion-triage-temp.com`
        }),
      });
      const data: ResponseData = await res.json();
      clearInterval(interval);
      if (!data.sucesso) throw new Error(data.erro || 'Erro ao processar');
      setResult(data);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch (err: any) {
      clearInterval(interval);
      setError(err.message || 'Erro inesperado. Verifique os dados ou tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const diag = result?.dados?.diagnostico?.diagnostico;
  const cliente = result?.dados?.diagnostico?.cliente;
  const doc = result?.dados?.documento;
  const metricas = result?.dados?.metricas;

  return (
    <div className="relative w-full overflow-x-hidden bg-ink text-cream min-h-screen">
      {/* ── HERO SECTION ── */}
      <section className="relative min-h-[80vh] flex flex-col justify-center items-center overflow-hidden px-6 pt-24 pb-20 border-b border-cream/[0.06]">
        {/* Static vignette overlay instead of active animation filters */}
        <div className="absolute inset-0 bg-ink pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/80 to-ink pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-gold/30 bg-gold/5 rounded-full mb-8 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold-light">
              {t("Motor de Diagnóstico Estratégico", "Strategic Diagnosis Engine")}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display font-bold leading-[1.05] text-cream tracking-tight mb-8" style={{ fontSize: 'clamp(2.4rem, 6.2vw, 5.2rem)' }}>
            {t("Diagnóstico estratégico", "Strategic diagnosis")}<br />
            <em className="not-italic text-gold">{t("personalizado por IA.", "personalized by AI.")}</em>
          </h1>

          {/* Subtitle */}
          <p className="font-sans text-[15px] leading-relaxed text-cream/45 max-w-xl mb-12">
            {t(
              "Descubra em minutos o custo de inação das suas operações, identifique ineficiências ocultas e receba um plano de ação estratégico pronto a executar.",
              "Discover in minutes the cost of inaction in your operations, identify hidden inefficiencies and receive a strategic action plan ready to execute."
            )}
          </p>

          {/* Scroll hint button */}
          <a
            href="#diagnostico-form"
            className="cursor-pointer inline-flex items-center gap-2.5 font-sans text-[11px] font-bold tracking-[0.18em] uppercase text-ink bg-gold px-8 py-4 rounded-sm transition-all duration-400 hover:bg-gold-light hover:shadow-[0_8px_40px_rgba(201,165,90,0.35)]"
            style={{ color: '#0A0907' }}
          >
            {t("Iniciar Diagnóstico Gratuito", "Start Free Diagnosis")}
            <ArrowRight size={13} />
          </a>
        </div>
      </section>

      {/* ── FORM & RESULTS SECTION ── */}
      <section id="diagnostico-form" className="relative px-6 py-28 md:px-16 lg:px-28 bg-ink border-b border-cream/[0.06]">
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/95 to-ink pointer-events-none" />

        <div className="relative z-10 max-w-[1100px] mx-auto">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center mb-20">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-6 bg-gold opacity-60" />
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-cream/35">
                {t("Elion Studio — Analista Digital", "Elion Studio — Digital Analyst")}
              </span>
            </div>
            <h2 className="font-display font-bold text-cream mb-5 leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
              {t("Estrutura e Transparência.", "Structure and Transparency.")}
            </h2>
            <p className="font-sans text-[13px] text-cream/40 max-w-md leading-relaxed">
              {t(
                "Insira as informações básicas da sua PME. O nosso algoritmo processará os dados do seu setor e fornecerá um plano de transformação de 90 dias.",
                "Insert your basic SME information. Our algorithm will process your industry data and provide a 90-day transformation plan."
              )}
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Col — Form (5 cols) */}
            <div className="lg:col-span-5 p-8 border border-cream/[0.08] bg-[#0E0D0B]/75 backdrop-blur-xl rounded-sm">
              <h3 className="font-display text-[15px] font-semibold text-gold uppercase tracking-wider mb-8 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
                {t("Formulário de Entrada", "Entry Form")}
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Nome */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase tracking-[0.15em] text-cream/35">
                    {t("Nome do Responsável", "Responsible Person's Name")}
                  </label>
                  <input
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    placeholder="Ex: Rui Costa"
                    required
                    className="bg-transparent font-sans text-sm text-cream placeholder-cream/15 outline-none border-b border-cream/10 py-1.5 focus:border-gold transition-colors"
                  />
                </div>

                {/* Empresa */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase tracking-[0.15em] text-cream/35">
                    {t("Nome da Empresa", "Company Name")}
                  </label>
                  <input
                    type="text"
                    name="empresa"
                    value={formData.empresa}
                    onChange={handleChange}
                    placeholder="Ex: LusoCafés Lda"
                    required
                    className="bg-transparent font-sans text-sm text-cream placeholder-cream/15 outline-none border-b border-cream/10 py-1.5 focus:border-gold transition-colors"
                  />
                </div>

                {/* Setor */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase tracking-[0.15em] text-cream/35">
                    {t("Setor de Atividade", "Activity Sector")}
                  </label>
                  <div className="relative">
                    <select
                      name="setor"
                      value={formData.setor}
                      onChange={handleChange}
                      className="w-full bg-transparent font-sans text-sm text-cream outline-none border-b border-cream/10 py-1.5 focus:border-gold transition-colors cursor-pointer appearance-none"
                    >
                      {SETORES.map(s => (
                        <option key={s} value={s} className="bg-ink text-cream">
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={14} className="absolute right-1 top-2.5 text-cream/30 pointer-events-none" />
                  </div>
                </div>

                {/* Telefone */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase tracking-[0.15em] text-cream/35">
                    {t("Telefone / WhatsApp", "Phone / WhatsApp")}
                  </label>
                  <input
                    type="tel"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleChange}
                    placeholder="Ex: +351 912 345 678"
                    required
                    className="bg-transparent font-sans text-sm text-cream placeholder-cream/15 outline-none border-b border-cream/10 py-1.5 focus:border-gold transition-colors"
                  />
                </div>

                {/* Gargalo */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] uppercase tracking-[0.15em] text-cream/35">
                    {t("Qual o maior gargalo operacional?", "What is the biggest operational bottleneck?")}
                  </label>
                  <textarea
                    name="gargaloPrincipal"
                    value={formData.gargaloPrincipal}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Descreva as tarefas que consomem mais tempo ou erros manuais no dia a dia da equipa..."
                    required
                    className="bg-transparent font-sans text-sm text-cream placeholder-cream/15 outline-none border-b border-cream/10 py-1.5 focus:border-gold transition-colors resize-none leading-relaxed"
                  />
                </div>

                {/* RGPD */}
                <div className="flex items-start gap-3 mt-2">
                  <input
                    type="checkbox"
                    id="consentimento"
                    checked={formData.consentimentoValidado}
                    onChange={e => setFormData(p => ({ ...p, consentimentoValidado: e.target.checked }))}
                    className="mt-1 h-3.5 w-3.5 accent-gold border-cream/20 bg-transparent rounded-sm cursor-pointer"
                  />
                  <label htmlFor="consentimento" className="font-sans text-[10px] text-cream/30 cursor-pointer leading-normal">
                    {t(
                      "Aceito que os meus dados sejam tratados de forma segura para gerar este diagnóstico, segundo as normas europeias do RGPD.",
                      "I accept that my data will be securely processed to generate this diagnosis, in compliance with European GDPR regulations."
                    )}
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading || !formData.consentimentoValidado}
                  className="cursor-pointer w-full mt-4 inline-flex items-center justify-center gap-2 font-sans text-[11px] font-bold tracking-[0.18em] uppercase text-ink bg-gold py-4 rounded-sm transition-all duration-300 hover:bg-gold-light disabled:opacity-40"
                  style={{ color: '#0A0907' }}
                >
                  {loading ? (
                    <>
                      <span className="w-3.5 h-3.5 rounded-full border-2 border-ink/30 border-t-ink animate-spin" />
                      <span>{loadingMsg}</span>
                    </>
                  ) : (
                    <>
                      <span>{t("Gerar Relatório de IA", "Generate AI Report")}</span>
                      <ArrowRight size={12} />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Col — Results Dashboard (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6" ref={resultRef}>
              {error && (
                <div className="p-5 border border-red-500/25 bg-red-500/5 text-red-400 font-sans text-xs rounded-sm">
                  ⚠ {error}
                </div>
              )}

              {/* Initial Empty State */}
              {!result && !loading && !error && (
                <div className="flex flex-col items-center justify-center text-center p-12 py-24 border border-cream/[0.06] bg-cream/[0.01] rounded-sm min-h-[500px]">
                  <span className="font-display text-4xl mb-6 text-cream/15">⚡</span>
                  <h4 className="font-display font-bold text-cream/60 text-lg mb-2">
                    {t("Motor Pronto para Análise", "Engine Ready for Analysis")}
                  </h4>
                  <p className="font-sans text-xs text-cream/30 max-w-xs leading-relaxed">
                    {t(
                      "Preencha o formulário para obter acesso instantâneo a uma análise detalhada estruturada em 5 pilares estratégicos.",
                      "Fill the form to get instant access to a detailed analysis structured in 5 strategic pillars."
                    )}
                  </p>
                </div>
              )}

              {/* Loading State */}
              {loading && (
                <div className="flex flex-col items-center justify-center text-center p-12 py-24 border border-cream/[0.06] bg-cream/[0.01] rounded-sm min-h-[500px]">
                  <div className="w-10 h-10 rounded-full border-2 border-gold/10 border-t-gold animate-spin mb-6" />
                  <h4 className="font-display font-bold text-gold text-lg mb-2">
                    {loadingMsg}
                  </h4>
                  <p className="font-sans text-xs text-cream/35">
                    {t("Poderá demorar 15–30 segundos a processar a API.", "It may take 15–30 seconds to process the API.")}
                  </p>
                </div>
              )}

              {/* Results Loaded */}
              {result?.sucesso && diag && cliente && (
                <div className="flex flex-col gap-6 animate-feature-card-enter">
                  {/* Success banner */}
                  <div className="flex flex-wrap items-center justify-between gap-4 p-5 border border-gold/20 bg-gold/[0.03] rounded-sm">
                    <div>
                      <h4 className="font-display font-bold text-gold text-sm">
                        {t(`✓ Relatório Concluído para ${cliente.empresa}`, `✓ Report Finished for ${cliente.empresa}`)}
                      </h4>
                      <p className="font-sans text-[10px] text-cream/30 mt-1">
                        {t(
                          `Tempo: ${(metricas?.tempoProcessamentoMs ? metricas.tempoProcessamentoMs / 1000 : 0).toFixed(1)}s · Gemini 1.5 Pro · Região RGPD UE`,
                          `Time: ${(metricas?.tempoProcessamentoMs ? metricas.tempoProcessamentoMs / 1000 : 0).toFixed(1)}s · Gemini 1.5 Pro · EU GDPR Region`
                        )}
                      </p>
                    </div>
                    {doc?.sucesso && (
                      <a
                        href={doc.linkDownloadPdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer font-sans text-[10px] font-bold tracking-wider uppercase text-ink bg-gold px-4 py-2 rounded-sm hover:bg-gold-light transition-colors"
                        style={{ color: '#0A0907' }}
                      >
                        {t("Baixar PDF", "Download PDF")}
                      </a>
                    )}
                  </div>

                  {/* Section 1: Causa Raiz */}
                  <div className="p-6 border border-cream/[0.07] bg-cream/[0.01] rounded-sm">
                    <h5 className="font-display font-bold text-gold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-gold" />
                      {t("1. Análise de Causa Raiz", "1. Root Cause Analysis")}
                    </h5>
                    <p className="font-sans text-[13px] leading-relaxed text-cream/65 whitespace-pre-wrap">
                      {diag.analiseCausaRaiz}
                    </p>
                  </div>

                  {/* Section 2: Impacto Financeiro */}
                  <div className="p-6 border border-cream/[0.07] bg-cream/[0.01] rounded-sm">
                    <h5 className="font-display font-bold text-gold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-gold" />
                      {t("2. Custo Financeiro de Inação", "2. Financial Cost of Inaction")}
                    </h5>
                    <p className="font-sans text-[13px] leading-relaxed text-cream/65 whitespace-pre-wrap">
                      {diag.impactoNegocio}
                    </p>
                  </div>

                  {/* Section 3: Recomendações */}
                  <div className="p-6 border border-cream/[0.07] bg-cream/[0.01] rounded-sm">
                    <h5 className="font-display font-bold text-gold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-gold" />
                      {t("3. Recomendações Tecnológicas", "3. Technological Recommendations")}
                    </h5>
                    <ul className="flex flex-col gap-3">
                      {diag.recomendacoes.map((rec, idx) => (
                        <li key={idx} className="flex gap-4 items-start font-sans text-[13px] text-cream/65">
                          <span className="font-display font-bold text-gold shrink-0 bg-gold/10 border border-gold/25 w-6 h-6 rounded-sm flex items-center justify-center text-[10px]">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Section 4: Plano de Ação */}
                  <div className="p-6 border border-cream/[0.07] bg-cream/[0.01] rounded-sm">
                    <h5 className="font-display font-bold text-gold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-gold" />
                      {t("4. Roteiro de Implementação — 90 Dias", "4. Implementation Roadmap — 90 Days")}
                    </h5>
                    <p className="font-sans text-[13px] leading-relaxed text-cream/65 whitespace-pre-wrap">
                      {diag.planoAcao}
                    </p>
                  </div>

                  {/* Section 5: ROI Estimado */}
                  {diag.ROIEstimado && (
                    <div className="p-6 border border-cream/[0.07] bg-cream/[0.01] rounded-sm">
                      <h5 className="font-display font-bold text-gold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-gold" />
                        {t("5. Projeção de Retorno (ROI)", "5. Return Projection (ROI)")}
                      </h5>
                      <p className="font-sans text-[13px] leading-relaxed text-cream/65 whitespace-pre-wrap">
                        {diag.ROIEstimado}
                      </p>
                    </div>
                  )}

                  {/* Document links */}
                  {doc?.sucesso && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                      <a
                        href={doc.linkVisualizacao}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-4 border border-cream/10 bg-cream/[0.02] hover:bg-cream/[0.05] rounded-sm transition-all text-left"
                      >
                        <FileText size={20} className="text-gold shrink-0" />
                        <div>
                          <div className="font-display font-bold text-xs text-cream">{t("Ver Documento Online", "View Document Online")}</div>
                          <div className="font-sans text-[10px] text-cream/30 mt-0.5">Google Docs</div>
                        </div>
                      </a>
                      <a
                        href={doc.linkDownloadPdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-4 border border-gold/20 bg-gold/[0.03] hover:bg-gold/[0.06] rounded-sm transition-all text-left"
                      >
                        <ExternalLink size={20} className="text-gold shrink-0" />
                        <div>
                          <div className="font-display font-bold text-xs text-gold">{t("Baixar Relatório Oficial", "Download Official Report")}</div>
                          <div className="font-sans text-[10px] text-cream/30 mt-0.5">Relatório PDF</div>
                        </div>
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
