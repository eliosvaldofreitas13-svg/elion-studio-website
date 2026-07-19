'use client'

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Card } from '@/components/ui/card';
import { Search, Database, Laptop, Cpu, MessageSquare } from 'lucide-react';

export default function NewsPage() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const articles = [
    {
      id: 1,
      category: "automacao",
      categoryLabelPt: "Automação",
      categoryLabelEn: "Automation",
      icon: <Database size={40} className="text-brand-elion" />,
      date: "Jun 2026",
      readTime: "6 min",
      titlePt: "Como a automação pode poupar 12 horas por semana no seu negócio",
      titleEn: "How automation can save 12 hours per week in your business",
      excerptPt: "Tarefas manuais repetitivas são o maior inimigo da produtividade. Neste artigo, mostramos como identificar os processos que mais consomem tempo — e como automatizá-los com n8n, sem precisar saber programar. O resultado: mais foco no que realmente importa, e menos horas gastas em trabalho administrativo.",
      excerptEn: "Repetitive manual tasks are the biggest enemy of productivity. In this article, we show how to identify the most time-consuming processes — and how to automate them with n8n, without needing to know how to program. The result: more focus on what truly matters, and fewer hours spent on administrative work.",
      featured: true,
      keywords: "automação horas semana poupança n8n workflow"
    },
    {
      id: 2,
      category: "web",
      categoryLabelPt: "Web Design",
      categoryLabelEn: "Web Design",
      icon: <Laptop size={40} className="text-purple-400" />,
      date: "Mai 2026",
      readTime: "5 min",
      titlePt: "5 razões para modernizar o seu site em 2026",
      titleEn: "5 reasons to modernize your website in 2026",
      excerptPt: "Um site desatualizado não é apenas feio — é caro. Perde clientes para a concorrência, prejudica o SEO e danifica a credibilidade da sua marca. Descubra as 5 razões pelas quais empresas que modernizaram o seu site no último ano estão a crescer significativamente mais rápido.",
      excerptEn: "An outdated website isn't just ugly — it's expensive. It loses customers to competition, hurts SEO, and damages your brand credibility. Discover the 5 reasons why companies that modernized their website in the past year are growing significantly faster.",
      featured: false,
      keywords: "site modernizar web design 2026 empresa tendencias"
    },
    {
      id: 3,
      category: "ia",
      categoryLabelPt: "IA",
      categoryLabelEn: "AI",
      icon: <Cpu size={40} className="text-green-400" />,
      date: "Abr 2026",
      readTime: "7 min",
      titlePt: "O que é um CRM e por que a sua empresa precisa de um",
      titleEn: "What is a CRM and why your business needs one",
      excerptPt: "Se ainda guarda os contactos dos seus clientes numa folha de Excel ou numa agenda de papel, está a perder oportunidades de negócio todos os dias. Neste guia, explicamos o que é um CRM, como escolher o certo para o seu negócio e como implementar um em menos de uma semana.",
      excerptEn: "If you still keep your client contacts in an Excel spreadsheet or paper agenda, you're losing business opportunities every day. In this guide, we explain what a CRM is, how to choose the right one for your business, and how to implement one in less than a week.",
      featured: false,
      keywords: "crm gestão clientes leads funil vendas sistema"
    },
    {
      id: 4,
      category: "marketing",
      categoryLabelPt: "Marketing",
      categoryLabelEn: "Marketing",
      icon: <MessageSquare size={40} className="text-amber-400" />,
      date: "Mar 2026",
      readTime: "4 min",
      titlePt: "Chatbots vs. Atendimento Humano: onde cada um funciona melhor",
      titleEn: "Chatbots vs. Human Service: where each one works best",
      excerptPt: "A questão não é substituir humanos por bots — é usar cada um onde faz mais sentido. Chatbots são excelentes para triagem, FAQ e agendamentos. Humanos são insubstituíveis em negociação e empatia. Saiba como criar a combinação perfeita para o seu negócio.",
      excerptEn: "The question isn't replacing humans with bots — it's using each one where it makes most sense. Chatbots are excellent for triage, FAQ, and scheduling. Humans are irreplaceable in negotiation and empathy. Learn how to create the perfect combination for your business.",
      featured: false,
      keywords: "chatbot whatsapp atendimento humano automático bot vendas"
    }
  ];

  const categories = [
    { key: "all", labelPt: "Todos", labelEn: "All" },
    { key: "automacao", labelPt: "Automação", labelEn: "Automation" },
    { key: "web", labelPt: "Web Design", labelEn: "Web Design" },
    { key: "ia", labelPt: "IA", labelEn: "AI" },
    { key: "marketing", labelPt: "Marketing", labelEn: "Marketing" }
  ];

  const filteredArticles = articles.filter(art => {
    const searchLower = searchTerm.toLowerCase();
    const title = t(art.titlePt, art.titleEn).toLowerCase();
    const excerpt = t(art.excerptPt, art.excerptEn).toLowerCase();
    const keys = art.keywords.toLowerCase();
    
    const matchesSearch = title.includes(searchLower) || excerpt.includes(searchLower) || keys.includes(searchLower);
    const matchesCategory = activeCategory === 'all' || art.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative min-h-screen w-full bg-bg-dark text-text-light -mt-20 pt-20">
    <div className="relative w-full py-16 px-6 md:px-10 max-w-[1200px] mx-auto text-left">
      {/* Page Hero */}
      <div className="flex flex-col gap-4 mb-16 pt-10">
        <div className="text-xs font-sans font-semibold tracking-widest uppercase text-brand-elion">
          {t("Insights & Recursos", "Insights & Resources")}
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-text-light">
          {t("Conhecimento que ", "Knowledge that ")}
          <span className="text-gradient">
            {t("transforma negócios.", "transforms businesses.")}
          </span>
        </h1>
        <p className="text-text-light/60 text-sm md:text-base font-sans max-w-2xl leading-relaxed">
          {t(
            "Artigos práticos sobre automação, web design, inteligência artificial e marketing digital — escritos por quem implementa estas soluções todos os dias.",
            "Practical articles on automation, web design, artificial intelligence, and digital marketing — written by those who implement these solutions every day."
          )}
        </p>
      </div>

      {/* Blog Controls */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center mb-12 w-full border-b border-border-light pb-8">
        {/* Search */}
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-light/50 h-5 w-5" />
          <input 
            type="search"
            placeholder={t("Pesquisar artigos...", "Search articles...")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface-dark border border-border-light rounded-xl pl-12 pr-4 py-3 text-text-light placeholder:text-text-light/40 focus:outline-none focus:border-brand-elion focus:ring-1 focus:ring-brand-elion/40 transition-colors"
          />
        </div>

        {/* Categories tabs */}
        <div className="flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2 rounded-full font-sans text-xs font-semibold tracking-wide border transition-all duration-300 cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-gradient-to-r from-brand-elion to-brand-sec border-transparent text-text-light shadow-lg shadow-blue-500/10'
                  : 'border-border-light hover:border-text-light/25 text-text-light/55 hover:text-text-light'
              }`}
            >
              {t(cat.labelPt, cat.labelEn)}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((art) => {
            const isFeatured = art.featured && activeCategory === 'all' && searchTerm === '';
            return (
              <Card 
                key={art.id} 
                className={`flex flex-col items-start gap-6 group overflow-hidden h-full ${
                  isFeatured ? 'md:col-span-2 lg:col-span-3 flex-col lg:flex-row' : ''
                }`}
              >
                {/* Visual placeholder inside card */}
                <div className={`w-full bg-white/[0.02] border-b border-border-light flex items-center justify-center relative overflow-hidden flex-shrink-0 ${
                  isFeatured ? 'h-[240px] lg:h-auto lg:w-[40%] lg:border-b-0 lg:border-r' : 'h-[200px]'
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-elion/10 to-transparent opacity-50" />
                  <div className="transform group-hover:scale-110 transition-transform duration-300 z-10">
                    {art.icon}
                  </div>
                </div>

                {/* Article body */}
                <div className="p-8 flex flex-col justify-between flex-grow h-full text-left">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3 font-sans text-[10px] font-bold tracking-widest uppercase text-text-light/50">
                      <span className="px-2 py-0.5 rounded border border-brand-elion/35 bg-brand-elion/10 text-brand-elion">
                        {t(art.categoryLabelPt, art.categoryLabelEn)}
                      </span>
                      <span>{art.date}</span>
                      <span>&middot;</span>
                      <span>{art.readTime}</span>
                    </div>

                    <h2 className={`font-display font-bold text-text-light transition-colors duration-200 group-hover:text-text-light/85 ${
                      isFeatured ? 'text-2xl md:text-3xl' : 'text-xl'
                    }`}>
                      {t(art.titlePt, art.titleEn)}
                    </h2>

                    <p className="text-text-light/55 text-xs leading-relaxed font-sans mb-4">
                      {t(art.excerptPt, art.excerptEn)}
                    </p>
                  </div>

                  <button 
                    onClick={() => {
                      const popoverBtn = document.getElementById('open-contact-btn');
                      if (popoverBtn) popoverBtn.click();
                    }}
                    className="cursor-pointer inline-flex items-center gap-2 font-sans text-xs font-bold tracking-widest uppercase text-brand-elion group-hover:text-text-light transition-colors mt-auto"
                  >
                    {t("Ler artigo completo", "Read full article")}
                    <span className="group-hover:translate-x-1.5 transition-transform duration-300">&rarr;</span>
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 border border-border-light rounded-2xl bg-surface-dark">
          <h3 className="text-xl font-display font-bold text-text-light mb-2">
            {t("Nenhum artigo encontrado", "No articles found")}
          </h3>
          <p className="text-text-light/55 text-sm font-sans">
            {t("Tente pesquisar por outro termo ou categoria.", "Try searching for another term or category.")}
          </p>
        </div>
      )}
    </div>
    </div>
  );
}
