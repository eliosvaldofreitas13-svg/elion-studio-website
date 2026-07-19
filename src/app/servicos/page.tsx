'use client'

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Card } from '@/components/ui/card';
import { 
  Code, Cpu, Database, Laptop, 
  Rocket, BarChart, MessageCircle, Search
} from 'lucide-react';

export default function ServicesPage() {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');

  const services = [
    {
      icon: <Code size={32} />,
      badgePt: "Mais popular",
      badgeEn: "Most popular",
      titlePt: "Sites Institucionais & Corporativos",
      titleEn: "Institutional & Corporate Websites",
      shortPt: "A sua presença digital com fundação sólida.",
      shortEn: "Your digital presence with a solid foundation.",
      descPt: "Criamos sites que representam a sua empresa com credibilidade e profissionalismo. Cada projeto começa com uma análise do seu mercado, do seu público-alvo e dos seus concorrentes — para garantir que o site não apenas existe, mas trabalha ativamente para o seu negócio. Velocidade de carregamento, SEO técnico, acessibilidade e design responsivo são padrão em todos os projetos.",
      descEn: "We create websites that represent your company with credibility and professionalism. Each project starts with an analysis of your market, target audience, and competitors — to ensure the site not only exists, but actively works for your business. Loading speed, technical SEO, accessibility, and responsive design are standard in all projects.",
      featuresPt: [
        "Design personalizado e exclusivo para a sua marca",
        "SEO técnico on-page incluído",
        "Totalmente responsivo (mobile, tablet, desktop)",
        "Entrega com CMS simples para edição de conteúdos"
      ],
      featuresEn: [
        "Custom design exclusive to your brand",
        "On-page technical SEO included",
        "Fully responsive (mobile, tablet, desktop)",
        "Delivery with simple CMS for content editing"
      ],
      keywords: "sites profissionais institucionais corporate web design seo performance"
    },
    {
      icon: <Laptop size={32} />,
      badgePt: "",
      badgeEn: "",
      titlePt: "Portfólio & Lojas Online (E-commerce)",
      titleEn: "Portfolio & Online Stores (E-commerce)",
      shortPt: "Venda online com uma experiência que converte.",
      shortEn: "Sell online with an experience that converts.",
      descPt: "Desenvolvemos lojas online completas com foco em conversão. Integramos sistemas de pagamento (MB Way, Multibanco, Stripe, PayPal), gestão de stock, área de cliente e analytics. Para portfólios criativos, criamos experiências visuais memoráveis que comunicam o valor do trabalho antes mesmo de uma palavra ser lida.",
      descEn: "We develop complete online stores focused on conversion. We integrate payment systems (MB Way, Multibanco, Stripe, PayPal), stock management, customer area, and analytics. For creative portfolios, we create memorable visual experiences that communicate work value before a single word is read.",
      featuresPt: [
        "Integração com gateways de pagamento portugueses",
        "Gestão de produtos e stock intuitiva",
        "Checkout otimizado para reduzir abandono de carrinho",
        "Relatórios de vendas e analytics integrados"
      ],
      featuresEn: [
        "Integration with Portuguese payment gateways",
        "Intuitive product and stock management",
        "Checkout optimized to reduce cart abandonment",
        "Integrated sales reports and analytics"
      ],
      keywords: "portfolio ecommerce loja online vendas shop produtos"
    },
    {
      icon: <Laptop size={32} />,
      badgePt: "",
      badgeEn: "",
      titlePt: "Landing Pages & Páginas de Vendas",
      titleEn: "Landing Pages & Sales Pages",
      shortPt: "Uma página. Um objetivo. Máxima conversão.",
      shortEn: "One page. One goal. Maximum conversion.",
      descPt: "Uma landing page bem construída pode ser a diferença entre uma campanha rentável e dinheiro desperdiçado. Criamos páginas de aterrissagem com estrutura de copywriting persuasivo, prova social, urgência, garantias e call-to-action irresistíveis. Testadas para velocidade (Core Web Vitals) e otimizadas para conversão desde o primeiro dia.",
      descEn: "A well-built landing page can be the difference between a profitable campaign and wasted money. We create landing pages with persuasive copywriting structure, social proof, urgency, guarantees, and irresistible call-to-actions. Tested for speed (Core Web Vitals) and optimized for conversion from day one.",
      featuresPt: [
        "Estrutura AIDA / PAS de alta conversão",
        "A/B testing configurado desde o início",
        "Velocidade máxima — Core Web Vitals verde",
        "Integração com Google Ads e Meta Ads"
      ],
      featuresEn: [
        "High-conversion AIDA / PAS structure",
        "A/B testing set up from the start",
        "Maximum speed — green Core Web Vitals",
        "Integration with Google Ads and Meta Ads"
      ],
      keywords: "landing page vendas conversão leads campanha publicidade"
    },
    {
      icon: <Laptop size={32} />,
      badgePt: "",
      badgeEn: "",
      titlePt: "Design UI/UX",
      titleEn: "UI/UX Design",
      shortPt: "Interfaces que comunicam valor e guiam o utilizador.",
      shortEn: "Interfaces that communicate value and guide the user.",
      descPt: "O design não é decoração — é estratégia. Cada decisão de layout, cor, tipografia e espaçamento tem um propósito. Trabalhamos com Figma para criar protótipos interativos que permitem validar a experiência do utilizador antes de uma linha de código ser escrita. O resultado: interfaces intuitivas, bonitas e que convertem.",
      descEn: "Design is not decoration — it is strategy. Every layout, color, typography, and spacing decision has a purpose. We work with Figma to create interactive prototypes that allow validating the user experience before a line of code is written. The result: intuitive, beautiful interfaces that convert.",
      featuresPt: [
        "Pesquisa de utilizadores e personas",
        "Protótipos interativos em Figma",
        "Sistema de design reutilizável (Design System)",
        "Testes de usabilidade e iterações incluídas"
      ],
      featuresEn: [
        "User research and personas",
        "Interactive prototypes in Figma",
        "Reusable design system",
        "Usability tests and iterations included"
      ],
      keywords: "design ui ux interface figma prototipo usabilidade"
    },
    {
      icon: <Database size={32} />,
      badgePt: "",
      badgeEn: "",
      titlePt: "Automação & Workflows (n8n)",
      titleEn: "Automation & Workflows (n8n)",
      shortPt: "O cérebro que conecta todos os seus sistemas.",
      shortEn: "The brain that connects all your systems.",
      descPt: "Com o n8n, criamos fluxos de automação que eliminam tarefas repetitivas e conectam os seus sistemas: CRM, email, WhatsApp, calendário, faturação, folhas de cálculo e muito mais. Cada workflow é construído com lógica de erro e monitorização — para que as automatizações funcionem mesmo quando algo corre mal.",
      descEn: "With n8n, we create automation flows that eliminate repetitive tasks and connect your systems: CRM, email, WhatsApp, calendar, billing, spreadsheets, and much more. Each workflow is built with error logic and monitoring — so automations work even when something goes wrong.",
      featuresPt: [
        "Integração com 400+ aplicações",
        "Automação de envio de emails e notificações",
        "Sincronização de dados entre plataformas",
        "Dashboard de monitorização incluído"
      ],
      featuresEn: [
        "Integration with 400+ applications",
        "Email and notification sending automation",
        "Data synchronization between platforms",
        "Monitoring dashboard included"
      ],
      keywords: "automação n8n workflows integração zapier make no-code low-code"
    },
    {
      icon: <Cpu size={32} />,
      badgePt: "",
      badgeEn: "",
      titlePt: "Agentes de IA",
      titleEn: "AI Agents",
      shortPt: "Inteligência que trabalha por si, 24 horas por dia.",
      shortEn: "Intelligence that works for you, 24 hours a day.",
      descPt: "Construímos agentes de IA que não apenas respondem perguntas — eles decidem, agem e executam tarefas em nome do seu negócio. Desde agentes de qualificação de leads que interrogam prospects, a assistentes que gerem reservas, respondem reclamações e encaminham pedidos para a equipa certa — com memória de contexto e personalidade definida por si.",
      descEn: "We build AI agents that don't just answer questions — they decide, act, and execute tasks on behalf of your business. From lead qualification agents that interview prospects, to assistants that manage bookings, respond to complaints, and route requests to the right team — with context memory and personality defined by you.",
      featuresPt: [
        "Agentes com memória de contexto e histórico",
        "Personalidade e tom de voz personalizado",
        "Integração com WhatsApp, Email e Web",
        "Escalamento automático para humano quando necessário"
      ],
      featuresEn: [
        "Agents with context memory and history",
        "Custom personality and tone of voice",
        "Integration with WhatsApp, Email, and Web",
        "Automatic escalation to human when needed"
      ],
      keywords: "agentes ia inteligencia artificial gpt chatgpt openai automação"
    },
    {
      icon: <BarChart size={32} />,
      badgePt: "",
      badgeEn: "",
      titlePt: "CRM & Atendimento ao Cliente",
      titleEn: "CRM & Customer Service",
      shortPt: "Nunca mais perca um lead. Nunca mais esqueça um cliente.",
      shortEn: "Never lose a lead again. Never forget a client again.",
      descPt: "Implementamos e configuramos plataformas de CRM adaptadas ao seu processo de vendas: desde soluções simples como Notion ou Airtable até sistemas robustos como HubSpot ou Pipedrive. Criamos pipelines de vendas, automações de follow-up, e relatórios de desempenho — para que a sua equipa fique focada em vender, não em administrar.",
      descEn: "We implement and configure CRM platforms adapted to your sales process: from simple solutions like Notion or Airtable to robust systems like HubSpot or Pipedrive. We create sales pipelines, follow-up automations, and performance reports — so your team stays focused on selling, not administering.",
      featuresPt: [
        "Configuração e personalização do CRM",
        "Pipeline de vendas com automações de follow-up",
        "Integração com WhatsApp e email marketing",
        "Relatórios e dashboards de performance"
      ],
      featuresEn: [
        "CRM configuration and customization",
        "Sales pipeline with follow-up automations",
        "Integration with WhatsApp and email marketing",
        "Performance reports and dashboards"
      ],
      keywords: "crm gestão clientes leads funil vendas relacionamento"
    },
    {
      icon: <MessageCircle size={32} />,
      badgePt: "",
      badgeEn: "",
      titlePt: "Chatbots WhatsApp & Redes Sociais",
      titleEn: "WhatsApp & Social Media Chatbots",
      shortPt: "Atendimento automático que vende enquanto dorme.",
      shortEn: "Automatic service that sells while you sleep.",
      descPt: "Automatizamos o atendimento no WhatsApp, Instagram e Facebook com chatbots inteligentes que qualificam leads, respondem a dúvidas frequentes, enviam orçamentos e agendam reuniões — 24 horas por dia, 7 dias por semana. Cada chatbot é treinado com as informações do seu negócio e integrado com o seu CRM para que nenhum contacto se perca.",
      descEn: "We automate customer service on WhatsApp, Instagram, and Facebook with intelligent chatbots that qualify leads, answer frequently asked questions, send quotes, and schedule meetings — 24 hours a day, 7 days a week. Each chatbot is trained with your business information and integrated with your CRM so no contact is lost.",
      featuresPt: [
        "Chatbot com IA treinado no seu negócio",
        "Respostas automáticas a FAQ 24/7",
        "Agendamento automático via WhatsApp",
        "Escalamento para humano com histórico completo"
      ],
      featuresEn: [
        "AI chatbot trained on your business",
        "Automatic FAQ responses 24/7",
        "Automatic scheduling via WhatsApp",
        "Escalation to human with full history"
      ],
      keywords: "chatbot whatsapp instagram facebook messenger bot atendimento automatico"
    },
    {
      icon: <Rocket size={32} />,
      badgePt: "",
      badgeEn: "",
      titlePt: "Marketing Digital & SEO",
      titleEn: "Digital Marketing & SEO",
      shortPt: "Visibilidade que traz os clientes certos até si.",
      shortEn: "Visibility that brings the right clients to you.",
      descPt: "Não basta ter um site bonito — é preciso que as pessoas o encontrem. Criamos estratégias de SEO orgânico para aumentar o tráfego sem pagar por cada clique, e gerimos campanhas pagas (Google Ads, Meta Ads) com foco em ROI. Também desenvolvemos estratégias de conteúdo e email marketing para nutrir os seus leads e fidelizar clientes.",
      descEn: "Having a beautiful website isn't enough — people need to find it. We create organic SEO strategies to increase traffic without paying for each click, and manage paid campaigns (Google Ads, Meta Ads) focused on ROI. We also develop content strategies and email marketing to nurture your leads and retain customers.",
      featuresPt: [
        "Auditoria SEO e estratégia de palavras-chave",
        "Gestão de Google Ads e Meta Ads",
        "Criação de conteúdo para blog e redes sociais",
        "Relatórios mensais de performance e crescimento"
      ],
      featuresEn: [
        "SEO audit and keyword strategy",
        "Google Ads and Meta Ads management",
        "Content creation for blog and social media",
        "Monthly performance and growth reports"
      ],
      keywords: "marketing digital seo google ads meta ads facebook instagram redes sociais email"
    }
  ];

  const filteredServices = services.filter(srv => {
    const searchLower = searchTerm.toLowerCase();
    const title = t(srv.titlePt, srv.titleEn).toLowerCase();
    const short = t(srv.shortPt, srv.shortEn).toLowerCase();
    const desc = t(srv.descPt, srv.descEn).toLowerCase();
    const key = srv.keywords.toLowerCase();
    return title.includes(searchLower) || short.includes(searchLower) || desc.includes(searchLower) || key.includes(searchLower);
  });

  return (
    <div className="relative min-h-screen w-full bg-bg-dark text-text-light -mt-20 pt-20">
    <div className="relative w-full py-16 px-6 md:px-10 max-w-[1200px] mx-auto text-left">
      {/* Page Hero */}
      <div className="flex flex-col gap-4 mb-16 pt-10">
        <div className="text-xs font-sans font-semibold tracking-widest uppercase text-brand-elion">
          {t("Nossos Serviços", "Our Services")}
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-text-light">
          {t("Soluções para cada ", "Solutions for every ")}
          <span className="text-gradient">
            {t("etapa do seu negócio.", "stage of your business.")}
          </span>
        </h1>
        <p className="text-text-light/60 text-sm md:text-base font-sans max-w-2xl leading-relaxed">
          {t(
            "De um site institucional a um sistema de automação completo. Escolha o serviço certo para a sua fase — ou combine vários para criar uma solução integrada.",
            "From an institutional website to a complete automation system. Choose the right service for your stage — or combine several to create an integrated solution."
          )}
        </p>
      </div>

      {/* Search Section */}
      <div className="relative w-full max-w-md mb-12">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-light/50 h-5 w-5" />
        <input 
          type="search"
          placeholder={t("Pesquisar serviços...", "Search services...")}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-surface-dark border border-border-light rounded-xl pl-12 pr-4 py-3.5 text-text-light placeholder:text-text-light/40 focus:outline-none focus:border-brand-elion focus:ring-1 focus:ring-brand-elion/40 transition-colors"
        />
      </div>

      {/* Services Grid */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((srv, idx) => (
            <Card key={idx} className="p-8 flex flex-col items-start gap-5 relative group h-full">
              {t(srv.badgePt, srv.badgeEn) && (
                <span className="absolute top-4 right-4 bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full">
                  {t(srv.badgePt, srv.badgeEn)}
                </span>
              )}
              <div className="text-brand-elion group-hover:scale-110 transition-transform duration-300">
                {srv.icon}
              </div>
              <div>
                <h2 className="text-xl font-display font-bold text-text-light mb-2">
                  {t(srv.titlePt, srv.titleEn)}
                </h2>
                <p className="text-text-light/80 text-xs font-semibold mb-4 font-sans">
                  {t(srv.shortPt, srv.shortEn)}
                </p>
                <p className="text-text-light/55 text-xs font-sans leading-relaxed mb-6">
                  {t(srv.descPt, srv.descEn)}
                </p>
              </div>

              {/* Features List */}
              <ul className="flex flex-col gap-2.5 font-sans text-xs text-text-light/75 w-full mb-8">
                {(language === 'pt' ? srv.featuresPt : srv.featuresEn).map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <span className="text-brand-elion text-sm leading-none mt-0.5">&rarr;</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button 
                onClick={() => {
                  const popoverBtn = document.getElementById('open-contact-btn');
                  if (popoverBtn) popoverBtn.click();
                }}
                className="w-full cursor-pointer mt-auto inline-flex items-center gap-2 justify-center font-sans text-xs font-bold tracking-widest uppercase text-text-light py-3 rounded-lg border border-border-light hover:border-text-light/30 transition-all duration-300 hover:bg-surface-dark"
              >
                {t("Pedir orçamento", "Request a quote")}
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </button>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border border-border-light rounded-2xl bg-surface-dark">
          <h3 className="text-xl font-display font-bold text-text-light mb-2">
            {t("Nenhum serviço encontrado", "No services found")}
          </h3>
          <p className="text-text-light/55 text-sm font-sans mb-4">
            {t("Tente pesquisar por outro termo ou", "Try searching for another term or")}
          </p>
          <button 
            onClick={() => {
              const popoverBtn = document.getElementById('open-contact-btn');
              if (popoverBtn) popoverBtn.click();
            }}
            className="text-brand-elion hover:underline font-semibold"
          >
            {t("entre em contacto connosco.", "get in touch with us.")}
          </button>
        </div>
      )}

      {/* Services Callout Banner */}
      <section className="mt-24 py-16 text-center border-t border-border-light max-w-2xl mx-auto flex flex-col gap-5 items-center">
        <p className="text-xs font-bold tracking-widest uppercase text-brand-elion">
          {t("Não sabe por onde começar?", "Not sure where to start?")}
        </p>
        <h2 className="text-3xl font-display font-bold text-text-light">
          {t("Fale connosco.", "Talk to us.")}
        </h2>
        <p className="text-text-light/60 text-sm font-sans leading-relaxed">
          {t(
            "A primeira conversa é gratuita. Analisamos o seu negócio e recomendamos a solução mais adequada para a sua fase e orçamento.",
            "The first conversation is free. We analyze your business and recommend the most suitable solution for your stage and budget."
          )}
        </p>
        <a 
          href="https://wa.me/351923334053" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 justify-center font-sans text-xs font-bold tracking-widest uppercase text-text-light px-8 py-3.5 rounded-lg bg-gradient-to-r from-brand-elion to-brand-sec transition-all duration-300 hover:shadow-[0_4px_20px_rgba(37,99,235,0.3)] hover:-translate-y-0.5"
        >
          {t("Falar no WhatsApp", "Talk on WhatsApp")}
        </a>
      </section>
    </div>
    </div>
  );
}
